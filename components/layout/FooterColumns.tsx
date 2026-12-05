"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

type Col = { title: string; links: { label: string; href: string }[] };

/** Desktop: static columns. Mobile: accordions (per the approved mobile design). */
export function FooterColumns({ columns }: { columns: Col[] }) {
  const [desktop, setDesktop] = useState(true);
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesktop(mq.matches);
    on(); mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return (
    <>
      {columns.map((c) => {
        const expanded = desktop || open === c.title;
        return (
          <div key={c.title} className="col-span-12 border-t border-pearl/15 lg:col-span-2 lg:border-0">
            <h2>
              <button type="button" disabled={desktop} aria-expanded={expanded} onClick={() => setOpen(open === c.title ? null : c.title)}
                className="meta-label flex w-full items-center justify-between py-[18px] text-left text-[15px] normal-case tracking-normal text-pearl disabled:cursor-default lg:mb-[22px] lg:p-0 lg:text-xs lg:uppercase lg:tracking-[0.1em] lg:text-pearl/60" style={{ fontFamily: desktop ? undefined : "var(--font-sans)", fontWeight: desktop ? undefined : 400 }}>
                {c.title}
                <ChevronDown strokeWidth={1.4} className={`h-4 w-4 text-pearl/70 transition-transform lg:hidden ${expanded ? "rotate-180" : ""}`} />
              </button>
            </h2>
            <ul hidden={!expanded} className="flex flex-col gap-[13px] pb-5 text-[15px] lg:pb-0">
              {c.links.map((l) => <li key={l.label}><Link href={l.href} className="transition-opacity hover:opacity-65">{l.label}</Link></li>)}
            </ul>
          </div>
        );
      })}
    </>
  );
}
