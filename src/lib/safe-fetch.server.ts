// Fetches public URLs only: blocks private/reserved IPs (SSRF), re-checks every redirect, caps size and time.

function v4ToInt(ip: string) {
  return ip.split(".").reduce((a, o) => (a << 8) + Number(o), 0) >>> 0;
}
const cidrs: [number, number][] = [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12],
  ["192.0.0.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["224.0.0.0", 4], ["240.0.0.0", 4],
].map(([b, m]) => [v4ToInt(b as string), m as number]);

export function isPrivateIp(ip: string): boolean {
  if (/^\d+\.\d+\.\d+\.\d+$/.test(ip)) {
    const n = v4ToInt(ip);
    return cidrs.some(([base, bits]) => (n >>> (32 - bits)) === (base >>> (32 - bits)));
  }
  const l = ip.toLowerCase();
  if (l === "::" || l === "::1") return true;
  if (l.startsWith("fc") || l.startsWith("fd") || l.startsWith("fe80") || l.startsWith("ff")) return true;
  const mapped = l.match(/::ffff:(\d+\.\d+\.\d+\.\d+)$/);
  if (mapped?.[1]) return isPrivateIp(mapped[1]);
  return false;
}

export class FetchBlockedError extends Error {}

async function resolve(host: string): Promise<string[]> {
  const out: string[] = [];
  for (const type of ["A", "AAAA"]) {
    const r = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=${type}`, {
      headers: { accept: "application/dns-json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) continue;
    const j = (await r.json()) as { Answer?: { type: number; data: string }[] };
    for (const a of j.Answer ?? []) if (a.type === 1 || a.type === 28) out.push(a.data);
  }
  return out;
}

export function normalizeUrl(raw: string): URL {
  let s = raw.trim();
  if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
  const u = new URL(s);
  if (u.protocol !== "http:" && u.protocol !== "https:") throw new FetchBlockedError("Only http and https websites can be analyzed.");
  if (u.username || u.password) throw new FetchBlockedError("URLs with credentials are not allowed.");
  if (u.port && !["80", "443"].includes(u.port)) throw new FetchBlockedError("Only standard web ports can be analyzed.");
  const h = u.hostname.toLowerCase();
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h.endsWith(".internal") || !h.includes(".")) {
    throw new FetchBlockedError("That address is not a public website.");
  }
  return u;
}

async function assertPublic(u: URL) {
  const h = u.hostname.replace(/^\[|\]$/g, "");
  if (/^[\d.]+$/.test(h) || h.includes(":")) {
    if (isPrivateIp(h)) throw new FetchBlockedError("That address is not a public website.");
    return;
  }
  const ips = await resolve(h);
  if (ips.length === 0) throw new FetchBlockedError("We couldn't find that domain. Check the spelling and try again.");
  if (ips.some(isPrivateIp)) throw new FetchBlockedError("That address is not a public website.");
}

const UA = "Mozilla/5.0 (compatible; AuditWebEcomBot/1.0; +https://auditwebecom.com)";

export type SafeResponse = { url: string; status: number; headers: Headers; text: string; ms: number; redirects: number };

export async function safeFetch(raw: string | URL, opts: { method?: "GET" | "HEAD"; maxBytes?: number; timeoutMs?: number } = {}): Promise<SafeResponse> {
  let u = typeof raw === "string" ? normalizeUrl(raw) : raw;
  const start = Date.now();
  for (let i = 0; i <= 5; i++) {
    await assertPublic(u);
    const res = await fetch(u, {
      method: opts.method ?? "GET",
      redirect: "manual",
      headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml,*/*;q=0.8" },
      signal: AbortSignal.timeout(opts.timeoutMs ?? 12000),
    });
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      u = normalizeUrl(new URL(res.headers.get("location") ?? "", u).toString());
      continue;
    }
    let text = "";
    if (opts.method !== "HEAD" && res.body) {
      const max = opts.maxBytes ?? 2_500_000;
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let size = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        text += dec.decode(value, { stream: true });
        if (size > max) { await reader.cancel(); break; }
      }
    }
    return { url: u.toString(), status: res.status, headers: res.headers, text, ms: Date.now() - start, redirects: i };
  }
  throw new FetchBlockedError("The website redirected too many times.");
}
