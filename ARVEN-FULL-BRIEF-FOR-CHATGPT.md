# ARVEN Website — Full Project Brief for ChatGPT

**Purpose of this document:**  
Paste this entire brief into ChatGPT and ask it to return a **recommendation prompt / roadmap** for what to improve next on the ARVEN website (design, UX, features, commerce readiness, content, performance). Respond in clear, prioritized recommendations. Do not invent product facts that contradict the honesty rules below.

---

## 1. Brand & business

**Brand:** ARVEN  
**Tagline:** A better space to work.  
**Positioning:** Premium Scandinavian workspace accessories — accessible luxury, calm, material-aware, timeless. Not mass-market, not tech-gadget, not “hype” retail.

**Visual direction:** Dark Cozy Scandinavian Luxury  
- Warm, dark, cozy, premium — not cold minimalism, not flat black  
- Espresso / walnut atmosphere with cream breathing room  
- Restrained accents; no loud gradients, purple themes, or glow clutter  

**Business model:**  
- ARVEN does **not** hold inventory — supplier direct fulfillment only  
- At most one sample of each product may be purchased for testing  
- **No real checkout / payments** without explicit approval  
- Site is a premium digital showroom + frontend foundation, not a live store  

**Honesty rules (critical):**  
- Never invent prices, dimensions, certifications, reviews, ratings, or stock  
- Desk Mat material = **PU synthetic leather / leather-look** (never genuine leather in catalog/PDP)  
- Studio / concept renders must be labelled as such — never as supplier photography  
- Draft colour variants are studies, not purchasable SKUs  
- 3D Collection 01 prototypes (`products.ts`) are separate from commercial catalog (`catalog.ts`) — do not merge into confirmed product facts  

---

## 2. Tech stack

- **Next.js** App Router (v16.x) + React 19 + TypeScript  
- **Tailwind CSS** v4 with design tokens in `globals.css`  
- **Motion** (Framer Motion successor) for UI animation  
- **GSAP + ScrollTrigger** for scroll-linked sequences (story word ink-in; formerly Editions horizontal pin)  
- **Three.js + React Three Fiber** for interactive 3D studio  
- Local state via `useSyncExternalStore` + `localStorage` (cart, recently viewed, showcase, experience layers)  
- Fonts: **Cormorant Garamond** (display/headings/wordmark), **Jost** (body/UI/eyebrows)  
- Local dev/production preview typically on **http://localhost:3010** (not to be confused with other projects on :3000)

---

## 3. Design system (palette & type)

| Role | Hex |
|---|---|
| Espresso Brown | `#29231F` |
| Dark Walnut | `#403128` |
| Warm Mocha | `#66513F` |
| Muted Taupe | `#B09A80` |
| Warm Sand | `#C9BBA7` |
| Soft Cream | `#E0D5C5` |

Semantic tokens wrap these (`graphite`, `ivory`, `leather`, `champagne`, etc.).  
Grain overlay sitewide. Soft bridges between sections. Editorial panels (`panel-editorial`), espresso glow surfaces, lamp-lit atmosphere shells on interior pages.

---

## 4. Site map & routes

| Route | Purpose |
|---|---|
| `/` | Homepage (hero → intro → 3D studio + colors → story → spaces → newsletter) |
| `/products` | Catalog grid (atmospheric, products visible above the fold) |
| `/products/[slug]` | Product detail (gallery, draft colours, related, recently viewed) |
| `/cart` | Preview cart (localStorage; no payments) |
| `/checkout` | Checkout **preparation** only — form review, nothing submitted |
| `/capture` | Internal/tool page (not a public marketing CTA) |
| `robots.txt` / `sitemap.xml` | SEO basics |

---

## 5. Homepage structure (current order)

