import { site } from "@/config/site";

/** Arch-and-dot mark: a niche holding a single object. Inherits colour via currentColor. */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className={className}>
      <path d="M11 43V22a13 13 0 0 1 26 0v21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="31" r="2.6" fill="currentColor" />
    </svg>
  );
}

/** Mark + tracked wordmark lockup. Size is driven by the parent's font-size classes. */
export function Logo({ className = "", markClass = "h-[1.35em] w-[1.35em]" }: { className?: string; markClass?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.55em] font-display font-medium tracking-[0.14em] ${className}`}>
      <LogoMark className={`${markClass} shrink-0`} />
      <span>{site.wordmark}</span>
    </span>
  );
}
