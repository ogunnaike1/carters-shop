"use client";
import { useState, useId, type ReactNode } from "react";
import { Plus } from "lucide-react";

export function AccordionItem({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between py-5 text-left text-[15px] font-medium"
        >
          {title}
          <Plus strokeWidth={1.25} className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
        </button>
      </h3>
      <div id={id} role="region" hidden={!open} className="pb-6 text-[15px] text-body">
        {children}
      </div>
    </div>
  );
}
