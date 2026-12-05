"use client";
import { useRef, useEffect, type ReactNode, type ElementType } from "react";
import { getGsap } from "@/lib/gsap";

/** Scroll reveal: y 24→0, opacity 0→1, once. Initial hidden state is set by GSAP so content is visible without JS. */
export function Reveal({ children, as: Tag = "div", className, stagger, delay = 0 }: {
  children: ReactNode; as?: ElementType; className?: string; stagger?: boolean; delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = stagger ? Array.from(el.children) : el;
      gsap.from(targets, {
        y: stagger ? 32 : 24, opacity: 0, duration: 0.9, delay, ease: "power3.out", stagger: stagger ? 0.08 : 0,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    });
    return () => mm.revert();
  }, [stagger, delay]);
  return <Tag ref={ref} className={className}>{children}</Tag>;
}
