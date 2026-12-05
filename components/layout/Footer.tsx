import Link from "next/link";
import { site } from "@/config/site";
import { FooterColumns } from "./FooterColumns";
import { Logo } from "@/components/ui/Logo";
import { NewsletterForm } from "@/components/ui/NewsletterForm";

const columns = [
  { title: "Shop", links: [["New Arrivals", "/shop?sort=newest"], ["Best Sellers", "/shop?sort=popularity"], ["Collections", "/collections"], ["Lighting", "/shop?room=Lighting"], ["Wall & Art", "/shop?room=Wall+%26+Art"]] },
  { title: "Support", links: [["Contact", "/contact"], ["FAQ", "/faq"], ["Shipping & Delivery", "/legal/shipping"], ["Returns & Refunds", "/legal/returns"]] },
  { title: "About", links: [["About Carter's Shop", "/about"], ["Journal", "/journal"], ["Privacy Policy", "/legal/privacy"], ["Terms & Conditions", "/legal/terms"]] },
] as const;

export function Footer() {
  return (
    <footer className="on-dark bg-bucktrout px-5 pb-8 pt-14 text-pearl md:px-10 md:pb-10 md:pt-24 lg:px-16">
      <div className="mx-auto grid max-w-[1312px] grid-cols-12 gap-x-6 gap-y-10 md:gap-y-14">
        <div className="col-span-12 lg:col-span-4">
          <p className="mb-4 text-[26px] md:mb-5 md:text-[30px]"><Logo markClass="h-[1.45em] w-[1.45em]" /></p>
          <p className="mb-7 max-w-[340px] text-sm leading-[1.7] text-pearl/75 md:text-[15px]">A curated collection of home accessories, chosen for warmth, character and quiet good taste.</p>
          <ul className="hidden gap-6 text-sm lg:flex">{site.social.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-65">{s.label}</a></li>)}</ul>
        </div>
        <FooterColumns columns={columns.map((c) => ({ title: c.title, links: c.links.map(([label, href]) => ({ label, href })) }))} />
        <div className="col-span-12 lg:col-span-2">
          <p className="meta-label mb-5 text-pearl/60">Newsletter</p>
          <p className="mb-4 text-sm leading-[1.6] text-pearl/75">New arrivals and quiet inspiration.</p>
          <NewsletterForm id="footer-email" tone="dark" compact />
        </div>
        <ul className="col-span-12 flex gap-[22px] border-t border-pearl/15 pt-6 text-sm lg:hidden">{site.social.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
      </div>
      <div className="meta mx-auto mt-12 flex max-w-[1312px] flex-col gap-2 border-t border-pearl/15 pt-6 text-xs text-pearl/65 md:mt-20 md:flex-row md:justify-between">
        <span>© 2026 {site.name}. All rights reserved.</span>
        <span><Link href="/legal/privacy" className="hover:underline">Privacy</Link> · <Link href="/legal/terms" className="hover:underline">Terms</Link> · <Link href="/credits" className="hover:underline">Photo credits</Link></span>
      </div>
    </footer>
  );
}
