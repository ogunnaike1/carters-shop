import Link from "next/link";

export function SectionHead({ eyebrow, title, href, linkLabel, mobileLinkLabel }: { eyebrow?: string; title: string; href?: string; linkLabel?: string; mobileLinkLabel?: string }) {
  return (
    <div className="mb-7 flex items-end justify-between gap-6 md:mb-12 lg:mb-14">
      <div>
        {eyebrow && <p className="meta-label mb-3.5 text-[11px] tracking-[0.12em] text-muted md:mb-[18px] md:text-xs">{eyebrow}</p>}
        <h2 className="font-display text-[42px] leading-none lg:text-[68px]">{title}</h2>
      </div>
      {href && linkLabel && (
        <Link href={href} className="link-draw shrink-0 text-sm md:text-[15px]"><span className="hidden md:inline">{linkLabel}</span><span className="md:hidden">{mobileLinkLabel ?? "View all"}</span></Link>
      )}
    </div>
  );
}