1. **Hero** — Full-bleed lifestyle photo (desk lamp / dark cozy), cinematic clip-path image open, letter-reveal “ARVEN”, tagline, body, CTAs: Explore the collection → `/products`, View in 3D → `#studio`, scroll cue → `#intro`. Magnetic buttons. Scroll parallax on image/copy.  
2. **Intro** (`#intro`) — Cream island. Editorial SplitText manifesto, material marquee, three parallax study images with numbered markers + clip reveals.  
3. **Showcase / Studio** (`#studio`) — Dark studio. Interactive R3F 3D of Collection 01 prototypes (Desk Mat, Pen Holder, Cable Organizer). Object picker, drag/keyboard rotate, **5 Colors swatches directly under the 3D canvas** (`#colors`) syncing live to leather colourways.  
4. **Colors material study strip** — Compact study photo/note for the active colourway (selection itself is under the 3D).  
5. **Story** (`#story`) — Cream island. GSAP scrub word-by-word manifesto; walnut image + principles (tools/pattern workshop images removed).  
6. **Spaces** (`#spaces`) — Dark espresso treatment. Lifestyle photography + full-bleed closing chapter.  
7. **Newsletter** (`#newsletter`) — Preview-only signup (honest: not connected; label “Preview”; does not store email).  
8. **Footer** — Atmospheric backdrop, explore links, collection links, join list → `/#newsletter`, back to top.

**Removed earlier:** Homepage “Objects” / FeaturedProducts section (redundant with Products page).

---

## 6. Navigation

**Desktop primary:** Studio, Colors  
**Desktop secondary:** Products, Story, Spaces  
**Also:** Wordmark home, Cart icon (opens drawer), Join the list (xl+), mobile full-screen menu  

Active section highlighting on homepage via scroll spy.  
Nav bar transparent over hero → solid espresso/blur past hero. Hide-on-scroll-down.

---

## 7. Catalog & products

**Commercial catalog products (all `purchasable: false`, mostly `availability: "draft"`):**

1. **Desk Mat** — Material confirmed: PU synthetic leather / leather-look. Studio render + colour studies linked to 5 draft variants. Has 3D `showcaseId`.  
2. **Cable Manager** — Studio render; material/price/dims unset. 3D linked.  
3. **Desk Organizer** — No imagery yet; no 3D.  
4. **Pen Holder** — Studio render; unset specs. 3D linked.  

**3D / colourways (visual prototypes, not confirmed SKUs):**  
Brown, Black, Forest Green, Taupe, Warm Ivory — swatches + leather material params for Three.js.

**Product page features:**  
- Atmospheric shell (lifestyle photo + lamp wash)  
- Gallery with expand → full lightbox; draft colour picker syncs gallery  
- Honest empty specs messaging  
- Add to cart disabled → status panel “Not available for purchase” (test mode can enable local add in `next dev` only)  
- Related products + recently viewed (localStorage)  
- Studio CTA deep-link `/?product=…#studio`

**Products index:** Compact header + grid immediately (no tall hero that forces scroll). Catalog cards with quick view.

---

## 8. Interactive / experience features (Phase 3–3.5)

- **Custom desktop cursor** (`CursorFollower`) — contextual labels via `data-cursor`; fine pointer only; respects reduced motion; native cursor on touch  
- **Image lightbox** — keyboard arrows/Escape, thumbnails  
- **Product quick-view modal** — preview + View product / Collection  
- **Scroll progress** line (reduced-motion off)  
- **Back to top** floating control  
- **Magnetic** CTAs (reduced-motion safe)  
- **ClipReveal / SplitText / Reveal** motion primitives  
- **AtmosphereShell** on products / PDP / cart / checkout for dark cozy continuity  
- **Cart drawer** + cart page; qty stepper micro-interactions  
- **ExperienceRoot** mounts global layers  

---

## 9. Cart & checkout status

- Local cart foundation (`cart-store`)  
- All catalog items non-purchasable in production mindset  
- Dev cart test mode only when `next dev` + env flag  
- Checkout page: contact/shipping form, **Review details** validates locally, **never submits**, no payment, “Checkout coming soon” as status text (not a fake solid button)  
- Shipping markets may be placeholder-labelled  

---

## 10. Motion & animation inventory

