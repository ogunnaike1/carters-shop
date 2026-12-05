import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/motion/Reveal";
import { RevealMask } from "@/components/motion/RevealMask";
import { Parallax } from "@/components/motion/Parallax";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "About", description: "The story behind Carter's Shop and how we choose what we sell." };

// SAMPLE COPY: the founding story, pillars and sourcing notes below are invented placeholders so the layout can be judged.
// Replace with the brand's real story before launch.
const pillars = [
  ["Curated", "We edit by eye, never by volume. If a piece does not earn its place in a room, it does not earn a place in the shop."],
  ["Considered", "Natural materials, honest finishes and proportions that sit well with their neighbours. We look at the back of a piece as carefully as the front."],
  ["Lasting", "Pieces made to be kept, moved and re-styled for years. We would rather sell you one thing you love than three you tolerate."],
];

export default function AboutPage() {
  return (
    <main id="main">
      <section className="mx-auto max-w-[1440px] px-5 pb-20 pt-14 md:px-10 lg:px-16 lg:pb-36 lg:pt-28">
        <p className="meta-label mb-6 text-muted">About Carter&apos;s Shop</p>
        <Reveal><h1 className="max-w-[1100px] font-display text-[48px] leading-[0.98] lg:text-[104px]">A home is built slowly, one considered thing at a time.</h1></Reveal>
      </section>

      <section className="relative h-[420px] overflow-hidden bg-[#7B4F3F] lg:h-[720px]">
        <Parallax className="absolute inset-x-0 -inset-y-[6%]"><Photo slot="about-hero" tone="#7B4F3F" label="the studio, morning light" caption="tr" /></Parallax>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 md:px-10 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-40">
        <Reveal className="lg:col-span-4"><p className="meta-label mb-4 text-muted">Our story</p><h2 className="font-display text-[38px] leading-[1.02] lg:text-[56px]">It started with a shelf that never looked right.</h2></Reveal>
        <Reveal className="space-y-5 text-base leading-[1.8] text-body lg:col-span-6 lg:col-start-7 lg:text-[17px]">
          <p>Carter&apos;s Shop began with a simple frustration: it was easy to find home accessories and hard to find good ones. Everything looked fine in a photograph and disappointing in the hand.</p>
          <p>So we started choosing for ourselves. We visit small workshops, handle every piece, and bring home only the things that still look right a month later. The shop is the result of that habit.</p>
          <p>We sell vases, lamps, bowls, textiles and the small objects that make a room feel like yours. Not many of each, and never anything we would not put in our own homes.</p>
        </Reveal>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 lg:px-16 lg:py-36">
          <Reveal><h2 className="mb-12 font-display text-[38px] leading-none lg:mb-20 lg:text-[64px]">What we believe</h2></Reveal>
          <Reveal stagger className="grid gap-10 md:grid-cols-3 lg:gap-16">
            {pillars.map(([t, d], i) => (
              <div key={t} className="border-t border-bucktrout/25 pt-6"><p className="meta mb-5 text-muted">0{i + 1}</p><h3 className="mb-3 font-display text-[34px] leading-none">{t}</h3><p className="text-[15px] leading-[1.75] text-body">{d}</p></div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-20 md:px-10 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-40">
        <RevealMask className="lg:col-span-6"><div className="relative h-[380px] overflow-hidden bg-[#8A5A48] lg:h-[640px]"><Photo slot="about-craft" tone="#8A5A48" label="hands at work, glaze and clay" arch="left" sizes="(min-width:1024px) 50vw, 100vw" /></div></RevealMask>
        <Reveal className="lg:col-span-5 lg:col-start-8">
          <p className="meta-label mb-4 text-muted">Sourcing &amp; craft</p>
          <h2 className="mb-6 font-display text-[38px] leading-[1.02] lg:text-[56px]">Made by people who care how it ends up.</h2>
          <p className="mb-5 text-base leading-[1.8] text-body lg:text-[17px]">Stoneware thrown in small batches, oak turned by a family workshop, linen washed until it is soft. We work with makers who would rather make fewer, better things, and we pay them for it.</p>
          <p className="text-base leading-[1.8] text-body lg:text-[17px]">Where a piece is hand-finished, you will see small differences from one to the next. That is not a flaw; it is how you know someone made it.</p>
        </Reveal>
      </section>

      <section className="bg-burgundy text-pearl">
        <Reveal className="mx-auto max-w-[1440px] px-5 py-20 text-center md:px-10 lg:px-16 lg:py-36">
          <h2 className="mx-auto mb-8 max-w-[900px] font-display text-[42px] leading-none lg:text-[80px]">Start with one thing you love.</h2>
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-9"><ButtonLink href="/shop" variant="light">Shop the collection</ButtonLink><Link href="/journal" className="link-draw text-[15px]">Read the Journal</Link></div>
        </Reveal>
      </section>
    </main>
  );
}
