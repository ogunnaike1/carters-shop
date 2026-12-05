"use client";
import { useState } from "react";
import { z } from "zod";

const schema = z.string().trim().email();

export function NewsletterForm({ id = "newsletter-email", tone = "light", compact }: { id?: string; tone?: "light" | "dark"; compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [msg, setMsg] = useState("No spam. Unsubscribe any time.");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const hp = (new FormData(e.currentTarget).get("company") as string) || "";
    if (!schema.safeParse(email).success) { setState("error"); setMsg("Please enter a valid email address."); return; }
    setState("busy");
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, company: hp }) });
      if (res.ok) { setState("done"); return; }
      const data = await res.json().catch(() => ({}));
      setState("error"); setMsg(data.error ?? "Something went wrong. Please try again.");
    } catch { setState("error"); setMsg("Something went wrong. Please try again."); }
  }

  if (state === "done") return <p role="status" className="font-display text-3xl">Thank you. Your first note arrives soon.</p>;
  const dark = tone === "dark";
  return (
    <form onSubmit={submit} noValidate className={compact ? "" : "mx-auto w-full max-w-[560px]"}>
      <div className={compact ? "flex flex-col gap-2" : "flex flex-col sm:flex-row"}>
        <label htmlFor={id} className="sr-only">Email address</label>
        <input id={id} type="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); if (state === "error") { setState("idle"); setMsg("No spam. Unsubscribe any time."); } }}
          placeholder="Your email address" aria-invalid={state === "error"} aria-describedby={`${id}-note`}
          className={`h-14 shrink-0 sm:flex-1 border bg-white px-5 text-[15px] text-bucktrout placeholder:text-muted/80 sm:border-r-0 ${dark ? "border-pearl/30" : "border-bucktrout/35"}`} />
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
        <button type="submit" disabled={state === "busy"} className="h-14 shrink-0 bg-burgundy px-8 text-[15px] font-medium text-white transition-colors hover:bg-burgundy-hover disabled:opacity-60">
          {state === "busy" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <p id={`${id}-note`} role={state === "error" ? "alert" : undefined} className={`meta mt-4 ${state === "error" ? "text-burgundy" : dark ? "text-pearl/70" : "text-muted"}`}>{msg}</p>
    </form>
  );
}
