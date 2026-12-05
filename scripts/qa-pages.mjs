// node scripts/qa-pages.mjs → screenshots of inner pages at 1440 & 390, plus shop interaction checks
import { chromium } from "@playwright/test";
const base = "http://localhost:3100";
const pages = ["/shop", "/collections", "/collections/quiet-living", "/about", "/journal", "/journal/choosing-the-right-lamp"];
const browser = await chromium.launch();
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const errors = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: "networkidle" });
    await page.screenshot({ path: `qa/page-${w}-${p.replace(/\W+/g, "_")}.png`, fullPage: true });
    const of = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (of) console.log("OVERFLOW", w, p, of);
  }
  console.log(w, "errors:", errors.length ? errors : "none");
  await page.close();
}
// shop interactions (desktop)
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await page.goto(base + "/shop", { waitUntil: "networkidle" });
const count = async () => page.locator("main article").count();
console.log("initial cards:", await count(), "| status:", await page.locator('[role=status]').first().textContent());
await page.getByRole("button", { name: /^Vases/ }).click(); await page.waitForURL(/type=Vases/);
console.log("after Vases:", await count(), page.url());
await page.goto(base + "/shop?sort=price-desc", { waitUntil: "networkidle" });
console.log("highest first:", await page.locator("main article h3").first().textContent());
await page.goto(base + "/shop", { waitUntil: "networkidle" });
await page.getByRole("link", { name: "Load more" }).click(); await page.waitForURL(/page=2/); await page.waitForLoadState("networkidle");
console.log("after load more:", await count());
await page.goto(base + "/shop?q=lamp", { waitUntil: "networkidle" });
console.log("search lamp:", await count());
await page.goto(base + "/shop?type=Rugs&colour=Olive", { waitUntil: "networkidle" });
console.log("empty state:", (await page.locator("main h2").first().textContent()));
await browser.close();
