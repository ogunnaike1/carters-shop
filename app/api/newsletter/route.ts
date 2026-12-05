import { NextResponse } from "next/server";
import { z } from "zod";
import { promises as fs } from "node:fs";
import path from "node:path";

const body = z.object({ email: z.string().trim().email(), company: z.string().optional() });

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (parsed.data.company) return NextResponse.json({ ok: true }); // honeypot: pretend success

  const supabaseReady = !!process.env.SUPABASE_SERVICE_ROLE_KEY && !!process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (supabaseReady) {
    // Supabase persistence is wired in Phase 4.
    return NextResponse.json({ error: "Newsletter sign-up isn't connected yet." }, { status: 503 });
  }
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Newsletter sign-up isn't connected yet." }, { status: 503 });
  }
  const file = path.join(process.cwd(), ".data", "newsletter.json");
  await fs.mkdir(path.dirname(file), { recursive: true });
  const existing: string[] = JSON.parse(await fs.readFile(file, "utf8").catch(() => "[]"));
  if (!existing.includes(parsed.data.email)) existing.push(parsed.data.email);
  await fs.writeFile(file, JSON.stringify(existing, null, 2));
  return NextResponse.json({ ok: true });
}