- Intro curtain on load  
- Hero: clip-path open, letter rise, parallax, magnetic CTAs  
- SplitText masked word reveals  
- GSAP ScrollTrigger: story manifesto opacity scrub  
- 3D stage mount fade; camera rig drag/nudge  
- Color study image clip transitions  
- Marquee (Intro materials) — paused under reduced motion  
- Page transitions: soft, editorial; no scroll-jacking on Colors (old Editions horizontal pin was removed/replaced)  

**A11y:** `prefers-reduced-motion` respected widely; skip link; keyboard studio/colour radios; Escape closes overlays.

---

## 11. Phase history (what was built in this project arc)

| Phase | What landed |
|---|---|
| Foundation | Next App Router site, brand system, hero, sections, R3F studio |
| Product presentation | Catalog vs 3D separation, honest image kinds, PDPs |
| Cart 2A | Drawer, page, localStorage, gated add |
| Checkout prep 2B | Form UI, review-only, no payments |
| Visual upgrade 3 | Atmosphere, panels, editorial surfaces |
| Motion/interaction 3.5 | Cursor, lightbox, quick view, recently viewed, related, micro-interactions |
| Audit 4 | Removed dead/misleading/duplicate controls; honest newsletter/checkout CTAs |
| Structural | Removed Objects section; Editions → Colors; Colors under 3D; products above-fold; Story tools images removed; sitewide dark cozy vibe push |

---

## 12. What works well today

- Strong brand-first hero and dark cozy identity  
- Honest catalog (no fake prices/specs)  
- Impressive 3D studio with live colourways  
- Premium interaction layer without fake commerce  
- Products visible immediately on `/products`  
- Colors selectable next to 3D without a long separate journey  

---

## 13. Known gaps / missing / incomplete

**Content & product truth**  
- Most materials, dimensions, prices still unset  
- Desk Organizer has no images  
- Colourways are draft studies only  
- Lifestyle photography is largely Unsplash stand-ins pending real ARVEN shoot  
- Newsletter not connected to a provider  

**Commerce**  
- No real payments, orders, tax, shipping quotes, accounts  
- No inventory (by design) — future: supplier fulfillment, not warehouse stock UI  
- Checkout is prep theater only  

**UX / product discovery**  
- Search overlay not built  
- Filtering/sorting limited (small catalog)  
- No dedicated `/colors` route (section on homepage)  
- Capture page exists but isn’t public nav  

**Technical / polish opportunities**  
- Performance budget of 3D + many images on mobile  
- Further unify light islands (Intro/Story) vs dark majors if desired  
- Possible stronger shared-element transitions page-to-page  
- SEO imagery / Open Graph images may be incomplete  
- Analytics / consent not defined  
- Real supplier photography pipeline not wired  
- i18n: primarily English (en_GB metadata); user often communicates in Danish  

**Design feedback already addressed partially**  
- User wanted whole site to match hero vibe → AtmosphereShell + darker Spaces  
- User wanted products above fold → done  
- User wanted colors next to 3D → swatches under canvas; study strip below  

---

## 14. Constraints for any future recommendations

1. Do not invent product specs, prices, reviews, or stock.  
2. Do not enable real payments without explicit approval.  
3. Keep Cormorant Garamond + Jost; keep Dark Cozy Scandinavian Luxury.  
4. Do not remove R3F studio without permission.  
5. Prefer few exceptional interactions over many mediocre ones.  
6. Respect reduced-motion and keyboard access.  
7. Desk Mat = PU / leather-look in commercial copy.  
8. Prefer supplier-fulfillment mental model over inventory systems.  

---

## 15. Request to ChatGPT

Using everything above, produce:

1. **A short executive diagnosis** of where ARVEN’s site is strong vs weak as a premium showroom.  
2. **A prioritized recommendation roadmap** (Next 7 days / Next 30 days / Later) covering design, UX, content, commerce readiness, and technical polish.  
3. **A single “master prompt”** the team can paste into Cursor/Claude to implement the top recommendations without breaking honesty rules or the existing stack.  
4. Call out anything that would **hurt** the brand if done (e.g. fake social proof, aggressive checkout, inventory lies).  

Be specific and practical. Assume the audience is a software engineer + brand owner shipping a Scandinavian luxury accessories site.
