import { Link } from "@tanstack/react-router";
import logo from "@/assets/audit-webecom-logo.png.asset.json";

export function Logo({ className = "h-10" }: { className?: string }) {
  return (
    <Link to="/" aria-label="Audit WebEcom home" className="inline-flex shrink-0 items-center">
      <img src={logo.url} alt="Audit WebEcom" className={`${className} w-auto`} width={1340} height={460} />
    </Link>
  );
}
