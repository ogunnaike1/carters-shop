# CARTER'S SHOP — Build Handoff for Claude Code

> **How to use:** Create an empty project folder, drop this file and `BRIEF.md` (the original creative brief) into it, open it in VS Code, start Claude Code, and say:
>
> *"Read HANDOFF.md and BRIEF.md fully. Follow the build phases in order. Stop at the end of Phase 2 so I can review the homepage before you continue."*

`BRIEF.md` is the source of truth for tone, copy and requirements. This file turns it into concrete decisions, architecture and an ordered build plan. Where the two conflict, BRIEF.md wins, except for the "Hard rules" below and these **approved overrides, which supersede BRIEF.md**:

1. **Colour palette:** use the palette in §3 (Lacey Pearl / Seaside Sand / Mexican Tile / Classic Burgundy / Bucktrout Brown), NOT the palette in BRIEF.md §2.
2. **Hero:** full-screen (100svh) with the headline, description and CTAs **centred** over the image (§7B).
3. **The approved design already exists. Build THAT, do not invent a layout.** It lives in `./design/`:
   - `design/screenshots/`: full-page renders of the approved screens. `home-desktop-01…08.png` (top to bottom; `home-desktop-FULL.png` is the whole page), `home-mobile-01…05.png`, `product-desktop.png`. **Look at every one of them before writing UI code.**
   - `design/Main.dc.html` (desktop homepage), `design/Mobile.dc.html` (mobile homepage), `design/Product.dc.html` (product page): the design source. The markup between `<x-dc>` and `</x-dc>` is ordinary HTML with **inline styles that carry the exact sizes, spacing, colours, grid spans and font sizes**; `{{ ... }}` marks template values and `<sc-for>`/`<sc-if>` mark loops/conditions (translate them into React). The `<script>` at the bottom holds the sample data (products, rooms, collections, slide copy) and the interaction logic (hero slide state, wishlist, cart drawer). Port these faithfully to Next.js + Tailwind components.
   - The screenshots were rendered without internet access, so the serif text looks like a generic serif. The real fonts are Cormorant Garamond / DM Sans / Manrope as specified in §3.
   - The coloured blocks labelled "Photograph · …" are placeholders for photography. Replace them with real verified photos using §6. Product shapes (vase, bowl, lamp…) are placeholders for product photos too.

**Do not stop after scaffolding.** A bare page with just the shop name is a failed result. Complete Phases 0, 1 and 2 in one go: the entire homepage (every section from the screenshots, working hero carousel, nav, mega menu, cart drawer) must be built and running before you pause for review.

---

## 0. Hard rules (read first)

1. **Never invent image URLs.** Every image must be verified (HTTP 200, `image/*`) before it is referenced. See §6 for the sourcing pipeline. If an image cannot be verified, render the neutral `ImagePlaceholder` component (Soft Sand block with a small label), never a made-up link.
2. **No fake interactions.** Every visible button/link must work or be absent. Features that need credentials (payments, Supabase) must degrade gracefully with a clearly worded notice (see §9), not a silent no-op.
3. **Exactly three typefaces:** DM Sans (UI/body), Cormorant Garamond (editorial display), Manrope (prices, labels, metadata). Load via `next/font/google`. No Inter/Roboto/Arial/system fallbacks as the design font.
4. **Restrained palette only** (tokens in §3). No gradients except a very subtle legibility scrim on hero images. No glassmorphism beyond the sticky nav blur.
5. **Animate with purpose.** Respect `prefers-reduced-motion` everywhere (disable parallax, reveals, auto-advance).
6. **Build the homepage first, get the art direction right, then extend.** Pause for review after Phase 2.
7. **The site runs with zero credentials** (local seed data, local persistence in dev) and upgrades automatically when `.env.local` is filled in.

## 1. Decisions to confirm with the user (defaults in bold)

Ask once at the start, in a single message, then proceed with defaults if unanswered:

| Decision | Default |
|---|---|
| Currency | **USD** via `NEXT_PUBLIC_CURRENCY` + `formatPrice()` helper (never hard-code symbols). User is Nigeria-based, so NGN is a one-line switch; confirm what their Paystack account supports. |
| Payment gateway | **Paystack** (architecture is provider-agnostic; Stripe stub optional) |
| Unsplash API key available? | **Yes → use API**; No → use the manual-curation fallback in §6 |
| Supabase project ready? | **No → seed-data mode**; schema + seed script provided |
| Shipping | **Flat rate $12, free over $150**, configurable in `config/site.ts` |

