import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return <span className="meta-label inline-block rounded-xs bg-burgundy px-2.5 py-1 text-[11px] text-white">{children}</span>;
}
