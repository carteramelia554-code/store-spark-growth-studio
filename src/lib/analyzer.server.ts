import { safeFetch, normalizeUrl } from "./safe-fetch.server";
import { scoreChecks, type AuditResult, type Category, type Check, type CategoryScore, type PageSpeed } from "./analyzer-types";

const strip = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const attr = (tag: string, name: string) => tag.match(new RegExp(`${name}\\s*=\\s*["']([^"']*)["']`, "i"))?.[1] ?? null;
const all = (html: string, re: RegExp) => Array.from(html.matchAll(re), (m) => m[0]);
const metaContent = (html: string, key: string) => {
  const tag = all(html, /<meta\b[^>]*>/gi).find((t) => (attr(t, "name") ?? attr(t, "property") ?? "").toLowerCase() === key);
  return tag ? attr(tag, "content") : null;
};
const cut = (s: string, n = 120) => (s.length > n ? `${s.slice(0, n)}…` : s);

type Mk = Omit<Check, "id">;

export async function runPageSpeed(url: string, strategy: "mobile" | "desktop", key: string): Promise<PageSpeed> {
  const api = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  api.searchParams.set("url", url);
  api.searchParams.set("strategy", strategy);
  api.searchParams.set("key", key);
  for (const c of ["performance", "accessibility", "seo", "best-practices"]) api.searchParams.append("category", c);
  const r = await fetch(api, { signal: AbortSignal.timeout(55000) });
  if (!r.ok) throw new Error(`PageSpeed Insights returned ${r.status}`);
  type Audit = { displayValue?: string; title?: string; details?: { type?: string; overallSavingsMs?: number } };
  const j = (await r.json()) as {
    lighthouseResult?: { categories?: Record<string, { score: number | null }>; audits?: Record<string, Audit> };
    loadingExperience?: { metrics?: Record<string, { percentile?: number }> };
  };
  const cats = j.lighthouseResult?.categories ?? {};
  const audits = j.lighthouseResult?.audits ?? {};
  const sc = (k: string) => { const v = cats[k]?.score; return v == null ? null : Math.round(v * 100); };
  const inp = j.loadingExperience?.metrics?.["INTERACTION_TO_NEXT_PAINT"]?.percentile;
  const opportunities = Object.values(audits)
    .filter((a) => a.details?.type === "opportunity" && (a.details.overallSavingsMs ?? 0) > 100)
    .sort((a, b) => (b.details?.overallSavingsMs ?? 0) - (a.details?.overallSavingsMs ?? 0))
    .slice(0, 6)
    .map((a) => ({ title: a.title ?? "", savings: `${((a.details?.overallSavingsMs ?? 0) / 1000).toFixed(1)} s` }));
  return {
    strategy,
    performance: sc("performance"),
    accessibility: sc("accessibility"),
    seo: sc("seo"),
    bestPractices: sc("best-practices"),
    lcp: audits["largest-contentful-paint"]?.displayValue ?? null,
    cls: audits["cumulative-layout-shift"]?.displayValue ?? null,
    tbt: audits["total-blocking-time"]?.displayValue ?? null,
    inp: inp != null ? `${inp} ms (field data)` : null,
    opportunities,
  };
}