## 2. Stack

- Next.js (latest stable) App Router, TypeScript strict, Tailwind CSS (use `@theme` tokens), `next/image`, `next/font/google`
- Framer Motion: UI interactions (drawer, menus, wishlist heart, quantity, page enter)
- GSAP + ScrollTrigger: scroll reveals, parallax, image masks, hero timeline (register plugins once, in a client-only hook; always use `gsap.context()` and revert on unmount; call `ScrollTrigger.refresh()` after route changes and image loads)
- Lenis for smooth scrolling (optional but recommended; disabled under reduced motion; wire to ScrollTrigger via `lenis.on('scroll', ScrollTrigger.update)`)
- Zustand with `persist` (localStorage) for cart, wishlist, UI state
- Lucide React icons (stroke width 1.25–1.5 for the refined look)
- Supabase (`@supabase/supabase-js`, `@supabase/ssr`) for products, orders, newsletter, contact, auth
- Zod for validation (forms + API routes), `react-hook-form` for forms
- Playwright for responsive screenshot checks; `@axe-core/playwright` for accessibility

## 3. Design system

### Colour tokens (approved palette, sampled from the client's reference image)

```
--pearl:     #E9E5E2   Lacey Pearl: page background
--porcelain: #FFFFFF   inputs, drawers, cart lines
--card:      #F4F1EF   product image grounds (very light neutral)
--sand:      #DAD0C9   secondary sections (light tint of Seaside Sand), dividers
--seaside:   #B59F92   Seaside Sand: borders, subtle accents (not body text)
--tile:      #C18E73   Mexican Tile: small accents, swatch rings, hover highlights (not body text)
--burgundy:  #66151C   Classic Burgundy: buttons, active states, badges
--bucktrout: #180D09   Bucktrout Brown: primary text, footer background
```

