"use client";
import { useRef, useEffect, type ReactNode } from "react";
import { getGsap } from "@/lib/gsap";

/** Image reveal: clip-path inset(0 0 100% 0) → inset(0), once on scroll. Hidden state set by GSAP, not CSS. */
export function RevealMask({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true }, onComplete: () => { gsap.set(el, { clearProps: "clipPath" }); } });
    });
    return () => mm.revert();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