export async function analyzeWebsite(rawUrl: string): Promise<AuditResult> {
  const start = normalizeUrl(rawUrl);
  const key = process.env["PAGESPEED_API_KEY"];
  const psiPromise = key
    ? Promise.allSettled([runPageSpeed(start.toString(), "mobile", key), runPageSpeed(start.toString(), "desktop", key)])
    : null;

  const page = await safeFetch(start);
  const html = page.text;
  const base = new URL(page.url);
  const lower = html.toLowerCase();
  const checks: (Mk & { id?: string })[] = [];
  const add = (c: Mk) => checks.push(c);

  // ---------- Platform ----------
  const isShopify = /cdn\.shopify\.com|shopify\.theme|myshopify\.com|shopify-section/i.test(html) || page.headers.has("x-shopid") || (page.headers.get("powered-by") ?? "").toLowerCase().includes("shopify");
  const isWoo = /woocommerce/i.test(html);
  const isWp = /wp-content|wp-includes/i.test(html);
  const platform = isShopify ? "Shopify" : isWoo ? "WooCommerce" : isWp ? "WordPress" : /wix\.com|wixstatic/i.test(html) ? "Wix" : /squarespace/i.test(html) ? "Squarespace" : /bigcommerce/i.test(html) ? "BigCommerce" : "Not detected";

  // ---------- Fetch supporting files ----------
  const [robots, sitemap] = await Promise.allSettled([
    safeFetch(new URL("/robots.txt", base), { maxBytes: 200_000, timeoutMs: 8000 }),
    safeFetch(new URL("/sitemap.xml", base), { maxBytes: 300_000, timeoutMs: 8000 }),
  ]);

  // ---------- SEO ----------
  const title = strip(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "") || null;
  add({ category: "seo", title: "Page title", priority: "critical",
    status: !title ? "fail" : title.length < 15 || title.length > 65 ? "warn" : "pass",
    evidence: title ? `"${cut(title)}" (${title.length} characters)` : "No <title> tag found.",
    explanation: "The page title is the main headline shown in search results and browser tabs.",
    recommendation: title ? "Keep titles between about 30 and 60 characters, leading with your main keyword and brand." : "Add a unique, descriptive <title> tag.",
    benefit: "Clearer search listings that can earn more clicks." });

  const desc = metaContent(html, "description");
  add({ category: "seo", title: "Meta description", priority: "high",
    status: !desc ? "fail" : desc.length < 70 || desc.length > 160 ? "warn" : "pass",
    evidence: desc ? `"${cut(desc)}" (${desc.length} characters)` : "No meta description found.",
    explanation: "Search engines often use the meta description as the snippet under your title.",
    recommendation: "Write a compelling 120–155 character description that summarizes the page and includes a reason to click.",
    benefit: "More persuasive search snippets." });

  const h1s = all(html, /<h1\b[\s\S]*?<\/h1>/gi).map(strip).filter(Boolean);
  add({ category: "seo", title: "Main heading (H1)", priority: "high",
    status: h1s.length === 1 ? "pass" : h1s.length === 0 ? "fail" : "warn",
    evidence: h1s.length ? `${h1s.length} H1 found: ${h1s.slice(0, 3).map((h) => `"${cut(h, 60)}"`).join(", ")}` : "No H1 heading found.",
    explanation: "A single, descriptive H1 tells visitors and search engines what the page is about.",
    recommendation: h1s.length > 1 ? "Keep one H1 per page and use H2/H3 for sub-sections." : "Add one H1 that describes the page.",
    benefit: "Clearer page structure for search engines and screen readers." });

  const h2 = all(html, /<h2\b/gi).length;
  add({ category: "seo", title: "Heading structure", priority: "low", status: h2 > 0 ? "pass" : "warn",
    evidence: `${h2} H2 headings found.`, explanation: "Sub-headings break content into scannable sections.",
    recommendation: "Use H2 headings for each main section of the page.", benefit: "Easier scanning and better content understanding." });

  const canonTag = all(html, /<link\b[^>]*>/gi).find((t) => (attr(t, "rel") ?? "").toLowerCase() === "canonical");
  const canonical = canonTag ? attr(canonTag, "href") : null;
  add({ category: "seo", title: "Canonical tag", priority: "medium", status: canonical ? "pass" : "warn",
    evidence: canonical ? `Canonical: ${cut(canonical)}` : "No canonical link found.",
    explanation: "Canonical tags tell search engines which URL is the preferred version of a page.",
    recommendation: "Add a self-referencing canonical tag to each page.", benefit: "Reduces duplicate-content confusion." });

  const robotsOk = robots.status === "fulfilled" && robots.value.status === 200 && /user-agent/i.test(robots.value.text);
  const robotsText = robots.status === "fulfilled" ? robots.value.text : "";
  add({ category: "seo", title: "robots.txt", priority: "medium", status: robotsOk ? "pass" : robots.status === "rejected" ? "unknown" : "warn",
    evidence: robotsOk ? `Found at ${new URL("/robots.txt", base).toString()}` : robots.status === "rejected" ? "robots.txt could not be fetched." : `robots.txt returned status ${robots.value.status}.`,
    explanation: "robots.txt guides search engine crawlers and can point them to your sitemap.",
    recommendation: "Publish a robots.txt that allows important pages and references your sitemap.", benefit: "More efficient crawling." });

  const sitemapInRobots = robotsText.match(/sitemap:\s*(\S+)/i)?.[1];
  const sitemapOk = (sitemap.status === "fulfilled" && sitemap.value.status === 200 && /<(urlset|sitemapindex)/i.test(sitemap.value.text)) || !!sitemapInRobots;
  add({ category: "seo", title: "XML sitemap", priority: "high", status: sitemapOk ? "pass" : "fail",
    evidence: sitemapOk ? `Sitemap available${sitemapInRobots ? ` (${cut(sitemapInRobots)})` : " at /sitemap.xml"}.` : "No sitemap at /sitemap.xml or in robots.txt.",
    explanation: "A sitemap lists the pages you want search engines to discover.",
    recommendation: "Publish an XML sitemap and submit it in Google Search Console.", benefit: "Faster discovery of new products and pages." });

  const ldBlocks = all(html, /<script[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi);
  const ldTypes = Array.from(new Set(ldBlocks.flatMap((b) => Array.from(b.matchAll(/"@type"\s*:\s*"([^"]+)"/g), (m) => m[1] ?? ""))));
  add({ category: "seo", title: "Structured data", priority: "medium", status: ldBlocks.length ? "pass" : "warn",
    evidence: ldBlocks.length ? `${ldBlocks.length} JSON-LD block(s): ${ldTypes.slice(0, 6).join(", ") || "types not detected"}` : "No JSON-LD structured data on this page.",
    explanation: "Structured data helps search engines show rich results such as ratings, prices and breadcrumbs.",
    recommendation: "Add Organization, Product and Breadcrumb schema where relevant.", benefit: "Eligibility for richer search results." });

  const https = base.protocol === "https:";
  add({ category: "seo", title: "HTTPS", priority: "critical", status: https ? "pass" : "fail",
    evidence: https ? `Final URL uses HTTPS: ${cut(page.url)}` : `Final URL is not secure: ${cut(page.url)}`,
    explanation: "HTTPS protects visitors and is expected by browsers and search engines.",
    recommendation: "Serve every page over HTTPS and redirect HTTP traffic.", benefit: "Visitor trust and no browser warnings." });

  const ogTitle = metaContent(html, "og:title");
  const ogImage = metaContent(html, "og:image");
  add({ category: "seo", title: "Social sharing tags (Open Graph)", priority: "low", status: ogTitle && ogImage ? "pass" : ogTitle || ogImage ? "warn" : "fail",
    evidence: `og:title ${ogTitle ? "present" : "missing"}, og:image ${ogImage ? "present" : "missing"}.`,
    explanation: "Open Graph tags control how links look when shared on social media and messaging apps.",
    recommendation: "Add og:title, og:description and og:image to each page.", benefit: "More attractive shared links." });

  const lang = html.match(/<html[^>]*\blang\s*=\s*["']([^"']+)/i)?.[1];
  add({ category: "accessibility", title: "Page language", priority: "medium", status: lang ? "pass" : "fail",
    evidence: lang ? `lang="${lang}"` : "No lang attribute on <html>.",
    explanation: "Declaring the language helps screen readers pronounce content correctly.",
    recommendation: 'Add a lang attribute, for example <html lang="en">.', benefit: "Better accessibility and language targeting." });

  // ---------- Images ----------
  const imgs = all(html, /<img\b[^>]*>/gi);
  const noAlt = imgs.filter((t) => attr(t, "alt") === null);
  const altRatio = imgs.length ? noAlt.length / imgs.length : 0;
  add({ category: "accessibility", title: "Image alt text", priority: "high",
    status: imgs.length === 0 ? "unknown" : altRatio === 0 ? "pass" : altRatio < 0.2 ? "warn" : "fail",
    evidence: imgs.length ? `${noAlt.length} of ${imgs.length} images in the page HTML have no alt attribute.` : "No images found in the server-rendered HTML.",
    explanation: "Alt text describes images for screen readers and image search.",
    recommendation: "Add descriptive alt text to product and content images; use empty alt for decorative ones.", benefit: "Accessibility and image search visibility." });

  const lazy = imgs.filter((t) => /loading\s*=\s*["']lazy/i.test(t)).length;
  const modern = imgs.filter((t) => /\.(webp|avif)|format=(webp|avif)|srcset/i.test(t)).length;
  add({ category: "performance", title: "Image optimization", priority: "medium",
    status: imgs.length === 0 ? "unknown" : lazy > 0 && modern > 0 ? "pass" : lazy > 0 || modern > 0 ? "warn" : "fail",
    evidence: imgs.length ? `${lazy} of ${imgs.length} images lazy-load; ${modern} use responsive or modern formats.` : "No images found in the server-rendered HTML.",
    explanation: "Large images are a common cause of slow pages, especially on mobile.",
    recommendation: "Serve WebP/AVIF images with srcset and lazy-load images below the fold.", benefit: "Faster loading and lower data use." });

  const scripts = all(html, /<script\b[^>]*\bsrc\s*=/gi).length;
  const css = all(html, /<link\b[^>]*stylesheet[^>]*>/gi).length;
  add({ category: "performance", title: "Script and stylesheet count", priority: "medium",
    status: scripts > 40 ? "fail" : scripts > 20 ? "warn" : "pass",
    evidence: `${scripts} external scripts and ${css} stylesheets referenced in the HTML.`,
    explanation: "Every script and stylesheet adds download and processing time. Apps and trackers add up quickly.",
    recommendation: "Remove unused apps and scripts, defer non-critical JavaScript and combine stylesheets.", benefit: "Faster interactivity." });

  const kb = Math.round(html.length / 1024);
  add({ category: "performance", title: "Server response time", priority: "high",
    status: page.ms > 2500 ? "fail" : page.ms > 1200 ? "warn" : "pass",
    evidence: `HTML (${kb} KB) delivered in ${page.ms} ms from our server${page.redirects ? ` after ${page.redirects} redirect(s)` : ""}.`,
    explanation: "A slow first response delays everything else on the page.",
    recommendation: "Use caching/CDN, reduce redirects and avoid heavy server-side apps.", benefit: "Quicker first impression." });

  // ---------- Mobile ----------
  const viewport = metaContent(html, "viewport");
  add({ category: "mobile", title: "Mobile viewport", priority: "critical", status: viewport && /width=device-width/i.test(viewport) ? "pass" : "fail",
    evidence: viewport ? `viewport: "${viewport}"` : "No viewport meta tag.",
    explanation: "Without a viewport tag, phones display a zoomed-out desktop page.",
    recommendation: 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.', benefit: "Usable pages on phones." });
  if (viewport && /user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?\b/i.test(viewport)) {
    add({ category: "mobile", title: "Pinch-to-zoom", priority: "medium", status: "warn", evidence: `viewport disables zoom: "${viewport}"`,
      explanation: "Blocking zoom makes small text hard to read for many visitors.", recommendation: "Remove user-scalable=no and maximum-scale=1.", benefit: "Better accessibility on phones." });
  }

  // ---------- Links ----------
  const anchors = all(html, /<a\b[^>]*href\s*=\s*["'][^"']+["'][^>]*>/gi).map((t) => attr(t, "href") ?? "");
  const internal = new Set<string>();
  const social: string[] = [];
  for (const h of anchors) {
    if (/^(mailto:|tel:|javascript:|#)/i.test(h)) continue;
    try {
      const u = new URL(h, base);
      if (/facebook\.com|instagram\.com|tiktok\.com|pinterest\.|twitter\.com|x\.com\/|youtube\.com|linkedin\.com/i.test(u.hostname)) social.push(u.hostname.replace(/^www\./, ""));
      if (u.hostname.replace(/^www\./, "") === base.hostname.replace(/^www\./, "")) { u.hash = ""; internal.add(u.toString()); }
    } catch { /* ignore */ }
  }
  add({ category: "seo", title: "Internal linking", priority: "medium", status: internal.size >= 15 ? "pass" : internal.size >= 5 ? "warn" : "fail",
    evidence: `${internal.size} unique internal links found on this page.`,
    explanation: "Internal links help visitors and crawlers reach important collections and products.",
    recommendation: "Link to key collections, best-sellers and guides from the homepage and navigation.", benefit: "Better discovery of important pages." });

  const sample = Array.from(internal).filter((u) => u !== page.url).slice(0, 12);
  const linkResults = await Promise.allSettled(sample.map((u) => safeFetch(u, { method: "HEAD", timeoutMs: 6000 })));
  const broken = linkResults.map((r, i) => ({ r, u: sample[i] ?? "" })).filter((x) => x.r.status === "fulfilled" && x.r.value.status >= 400 && x.r.value.status !== 405 && x.r.value.status !== 403);
  const checked = linkResults.filter((r) => r.status === "fulfilled").length;
  add({ category: "seo", title: "Broken internal links (sample)", priority: "high",
    status: checked === 0 ? "unknown" : broken.length ? "fail" : "pass",
    evidence: checked === 0 ? "No internal links could be checked." : broken.length ? `${broken.length} of ${checked} checked links failed: ${broken.slice(0, 3).map((b) => cut(b.u, 70)).join(", ")}` : `All ${checked} sampled internal links responded successfully.`,
    explanation: "Broken links frustrate shoppers and waste crawl budget. We test a sample of links on this page.",
    recommendation: "Fix or redirect broken URLs and update navigation links.", benefit: "Smoother browsing and cleaner crawling." });

  // ---------- Conversion ----------
  const text = strip(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ")).toLowerCase();
  const has = (re: RegExp) => re.test(text) || re.test(lower);
  const ctaRe = /shop now|add to cart|buy now|get started|book|contact us|order now|request|sign up|subscribe|learn more|view products|shop (the )?collection/;
  add({ category: "conversion", title: "Call-to-action visibility", priority: "critical", status: ctaRe.test(text) ? "pass" : "fail",
    evidence: ctaRe.test(text) ? `Action phrases found, e.g. "${text.match(ctaRe)?.[0]}".` : "No clear action phrases (such as Shop Now or Add to Cart) found.",
    explanation: "Visitors need a clear next step on every key page.", recommendation: "Add a prominent primary call to action above the fold.", benefit: "More visitors moving towards purchase." });
  add({ category: "conversion", title: "Shipping information", priority: "high", status: has(/free shipping|shipping|delivery/) ? "pass" : "warn",
    evidence: has(/free shipping|shipping|delivery/) ? "Shipping or delivery information is mentioned." : "No mention of shipping or delivery on this page.",
    explanation: "Unexpected shipping costs are a leading reason shoppers abandon carts.", recommendation: "State shipping costs and timeframes near the top of the page and on product pages.", benefit: "Fewer surprises at checkout." });
  add({ category: "conversion", title: "Returns policy", priority: "medium", status: has(/return|refund|exchange/) ? "pass" : "warn",
    evidence: has(/return|refund|exchange/) ? "Returns or refund information is linked or mentioned." : "No visible mention of returns or refunds.",
    explanation: "A clear returns policy reduces purchase risk.", recommendation: "Link your returns policy in the header, footer and product pages.", benefit: "Higher buyer confidence." });
  add({ category: "conversion", title: "Customer reviews", priority: "high", status: has(/review|rating|stars|testimonial|judge\.me|yotpo|okendo|stamped|trustpilot|loox/) ? "pass" : "warn",
    evidence: has(/review|rating|stars|testimonial|judge\.me|yotpo|okendo|stamped|trustpilot|loox/) ? "Review or rating elements detected." : "No visible review or rating elements detected.",
    explanation: "Social proof is one of the strongest trust signals for online shoppers.", recommendation: "Show genuine product reviews and ratings on product and home pages.", benefit: "Stronger trust for first-time buyers." });
  const hasContact = /mailto:|tel:/i.test(html) || has(/contact/);
  add({ category: "conversion", title: "Contact information", priority: "medium", status: hasContact ? "pass" : "fail",
    evidence: hasContact ? "Contact link, email or phone found." : "No contact link, email or phone number found.",
    explanation: "Easy access to support reassures hesitant shoppers.", recommendation: "Add a contact page link in the header or footer.", benefit: "More trust and fewer lost questions." });
  add({ category: "conversion", title: "Trust signals", priority: "medium", status: has(/secure checkout|guarantee|warranty|money.back|ssl|trusted|satisfaction/) ? "pass" : "warn",
    evidence: has(/secure checkout|guarantee|warranty|money.back|ssl|trusted|satisfaction/) ? "Guarantee, warranty or security messaging found." : "No guarantee, warranty or secure checkout messaging found.",
    explanation: "Trust messaging reduces anxiety about buying from a new store.", recommendation: "Highlight guarantees, secure payment and warranty information.", benefit: "Reduced purchase hesitation." });
  const navLinks = (html.match(/<nav\b[\s\S]*?<\/nav>/i)?.[0].match(/<a\b/gi) ?? []).length;
  add({ category: "conversion", title: "Site navigation", priority: "medium", status: navLinks >= 4 ? "pass" : navLinks > 0 ? "warn" : "unknown",
    evidence: navLinks ? `${navLinks} links inside the main <nav> element.` : "No <nav> element found in the HTML (navigation may be built with scripts).",
    explanation: "Clear navigation helps shoppers find products quickly.", recommendation: "Organize navigation around top collections and use descriptive labels.", benefit: "Faster product discovery." });

  // ---------- Shopify ----------
  add({ category: "shopify", title: "Platform detection", priority: "low", status: isShopify ? "pass" : "unknown",
    evidence: isShopify ? "Public Shopify indicators found (Shopify CDN assets or theme code)." : `Shopify indicators not found. Detected platform: ${platform}.`,
    explanation: "We look for publicly visible platform signatures in the page code.", recommendation: isShopify ? "No action needed." : "Shopify-specific checks may not apply to this site.", benefit: "Recommendations matched to your platform." });
  if (isShopify || isWoo) {
    const productLinks = Array.from(internal).filter((u) => /\/products?\//.test(u)).length;
    const collectionLinks = Array.from(internal).filter((u) => /\/collections\/|\/product-category\//.test(u)).length;
    add({ category: "shopify", title: "Product presentation on homepage", priority: "high", status: productLinks >= 4 ? "pass" : productLinks > 0 ? "warn" : "fail",
      evidence: `${productLinks} product links on the homepage.`, explanation: "Featuring products early shortens the path to purchase.",
      recommendation: "Feature best-sellers or new arrivals on the homepage.", benefit: "Shorter path from landing to product." });
    add({ category: "shopify", title: "Collection navigation", priority: "high", status: collectionLinks >= 3 ? "pass" : collectionLinks > 0 ? "warn" : "fail",
      evidence: `${collectionLinks} collection links on the homepage.`, explanation: "Collections help shoppers browse by category.",
      recommendation: "Link your main collections from the header menu and homepage.", benefit: "Easier browsing for undecided shoppers." });
    add({ category: "shopify", title: "Add-to-cart on homepage", priority: "low", status: /add to cart|add-to-cart|quick add|quick-add/i.test(html) ? "pass" : "warn",
      evidence: /add to cart|add-to-cart|quick add|quick-add/i.test(html) ? "Add to cart or quick-add controls found." : "No add-to-cart or quick-add controls on the homepage.",
      explanation: "Quick-add buttons let returning shoppers buy faster.", recommendation: "Consider quick-add on featured product cards.", benefit: "Fewer clicks to purchase." });
  } else {
    for (const t of ["Product presentation on homepage", "Collection navigation"]) add({ category: "shopify", title: t, priority: "medium", status: "unknown", evidence: "Not an eCommerce platform we could detect.", explanation: "This check applies to online stores.", recommendation: "—", benefit: "—" });
  }

  // ---------- Marketing ----------
  const emailForm = /<input[^>]*type\s*=\s*["']email["']/i.test(html) || has(/newsletter|subscribe/);
  add({ category: "marketing", title: "Email capture form", priority: "high", status: emailForm ? "pass" : "warn",
    evidence: emailForm ? "An email field or newsletter signup is visible." : "No visible email signup found on this page.",
    explanation: "Capturing emails lets you follow up with visitors who aren't ready to buy yet.", recommendation: "Add a newsletter signup with a clear incentive.", benefit: "A growing list you own." });
  const uniqueSocial = Array.from(new Set(social));
  add({ category: "marketing", title: "Social media links", priority: "low", status: uniqueSocial.length >= 2 ? "pass" : uniqueSocial.length ? "warn" : "fail",
    evidence: uniqueSocial.length ? `Links to: ${uniqueSocial.slice(0, 6).join(", ")}` : "No social profile links found.",
    explanation: "Social links help visitors verify your brand and follow you.", recommendation: "Link your active social profiles in the footer.", benefit: "More followers and brand trust." });
  const trackers = [
    ["Google Analytics / Tag Manager", /gtag\(|googletagmanager\.com|google-analytics\.com/i],
    ["Meta Pixel", /fbq\(|connect\.facebook\.net/i],
    ["TikTok Pixel", /analytics\.tiktok\.com|ttq\./i],
    ["Klaviyo", /klaviyo/i],
    ["Pinterest Tag", /pintrk|s\.pinimg\.com\/ct/i],
  ] as const;
  const found = trackers.filter(([, re]) => re.test(html)).map(([n]) => n);
  add({ category: "marketing", title: "Publicly detectable tracking", priority: "medium", status: found.length ? "pass" : "unknown",
    evidence: found.length ? `Detected in page code: ${found.join(", ")}.` : "No tracking scripts detected in the initial HTML. Tags loaded later (for example through apps or consent tools) cannot be seen this way.",
    explanation: "Analytics and ad pixels let you measure marketing. Absence here does not prove they are missing.", recommendation: found.length ? "Verify events in each platform." : "Requires account access to verify.", benefit: "Reliable measurement of marketing." });
  add({ category: "marketing", title: "Promotional elements", priority: "low", status: has(/sale|% off|discount|limited time|promo|free gift/) ? "pass" : "warn",
    evidence: has(/sale|% off|discount|limited time|promo|free gift/) ? "Offers or promotions mentioned." : "No visible offers or promotions.",
    explanation: "Timely offers can motivate first purchases.", recommendation: "Use an announcement bar for current offers.", benefit: "More reasons to buy now." });
  for (const t of ["Email automations", "Ad campaigns", "Customer retention programs"]) {
    add({ category: "marketing", title: t, priority: "low", status: "unknown", evidence: "Requires Account Access.",
      explanation: "This cannot be observed from the public website.", recommendation: "Share read-only access during a professional audit.", benefit: "—" });
  }

  // ---------- PageSpeed ----------
  let pagespeed: AuditResult["pagespeed"] = { status: "not_configured", message: "Google PageSpeed Insights is not configured yet, so lab performance metrics are unavailable." };
  if (psiPromise) {
    const [m, d] = await psiPromise;
    if (m.status === "fulfilled" || d.status === "fulfilled") {
      pagespeed = { status: "ok", ...(m.status === "fulfilled" ? { mobile: m.value } : {}), ...(d.status === "fulfilled" ? { desktop: d.value } : {}) };
    } else {
      pagespeed = { status: "error", message: "Google PageSpeed Insights could not test this page right now." };
    }
  }

  const final: Check[] = checks.map((c, i) => ({ ...c, id: `c${i}` }));
  const labels: Record<Category, string> = { performance: "Performance", seo: "SEO", accessibility: "Accessibility", mobile: "Mobile usability", shopify: "Store readiness", conversion: "Conversion readiness", marketing: "Marketing readiness" };
  const scores: CategoryScore[] = (Object.keys(labels) as Category[]).map((cat) => {
    const s = scoreChecks(final.filter((c) => c.category === cat));
    const psi = pagespeed.mobile;
    if (cat === "performance" && psi?.performance != null) return { category: cat, label: labels[cat], score: psi.performance, source: "Google PageSpeed Insights (mobile lab test)", passed: s.passed, total: s.total };
    if (cat === "accessibility" && psi?.accessibility != null) return { category: cat, label: labels[cat], score: psi.accessibility, source: "Google PageSpeed Insights (mobile)", passed: s.passed, total: s.total };
    return { category: cat, label: labels[cat], score: s.score, source: s.total ? `Weighted share of ${s.total} observable checks passed` : "No observable checks", ...s };
  });
  const known = scores.filter((s) => s.score != null && !(s.category === "shopify" && !isShopify && !isWoo));
  const overall = known.length ? Math.round(known.reduce((a, s) => a + (s.score ?? 0), 0) / known.length) : null;

  return { url: start.toString(), finalUrl: page.url, fetchedAt: new Date().toISOString(), status: page.status, responseMs: page.ms, platform, pageTitle: title, pagespeed, scores, overall, checks: final };
}
