// Usage: node scripts/qa-shots.mjs [baseUrl]  → saves qa/home-<width>-*.png and reports console errors + horizontal overflow
import { chromium } from "@playwright/test";
const base = process.argv[2] ?? "http://localhost:3100";
const widths = [[1440, 900], [1024, 800], [768, 1024], [390, 844]];
const browser = await chromium.launch();
for (const [w, h] of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const errors = [];
  page.on("console", (m) => { if (["error", "warning"].includes(m.type())) errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(base, { waitUntil: "networkidle" });
  await page.screenshot({ path: `qa/home-${w}-fold.png` });
  await page.screenshot({ path: `qa/home-${w}-full.png`, fullPage: true });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(w, "overflow:", overflow, "errors:", errors.length ? errors : "none");
  await page.close();
}
await browser.close();