Derived (define once, don't improvise): `--text-muted: #62544E`, `--text-body: #46372F`, `--line: rgb(24 13 9 / 0.12)`, `--scrim: rgb(24 13 9 / 0.22)`, `--burgundy-hover: #4A0F14`. Hero/tile placeholder tones used in the comp: `#66151C`, `#8A5A48`, `#3A2420`, `#6E5A50`, `#7B4F3F` (all give ≥ 4.5:1 with Lacey Pearl text).

Usage: Lacey Pearl as the site background; white or `--card` for product cards; Bucktrout Brown for typography and the footer; Classic Burgundy for primary buttons with white text; Mexican Tile and Seaside Sand only as small accents. Keep it restrained: no gradients beyond the hero scrim, no extra colours.

**Contrast:** Seaside Sand and Mexican Tile fail WCAG AA as text on Lacey Pearl. Use them only for non-text accents and borders. Verify every text/background pair ≥ 4.5:1 (3:1 for large text).

### Typography

| Role | Font | Usage |
|---|---|---|
| `font-sans` | DM Sans 400/500 | nav, buttons, body, product names, descriptions |
| `font-display` | Cormorant Garamond 400/500 (italic only on rare single-word emphasis) | hero, section titles, pull quotes, journal titles |
| `font-meta` | Manrope 500/600 | prices, category labels, badges, counts, form labels, breadcrumbs |

Scale (fluid with `clamp`): Display XL `clamp(3rem, 7vw, 7rem)` / 0.95 line-height / −0.01em; Display L `clamp(2.25rem, 4.5vw, 4.5rem)`; Display M `clamp(1.75rem, 3vw, 3rem)`; Body 16–17px / 1.65; Small 14px; Meta 12–13px with `0.04em` tracking. Uppercase only for tiny Manrope labels (≤ 12px), nowhere else.

### Shape, spacing, motion

- **Radius:** 0–2px everywhere (cards, buttons, inputs, images). Pills only for the colour-swatch dots. This is a deliberate rejection of the rounded SaaS look.
- **Layout:** max content width 1440px; 12-col grid; page gutters 20px mobile / 40px tablet / 64px desktop. Section vertical rhythm 96px mobile / 160px desktop. Product cards use a **4:5 image ratio** site-wide.
- **Buttons:** Primary = Classic Burgundy bg, white text, 0 radius, 48–56px height, hover darkens to `--burgundy-hover`. Secondary = 1px Bucktrout border, transparent, fills Bucktrout on hover. Text link = underline that draws from left on hover.
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` for reveals/drawers; durations 0.6–1.0s for scroll reveals, 0.25–0.35s for micro-interactions.
- **Focus:** visible 2px Bucktrout Brown outline with 3px offset on all interactive elements. Skip-to-content link.

Implement tokens in `app/globals.css` (`@theme`), and mirror in `config/design-tokens.ts` if JS access is needed.

## 4. Information architecture

### Two taxonomies (keep both)

- **Product type** (17, from the brief): Vases, Table Lamps, Bowls, Wall Art, Sculptures, Pillows, Blankets & Throws, Ceramics, Mirrors, Trays, Candle Holders, Planters, Rugs, Tableware, Storage, Clocks, Decorative Objects.
- **Room** (6, homepage "Shop by Category"): Living Room, Bedroom, Dining & Kitchen, Lighting, Decorative Objects, Wall & Art. Each product has `rooms[]`.
- **Collections** (4): *The Quiet Living Collection* (stone, pale oak, still silhouettes), *Objects of Interest* (sculptural, conversation pieces), *The Soft Living Edit* (linen, wool, bouclé, textiles), *Everyday Elegance* (tableware, trays, daily rituals). A product can belong to several.

### Routes

```
/                       Homepage
/shop                   Catalogue (filters/sort/load-more, URL-synced)
/shop/[category]        Optional alias: pre-filtered by product type or room
/products/[slug]        Product detail (SSG via generateStaticParams)
/collections            Collections index
/collections/[slug]     Collection detail
/about
/wishlist
/cart
/checkout               Details, shipping, payment
/checkout/success       Order confirmation (reads ?order=ID, verifies server-side)
/search                 ?q= results + filters
/journal                Editorial index
/journal/[slug]         Article
/contact
/faq
/account                Magic-link sign-in + order history (the account icon must lead somewhere real)
/legal/privacy  /legal/terms  /legal/shipping  /legal/returns
not-found.tsx, error.tsx, loading.tsx
```

### Project structure

```
app/
  (site)/…routes above… layout.tsx template.tsx
  api/
    checkout/route.ts            create order + init payment
    payments/verify/route.ts     server-side verification
    webhooks/paystack/route.ts   HMAC-SHA512 signature check, idempotent
    newsletter/route.ts  contact/route.ts
  sitemap.ts robots.ts
components/
  layout/   AnnouncementBar Navbar MegaMenu MobileMenu Footer SearchOverlay CartDrawer PageTransition
  home/     HeroCarousel CategoryGrid NewArrivals EditorialBanner BestSellers BrandStory CollectionsShowcase JournalPreview Newsletter
  product/  ProductCard ProductGallery ProductInfo VariantSelector QuantityStepper RelatedProducts QuickAdd WishlistButton
  shop/     FilterPanel SortSelect ActiveFilters ProductGrid LoadMore
  ui/       Button Input Select Checkbox Accordion Badge Breadcrumbs ImagePlaceholder RevealText RevealImage Toast
  motion/   useGsap.ts useLenis.ts Reveal.tsx Parallax.tsx
lib/
  data/     products.ts collections.ts journal.ts   (provider switch: Supabase ↔ seed)
  supabase/ client.ts server.ts
  payments/ provider.ts paystack.ts stripe.stub.ts
  utils/    formatPrice.ts cn.ts slugify.ts
store/      cart.ts wishlist.ts ui.ts
data/       seed/products.json collections.json journal.json  image-manifest.json
config/     site.ts nav.ts design-tokens.ts
scripts/    fetch-images.ts verify-images.ts seed-supabase.ts
supabase/   schema.sql  policies.sql
public/images/…            verified, locally stored images
docs/       SETUP.md PAYMENTS.md IMAGE-CREDITS.md
```

## 5. Data model

```ts
type Product = {
  id: string; slug: string; name: string;
  type: ProductType; rooms: Room[]; collections: CollectionSlug[];
  price: number; compareAtPrice?: number;        // minor units (cents) to avoid float bugs
  shortDescription: string; description: string;
  images: { src: string; alt: string; width: number; height: number }[];  // [0]=primary, [1]=hover/lifestyle
  colours: { name: string; hex: string; imageIndex?: number }[];          // filterable
  sizes?: { label: string; priceDelta?: number }[];
  specs: { label: string; value: string }[];     // material, dimensions, weight, care, origin
  stock: number; badges?: ('New'|'Bestseller'|'Limited')[];
  popularity: number; createdAt: string;
  relatedIds?: string[];
};
```

`supabase/schema.sql` must define: `products`, `product_images`, `collections`, `collection_products`, `orders`, `order_items`, `newsletter_subscribers` (unique email), `contact_messages`, `journal_posts`. Enable RLS: public read on catalogue tables; inserts to newsletter/contact via server route (service role) only; users read only their own orders. Store order totals server-side, **recompute prices from the database on checkout, never trust client prices.**

### Seed catalogue (≥ 48 products, ≥ 2 per product type; all 17 types represented)

Anchor products to include (expand with similar tasteful names; vary prices):

| Name | Type | Price | Colours |
|---|---|---|---|
| Sora Ceramic Vase | Vases | 68 | Bone, Clay |
| Alba Travertine Table Lamp | Table Lamps | 245 | Natural |
| Nilo Stoneware Bowl | Bowls | 54 (was 68) | Sand, Olive |
| Tessa Linen Cushion 50×50 | Pillows | 59 | Oat, Stone, Olive |
| Marlow Wool Throw | Blankets & Throws | 135 | Ecru, Taupe |
| Oren Arched Mirror | Mirrors | 289 | Oak, Black |
| Kiln Serving Tray | Trays | 78 | Walnut, Ivory |
| Vela Brass Candle Holder | Candle Holders | 46 | Brass |
| Terra Planter, Large | Planters | 92 | Terracotta, Bone |
| Dune Hand-Tufted Rug 160×230 | Rugs | 420 | Sand, Oat |
| Hearth Dinner Plate Set (4) | Tableware | 96 | Ivory, Speckle |
| Basket Weave Storage Basket | Storage | 64 | Natural |
| Arc Oak Wall Clock | Clocks | 118 | Oak |
| Form No. 3 Stone Sculpture | Sculptures | 175 | Alabaster |
| Study in Sand, Framed Print | Wall Art | 110 | Oak frame, White frame |

Copy: write original product descriptions (2–3 sentences, material-led, no clichés) and realistic specs (dimensions in cm, materials, care).

## 6. Image sourcing pipeline (critical)

Goal: consistent warm-neutral, natural-daylight, editorial-quality photography, with **every URL verified**.

**Preferred (Unsplash API, key in `UNSPLASH_ACCESS_KEY`):**
1. `scripts/fetch-images.ts` runs a query list per slot (e.g. `"ceramic vase neutral interior"`, `"travertine table lamp"`, `"linen cushion sofa"`, `"oak wall clock"`, `"minimal living room warm daylight"`), requests `orientation` appropriate to the slot (hero: landscape; product: portrait/squarish; categories: mixed).
2. Pick candidates, **view them** (download a small version and inspect) and reject anything with people's faces, visible brands/logos, saturated colour casts, or a mismatched mood. Prefer: warm pearl/sand/blush-neutral palettes with oak, stone and the occasional burgundy or terracotta accent, soft shadows.
3. Download full-quality files into `public/images/{hero,categories,products,collections,journal,about}/`, record in `data/image-manifest.json` (slot, local path, source URL, photographer, Unsplash photo URL, width, height, dominant colour for blur placeholder).
4. Trigger Unsplash's download endpoint per their API guidelines; generate `docs/IMAGE-CREDITS.md` and add a small credits line in the footer/about page.
5. `scripts/verify-images.ts` (run in CI/prebuild): every manifest file exists, is a decodable image, meets min size (hero ≥ 2400px wide; product ≥ 1200px), and every `src` used in data resolves.

**Fallback (no API key):** use WebSearch/WebFetch to locate real Unsplash/Pexels photo pages, take the real image URL from the page, `curl -I` it to verify 200 + `image/*`, then download locally and record in the manifest. Same visual review step.

**Always:**
- Generate `blurDataURL` placeholders (`plaiceholder` or `sharp`) so images fade in without layout shift.
- Provide alt text for every image (descriptive, not keyword-stuffed).
- Product pages need **≥ 3 images each** (primary on white/neutral, close-up/detail, lifestyle). If the pipeline can't supply 3 distinct verified images per product, reuse a verified detail/lifestyle image from the same type and flag it in `docs/IMAGE-CREDITS.md`.
- Tell the user plainly in the final report: these are stock photographs standing in for real inventory photography, and the manifest is the single place to swap in the brand's own photos.

## 7. Page specifications

### Global chrome

- **AnnouncementBar:** 36px, `--sand` bg, Manrope 12px, centred "Thoughtful pieces for a more beautiful home." Dismissible state persisted; slides away on scroll.
- **Navbar:** wordmark left (Cormorant, letter-spaced "CARTER'S SHOP", or "Carter's Shop" small caps, pick one and use consistently); centre Home / Shop / Collections / About / Journal; right Search, Account, Wishlist (count dot), Bag (live count). Over the hero: transparent, Lacey Pearl text. After ~40px scroll: Lacey Pearl at ~85% + `backdrop-blur-md`, 1px `--line` bottom border, text switches to Bucktrout Brown, height compacts 88→68px. Non-hero pages start in the solid state. Hide-on-scroll-down/show-on-scroll-up is optional.
- **MegaMenu (Shop, Collections):** opens on hover/focus with a 120ms intent delay, closes on Esc/outside click. Shop: 3 columns (By Room, By Type, Featured) + one image card. Collections: 4 image tiles. Fully keyboard accessible (`aria-expanded`, arrow keys).
- **MobileMenu:** full-screen Lacey Pearl overlay, large Cormorant links with staggered entrance, accordions for Shop/Collections, search field, account/wishlist links, 44px+ touch targets, focus trap, body scroll lock.
- **SearchOverlay:** full-width panel, instant suggestions (products + categories), Enter → `/search?q=`.
- **CartDrawer:** right-slide (desktop 440px) / bottom-sheet-style full-height (mobile). Line items with image, variant, stepper, remove; subtotal; free-shipping progress line; "View bag" + "Checkout". Opens on add-to-cart; focus-trapped; closes on Esc/overlay.
- **PageTransition:** `template.tsx` with Framer Motion enter animation (opacity 0→1, y 12→0, 0.5s). Exit animations are unreliable in the App Router, so don't depend on them. Scroll to top on navigation, then `ScrollTrigger.refresh()`.
- **Footer (Bucktrout Brown bg, Lacey Pearl text):** brand + short description; Shop, Customer Support (Contact, FAQ, Shipping & Delivery, Returns & Refunds), About (About Carter's Shop, Journal), Legal (Privacy, Terms); social icons (use brand-appropriate generic links from `config/site.ts`, not dead `#`); newsletter signup (same working component); copyright line.

### Homepage (art-direct this one carefully)

**A. Announcement bar**, then **B. Hero carousel**
- **100svh, full screen** (min 620px; the announcement bar sits above and the hero height is `100svh` minus its height, so bar + hero = one screen), 4 slides (copy for 3 given in BRIEF; add slide 4: "Warmth, Layered." / "Textures that soften every room." / CTA "Shop Textiles").
- Cinematic crossfade (1.2s) with the incoming image easing from scale 1.08→1.0 over ~7s (Ken Burns, subtle). Auto-advance every 7s, pause on hover/focus/touch and when the tab is hidden; stop entirely under reduced motion.
- **Everything centred** (horizontally and vertically) over the image: small label, headline (Display XL Cormorant, Lacey Pearl, max-width ~1040px), supporting text (max ~520px), then primary CTA (Lacey Pearl button, Bucktrout text) + secondary text link, centre-aligned. Controls stay out of the centre: progress bars + counter bottom-left, arrows bottom-right.
- Text reveal per slide: headline lines slide up from a mask, 0.9s, staggered 0.08s.
- Controls: prev/next arrows bottom-right; pagination as thin 1px progress bars (active bar fills over the slide interval) with slide counter "01 / 04" in Manrope.
- Overlay: flat `--scrim` tint plus (if needed) a very subtle bottom-to-top scrim for legibility. Mobile: use `object-position` per slide (store `focal: {x,y}` in manifest), headline `clamp` down to ~2.75rem, arrows hidden, swipe enabled.
- Keyboard accessible, `aria-roledescription="carousel"`, live region only when auto-play is off.

**C. Shop by Room:** asymmetric 12-col editorial grid, not identical boxes. Suggested: Living Room (7 cols, tall), Bedroom (5 cols), Dining & Kitchen (4), Lighting (4), Decorative Objects (4), Wall & Art (full-width landscape strip or 8/4 split). Name in Cormorant over/under the image, small "Explore →" link in Manrope, hover: image scale 1.04 over 1.1s, arrow nudge. Image reveal mask on scroll.

**D. New Arrivals:** 4-up desktop / 2-up mobile (horizontal snap-scroll acceptable on mobile). ProductCard: 4:5 white-ground image, hover swaps to second image (crossfade 0.5s), wishlist heart top-right, "Quick add" bar sliding up from the image bottom (desktop) / persistent compact "+" button (touch). Quick add on multi-variant products opens a small variant picker, never adds a default variant silently. Below image: type (Manrope, muted), name (DM Sans), price (Manrope; strike-through compare-at in muted). Staggered entrance 0.08s.

**E. Editorial banner "Your Home, Your Story.":** full-bleed 80–90vh image with gentle parallax (±8% max), text block with line-mask reveal, CTA to `/collections`.

**F. Best Sellers:** different layout from D to avoid repetition. For example, a large featured product (6 cols) beside a 2×2 grid, or a tabbed filter by type. Fully working cards.

**G. Brand Story "Beauty Lives in the Details.":** two-column image + text, overlapping smaller second image, generous but not empty whitespace, 2–3 short paragraphs + small "Our story →" link to `/about`, 3 tiny value points (Curated, Considered, Made to last) in Manrope.

**H. Curated Collections:** four collections as a horizontal editorial strip or alternating large/small layout with names, one-line descriptions, item counts, and links. Visually distinct from C.

**I. Journal preview:** one large feature article + two stacked, with category, read time, date, Cormorant titles.

**J. Newsletter:** `--sand` section, centred Cormorant headline, email input + burgundy button, inline validation and success/error state, honeypot field, consent line.

**K. Footer.**

### Shop `/shop`
- Left sticky filter panel (desktop) / bottom-sheet filter drawer (mobile): Category (type), Room, Price (dual-range slider + min/max inputs), Colour (swatches), Availability (In stock / include out of stock). Active filter chips with "Clear all".
- Top bar: result count, search-within input, sort (Newest, Price low–high, Price high–low, Popularity).
- Grid: 2 cols mobile / 3 tablet / 3–4 desktop. **Load more** (not infinite scroll) with 12 per batch, item-count readout "Showing 12 of 48".
- All state in the URL (`?type=&room=&price=&colour=&stock=&sort=&q=&page=`) so pages are shareable; filtering is server-driven via the data layer with Suspense skeletons. Empty state with suggestions.
- Header block with a Cormorant title and short intro.

### Product `/products/[slug]`
- Gallery: large main image + thumbnail rail (desktop) / swipeable carousel with dots (mobile); click to open a zoom lightbox (keyboard accessible).
- Info panel (sticky on desktop): breadcrumbs, name (Cormorant), price, short description, colour swatches (changes gallery image if `imageIndex`), size selector if applicable, quantity stepper (min 1, max stock), **Add to bag** (primary), wishlist toggle, stock status ("Only 3 left"), shipping/returns summary accordion, specifications accordion, care accordion.
- Below: "You may also like" (related, same type/collection), "Complete the look" (cross-type, same collection), recently viewed (from persisted store).
- JSON-LD `Product` schema, OG image, per-page metadata.

### Collections, About, Journal
- `/collections`: large editorial tiles, alternating alignment; `/collections/[slug]`: hero image, intro essay, product grid.
- `/about`: Cormorant manifesto opening, founding story (invented but plausible and clearly marked as sample copy in a code comment so the user replaces it), philosophy (3 pillars), sourcing/craft section, team or studio imagery, closing CTA.
- `/journal`: featured article + grid, category filter. `/journal/[slug]`: article layout with large hero, readable measure (~680px), pull quote, inline images, "shop the story" product strip, next/prev article. Write 6 full articles (600–900 words) in `data/seed/journal.json` or MDX, original copy.

### Cart, Wishlist, Checkout
- **Cart:** line items with image/name/variant/price, stepper, remove, subtotal, shipping estimate (rule-based from config), order note, "Checkout" and "Continue shopping". Empty state.
- **Wishlist:** grid with remove + add-to-cart (variant picker if needed), empty state. Persisted.
- **Checkout:** two-column (form left, sticky summary right), mobile summary collapsed at top. Sections: Contact (email), Shipping address (country, state, city, postcode, phone), Delivery method, Payment, Review/pay. Zod validation with inline errors; autofill attributes; trust cues (secure payment note, returns link). On submit → `POST /api/checkout` → server recomputes totals from DB/seed, creates `orders` row (`pending`), initialises the payment, returns the redirect/authorization URL → on return `/checkout/success?order=…` calls server-side verify before showing confirmation and clearing the cart.

### Search, Contact, FAQ, Legal
- `/search`: query box, result count, same filter/sort components as shop, "did you mean"/popular suggestions on zero results. Simple scored match over name, type, room, description, colours (typo-tolerant via `fuse.js` is fine).
- `/contact`: form (name, email, subject select, message) → `/api/contact`; email/phone/hours/studio address from `config/site.ts`; use placeholders clearly marked in config for the user to replace.
- `/faq`: accessible accordion grouped by Orders, Delivery, Payment, Returns, Products (≥ 3 each).
- Legal: draft sensible policies, with a visible "Last updated" date and a code comment + SETUP.md note that **they are drafts requiring legal review** before launch.

## 8. Animation spec (GSAP + ScrollTrigger)

| Effect | Where | Spec |
|---|---|---|
| Section reveal | Every section heading/body | y 24→0, opacity 0→1, 0.9s, `start: "top 85%"`, `once: true` |
| Text line reveal | Hero, banner, story headlines | Split into lines (own utility, **no paid SplitText dependency**), each line in `overflow:hidden` mask, yPercent 110→0, stagger 0.08 |
| Image reveal mask | Category cards, story images | `clip-path: inset(0 0 100% 0)` → `inset(0)` with inner image scale 1.15→1, 1.2s |
| Parallax | Editorial banner, story image only | `yPercent` ±8, `scrub: true`; disabled on mobile < 768px and reduced motion |
| Staggered cards | New Arrivals, Best Sellers, shop grid | y 32→0, 0.08s stagger, batch via `ScrollTrigger.batch` |
| Nav state | Navbar | Class toggle at 40px scroll via ScrollTrigger (not scroll listeners), 0.4s transition |
| Hero | HeroCarousel | GSAP timeline per slide change, killed/reset cleanly on unmount and on prev/next spam |
| Micro-interactions | Buttons, icons | Framer Motion `whileTap` scale 0.98, icon nudges ≤ 4px, heart "fill" 0.3s, cart badge scale pop once |
| Drawer / menus | Cart, mobile menu, mega menu | Framer Motion, spring-free ease 0.45s |

Rules: no looping/floating animation, no bounce easing, nothing animates on every scroll tick except the two scrubbed parallax images, and everything animating is `transform`/`opacity`/`clip-path` only. Elements must be visible if JS fails (set initial hidden state via JS/GSAP `from`, not in CSS) and never cause layout shift.

## 9. Integrations and graceful degradation

| Service | Env vars | Without credentials |
|---|---|---|
| Supabase | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Data layer reads `data/seed/*.json`; newsletter/contact write to `.data/*.json` **in development only**; in production the routes return 503 and the UI says the form isn't connected yet. `/account` shows a notice that sign-in requires Supabase. |
| Paystack | `PAYSTACK_SECRET_KEY`, `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Checkout renders fully; the pay step shows a clear "Payments aren't configured yet. Add Paystack keys (see docs/PAYMENTS.md)" notice and creates no fake success. |
| Unsplash | `UNSPLASH_ACCESS_KEY` | Fallback pipeline in §6 |
| Site | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CURRENCY` | Defaults to `http://localhost:3000`, `USD` |

Payment architecture: `lib/payments/provider.ts` exports a `PaymentProvider` interface (`initialize(order) → {redirectUrl|reference}`, `verify(reference) → status`, `parseWebhook(req)`). `paystack.ts` implements it (amounts in the smallest currency unit; verify the transaction server-side; webhook validates the `x-paystack-signature` HMAC-SHA512 header and is idempotent on reference). Add `.env.example` with every variable and `docs/PAYMENTS.md` explaining sandbox testing, webhook URL setup, and a go-live checklist. Never expose secret keys to the client.

## 10. State, performance, accessibility, SEO

- **Cart store:** `{lines: {productId, variantKey, qty}[]}`; derive prices from the product data at render (never persist prices); merge identical variants; clamp to stock; hydrate safely (avoid SSR mismatch via a `useHydrated` guard and count badge that renders after hydration). Wishlist: array of product IDs. Both persisted.
- **Performance:** `next/image` everywhere with correct `sizes`, `priority` only on the first hero slide, lazy elsewhere; only import GSAP/ScrollTrigger in client components that need them; target Lighthouse mobile ≥ 90 Performance, ≥ 95 Accessibility/SEO/Best Practices, CLS < 0.05.
- **Accessibility:** semantic landmarks, labelled icon buttons, trapped focus in drawers/dialogs/menus, `aria-live` for cart updates, keyboard operable carousel/filters/gallery, reduced-motion support, 44px touch targets.
- **SEO:** per-page `generateMetadata`, canonical URLs, OG images, `sitemap.ts`, `robots.ts`, Product + Breadcrumb + Article JSON-LD.

## 11. Build phases

Work in order. Commit after each phase with a clear message. Run `tsc --noEmit`, `next lint` and `next build` before every commit.

**Phase 0: Setup.** Scaffold the app, install dependencies, configure fonts/tokens/Tailwind, `config/site.ts`, `.env.example`, folder structure, base UI primitives (Button, Input, Accordion, Badge, Breadcrumbs, ImagePlaceholder), `formatPrice`. Ask the §1 questions.

**Phase 1: Images and data.** Build and run the image pipeline (§6), create the seed catalogue, collections and journal data, Supabase `schema.sql` + seed script, data-layer provider switch. Show the user a contact sheet (a simple `/dev/images` route or a generated HTML grid) of the chosen photography for approval **before building UI on top of it**.

**Phase 2: Global chrome + Homepage.** Announcement bar, navbar (all states), mega menu, mobile menu, footer, hero carousel, all homepage sections A–K, Lenis + GSAP wiring, page transition. Screenshot at 1440, 1024, 768, 390. **STOP and ask the user to review the homepage art direction before continuing.**

**Phase 3: Commerce core.** Stores, ProductCard + quick add, cart drawer, Shop page with URL-driven filters/sort/load-more, Product page, Wishlist, Cart page, Search overlay + `/search`.

**Phase 4: Checkout and backend.** Checkout page, `/api/checkout`, payment provider abstraction + Paystack, verify route, webhook, success page, order persistence, newsletter + contact routes, `/account` magic-link + order history.

**Phase 5: Content pages.** Collections index/detail, About, Journal index/detail (6 articles), Contact, FAQ, four legal pages, 404/error/loading.

**Phase 6: Polish and QA.** Tune all animations, empty/loading/error states, SEO assets, `docs/SETUP.md`, `docs/PAYMENTS.md`, `docs/IMAGE-CREDITS.md`, README.

## 12. Definition of done

- [ ] `next build` passes with zero type or lint errors; no console errors/warnings on any route
- [ ] Every route in §4 renders at 390 / 768 / 1024 / 1440 widths without horizontal overflow (Playwright screenshots saved to `/qa`, reviewed by eye)
- [ ] Add to cart, quantity change, remove, wishlist toggle, filters, sort, load-more, search, newsletter, contact and checkout validation all verified by Playwright tests; cart and wishlist survive reload
- [ ] Every image referenced exists and is verified; no placeholder shown for any seeded product
- [ ] No text/background pair under WCAG AA; axe reports no serious/critical issues on home, shop, product, cart, checkout
- [ ] Reduced-motion mode verified (no auto-advance, no parallax, reveals are instant)
- [ ] Only DM Sans, Cormorant Garamond and Manrope load (check the network tab)
- [ ] No dead links or `href="#"` anywhere
- [ ] Visual check against §3 and BRIEF.md §13: no rounded-SaaS cards, no gradients beyond the legibility scrim, no repetitive section layouts

## 13. Final report format

When finished, reply with: what was built; how to run it (`npm i && npm run dev`); which env vars unlock which features; what is sample content the user must replace (stock photography, About story, contact details, legal drafts); and anything from §12 not fully met, stated plainly.
