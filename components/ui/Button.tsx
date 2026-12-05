import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "secondary" | "light";
const base =
  "inline-flex items-center justify-center gap-2 h-12 md:h-14 px-8 font-sans text-[15px] font-medium rounded-xs transition-colors duration-300 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";
const variants: Record<Variant, string> = {
  primary: "bg-burgundy text-white hover:bg-burgundy-hover",
  secondary: "border border-bucktrout text-bucktrout hover:bg-bucktrout hover:text-pearl",
  light: "bg-pearl text-bucktrout hover:bg-white",
};

type Common = { variant?: Variant; className?: string; children: ReactNode };

export function Button({ variant = "primary", className, children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({ variant = "primary", className, children, href }: Common & { href: string }) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  );
}
