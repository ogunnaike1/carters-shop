"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Search, User, Heart, ShoppingBag, Menu } from "lucide-react";
import { site } from "@/config/site";
import { mainNav } from "@/config/nav";
import { useCart, cartTotals } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useUI } from "@/store/ui";
import { useHydrated } from "@/store/useHydrated";
import { Logo } from "@/components/ui/Logo";
import { MegaMenu } from "./MegaMenu";

const icon = { strokeWidth: 1.35, className: "h-[22px] w-[22px]" } as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<null | "shop" | "collections">(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const wish = useWishlist((s) => s.ids.length);
  const { openDrawer, openMenu } = useUI();
  const count = hydrated ? cartTotals(lines).count : 0;

  useEffect(() => {
    const el = sentinel.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!mega) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setMega(null); };
    const click = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest("[data-nav]")) setMega(null); };
    document.addEventListener("keydown", key); document.addEventListener("mousedown", click);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("mousedown", click); };
  }, [mega]);

  const open = (k: "shop" | "collections" | null) => { clearTimeout(timer.current); timer.current = setTimeout(() => setMega(k), k ? 120 : 0); };
  const solid = !isHome || scrolled;

  return (
    <>
      {/* 40px sentinel at the very top: nav goes solid once it leaves the viewport */}
      <div ref={sentinel} aria-hidden className="pointer-events-none absolute left-0 top-0 h-10 w-px" />
      <div className="sticky top-0 z-40 h-0" data-nav onMouseLeave={() => open(null)}>
        <nav aria-label="Main"
          className={`absolute inset-x-0 top-0 transition-[background-color,color,height,border-color] duration-[400ms] ${solid ? "h-[68px] border-b border-line bg-pearl/85 text-bucktrout backdrop-blur-md" : "h-[68px] border-b border-transparent text-pearl lg:h-[88px]"}`}>
          <div className="mx-auto grid h-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10 lg:px-16">
            <div className="flex items-center lg:hidden">
              <button aria-label="Open menu" onClick={openMenu} className="-ml-2.5 flex h-11 w-11 items-center justify-center"><Menu {...icon} /></button>
            </div>
            <Link href="/" aria-label={`${site.name} home`} className="justify-self-center text-[19px] lg:col-start-1 lg:row-start-1 lg:justify-self-start lg:text-[26px]"><Logo /></Link>
            <ul className="hidden gap-11 text-[15px] lg:flex">
              {mainNav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} onClick={() => setMega(null)} className="transition-opacity hover:opacity-65" aria-expanded={"mega" in n ? mega === n.mega : undefined} aria-haspopup={"mega" in n ? "true" : undefined}
                    onMouseEnter={() => open("mega" in n ? n.mega : null)} onFocus={() => open("mega" in n ? n.mega : null)}
                    onKeyDown={(e) => { if ("mega" in n && e.key === "ArrowDown") { e.preventDefault(); setMega(n.mega); } }}>{n.label}</Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-end gap-1 lg:gap-[22px]">
              <Link href="/search" aria-label="Search" className="flex h-11 w-11 items-center justify-center lg:h-auto lg:w-auto lg:p-1"><Search {...icon} /></Link>
              <Link href="/account" aria-label="Account" className="hidden p-1 lg:block"><User {...icon} /></Link>
              <Link href="/wishlist" aria-label={`Wishlist, ${hydrated ? wish : 0} saved`} className="relative hidden p-1 lg:block">
                <Heart {...icon} />
                {hydrated && wish > 0 && <span aria-hidden className="absolute right-0 top-0 h-2 w-2 rounded-full bg-tile" />}
              </Link>
              <button aria-label={`Open bag, ${count} items`} onClick={openDrawer} className="relative -mr-2.5 flex h-11 w-11 items-center justify-center lg:mr-0 lg:h-auto lg:w-auto lg:p-1">
                <ShoppingBag {...icon} />
                <span key={count} className={`meta absolute right-0.5 top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold lg:-right-1.5 lg:-top-1 lg:h-[17px] lg:min-w-[17px] ${solid ? "bg-bucktrout text-pearl" : "bg-pearl text-bucktrout"} ${count ? "animate-[pop_0.4s_var(--ease-editorial)]" : ""}`}>{count}</span>
              </button>
            </div>
          </div>
          <AnimatePresence>{mega && <MegaMenu kind={mega} onClose={() => setMega(null)} />}</AnimatePresence>
        </nav>
      </div>
      {!isHome && <div aria-hidden className="h-[68px]" />}
    </>
  );
}
