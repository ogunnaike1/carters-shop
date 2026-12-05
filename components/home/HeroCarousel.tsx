"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { slides } from "@/data/seed/content";
import { Photo } from "@/components/ui/Photo";
import { getImage } from "@/lib/data/images";

const N = slides.length;
const pad = (n: number) => String(n).padStart(2, "0");

export function HeroCarousel() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);       // hover / focus / touch
  const [hidden, setHidden] = useState(false);   // tab hidden
  const [reduced, setReduced] = useState(false);
  const touch = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on(); mq.addEventListener("change", on);
    const vis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => { mq.removeEventListener("change", on); document.removeEventListener("visibilitychange", vis); };
  }, []);

  const go = useCallback((n: number) => setI(((n % N) + N) % N), []);
  const paused = hold || hidden;
  const auto = !reduced;

  return (
    <header
      aria-roledescription="carousel" aria-label="Featured collections"
      className="relative h-[calc(100svh-34px)] min-h-[620px] overflow-hidden bg-[#3A2420] text-pearl md:h-[calc(100svh-36px)]"
      onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}
      onTouchStart={(e) => { setHold(true); touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { setHold(false); if (touch.current != null) { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1)); touch.current = null; } }}>
      {slides.map((s, n) => {
        const on = n === i;
        const hasPhoto = !!getImage(`hero-${n + 1}`);
        return (
          <div key={s.id} role="group" aria-roledescription="slide" aria-label={`${n + 1} of ${N}`} aria-hidden={!on} className="absolute inset-0" style={{ opacity: on ? 1 : 0, transition: "opacity 1.3s ease", pointerEvents: on ? "auto" : "none" }}>
            <div className="absolute inset-0" style={{ transform: `scale(${on || reduced ? 1 : 1.08})`, transition: reduced ? "none" : "transform 8s cubic-bezier(0.22,1,0.36,1)" }}>
              <Photo slot={`hero-${n + 1}`} tone={s.wall} floor={s.floor} label={s.label} arch="center" caption="none" priority={n === 0} sizes="100vw" />
            </div>
            {!hasPhoto && <span className="meta absolute left-4 top-[84px] border border-pearl/35 px-2 py-1 text-[10px] text-pearl/75 md:left-auto md:right-5 md:top-[108px] md:px-2.5 md:py-1.5 md:text-[11px]">Photograph · {s.label}</span>}
            <div aria-hidden className={`absolute inset-0 ${hasPhoto ? "bg-bucktrout/30" : "bg-scrim"}`} />
            {hasPhoto && <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bucktrout/45 via-transparent to-bucktrout/20" />}
            <div className="absolute inset-0 flex flex-col items-start justify-end px-5 pb-[104px] pt-[110px] text-left md:items-center md:justify-center md:px-16 md:pb-[130px] md:text-center"
              style={{ opacity: on ? 1 : 0, transform: `translateY(${on ? 0 : 22}px)`, transition: `opacity .9s ease ${on ? 0.25 : 0}s, transform 1.1s cubic-bezier(.22,1,.36,1) ${on ? 0.25 : 0}s` }}>
              <p className="meta-label mb-[18px] text-[11px] tracking-[0.14em] text-pearl/90 md:mb-7 md:text-xs">{pad(n + 1)} — Carter&apos;s Shop</p>
              {n === 0 ? <h1 className="display-xl mb-[18px] max-w-[1040px] md:mb-7 lg:max-w-[900px]">{s.h}</h1> : <h2 className="display-xl mb-[18px] max-w-[1040px] md:mb-7 lg:max-w-[900px]">{s.h}</h2>}
              <p className="mb-7 max-w-[520px] text-base leading-[1.55] text-pearl/95 md:mb-10 md:text-lg md:leading-[1.6]">{s.d}</p>
              <div className="flex w-full flex-col items-stretch gap-0 md:w-auto md:flex-row md:items-center md:gap-9">
                <Link href={s.href} tabIndex={on ? 0 : -1} className="flex h-[52px] items-center justify-center bg-pearl px-8 text-[15px] font-medium text-bucktrout transition-colors hover:bg-white">{s.cta}</Link>
                <Link href="/collections" tabIndex={on ? 0 : -1} className="link-draw hidden text-[15px] md:inline-block">Explore collections</Link>
              </div>
            </div>
          </div>
        );
      })}

      <div className="absolute inset-x-5 bottom-9 flex items-center md:inset-x-16 md:bottom-12 md:justify-between">
        <div className="flex flex-1 items-center gap-5 md:flex-none">
          <span className="meta hidden w-[52px] text-xs md:block" aria-hidden>{pad(i + 1)} / {pad(N)}</span>
          <div className="flex flex-1 gap-2 md:flex-none md:gap-2.5">
            {slides.map((s, n) => (
              <button key={s.id} aria-label={`Go to slide ${n + 1}`} aria-current={n === i} onClick={() => go(n)} className="flex-1 py-[18px] md:w-[72px] md:flex-none">
                <span className="relative block h-0.5 bg-pearl/40">
                  {n === i ? (
                    <span key={i} className="absolute inset-y-0 left-0 bg-pearl" style={auto ? { animation: "bar-fill 7s linear forwards", animationPlayState: paused ? "paused" : "running", width: 0 } : { width: "100%" }}
                      onAnimationEnd={() => go(i + 1)} />
                  ) : null}
                </span>
              </button>
            ))}
          </div>
          <span className="meta ml-2 text-[11px] md:hidden" aria-hidden>{pad(i + 1)}/{pad(N)}</span>
        </div>
        <div className="hidden gap-3 md:flex">
          <button aria-label="Previous slide" onClick={() => go(i - 1)} className="flex h-[52px] w-[52px] items-center justify-center border border-pearl/60 transition-colors hover:bg-pearl hover:text-bucktrout"><ChevronLeft strokeWidth={1.4} className="h-5 w-5" /></button>
          <button aria-label="Next slide" onClick={() => go(i + 1)} className="flex h-[52px] w-[52px] items-center justify-center border border-pearl/60 transition-colors hover:bg-pearl hover:text-bucktrout"><ChevronRight strokeWidth={1.4} className="h-5 w-5" /></button>
        </div>
      </div>
      <p className="sr-only" aria-live={paused || !auto ? "polite" : "off"}>Slide {i + 1} of {N}: {slides[i].h}</p>
    </header>
  );
}
