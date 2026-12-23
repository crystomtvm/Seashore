# Seashore Island Retreat

# SEASHORE BEACH HOME STAY — FULL PROJECT PROMPT
# Project: Seashore Beach Home Stay (@seashorebeach_resort) — Agatti Island, Lakshadweep

---

## 0. PROJECT OVERVIEW

Build a complete, production-ready, ultramodern hospitality & island experience web application for **Seashore Beach Home Stay** (`@seashorebeach_resort`), a beachfront homestay located on **Airport Road, Agatti Island, Lakshadweep 682553, India**.

Tagline: **"Steps from the sea, miles from stress."**

Goal: One high-converting landing + booking experience. A guest must be able to:
1. Discover the 6 stays/packages in under 5 seconds
2. Understand price instantly (with occupancy multiplier)
3. Filter the gallery and view real angles of the property
4. Add to Trip Planner, pick dates/guests, and confirm via WhatsApp / DM in under 60 seconds

No fake data. No placeholder images. No empty states. No auto-advancing slideshows. No unnecessary marketing sections.

---

## 1. TECH STACK & ARCHITECTURE

- **React 19 + TypeScript 5 + Vite + Tailwind CSS**
- **Framer Motion** for spring physics + drawer / lightbox animations
- **Zustand** for `useResortStore` (activeIndex, virtualIndex, bag, occupancy, drawer state, filters)
- **TanStack Query** for `resort_packages` fetch
- **Lucide React** for icons (NO emoji)
- **Shadcn/ui + Tailwise primitives** (see §2)
- **Supabase PostgreSQL** with seamless local fallback — app must work immediately with zero env vars

### 1.1 Tailwise Reference — `tailwise-REFERENCE.zip` (`tailwise-example-main`)

Use Tailwise UI primitives and design tokens as the component foundation, upgraded to the stack above:

- `src/base-components/Headless/Slideover` → Slide-out Trip Planner drawer
- `src/base-components/Headless/Dialog` → Full-screen Gallery Lightbox
- `src/base-components/Headless/Tab` → Gallery category filtering
- `src/base-components/Litepicker` → Check-in / Check-out date range (fallback to native date inputs if Litepicker unavailable, with same validation)
- `src/base-components/Form/*` → `FormInput`, `FormSelect`, `FormLabel` for Guest Name, Phone, Dates, Guests, Room Preference
- `src/base-components/Button` → Primary / Secondary / Ghost buttons
- `src/base-components/Notification` → "Copied!" toast for Copy Booking Summary
- `src/base-components/Lucide` → All icons
- `src/components/LeafletMap` → Interactive Agatti Island map

Do NOT invent new design tokens that clash with Tailwise. Extend Tailwise tokens with the palette in §3.

### 1.2 Supabase Schema

```sql
-- Table: resort_packages (read)
-- id (text, pk), code (text), title (text), headline (text),
-- base_price (int), unit_label (text), billing_type (text: 'nightly' | 'package'),
-- description (text), bg (text), accent (text), image (text), specs (jsonb), sort_order (int)

-- Table: booking_inquiries (write)
-- id (uuid, pk, default gen_random_uuid()), created_at (timestamptz, default now()),
-- guest_name (text), phone (text), check_in (date), check_out (date),
-- total_nights (int), total_guests (int), room_multiplier (numeric),
-- items (jsonb), grand_total_inr (int), message (text), status (text, default 'new')
```

Query hook: `useResortPackages()` → Try Supabase `resort_packages` ordered by `sort_order`. On ANY error / missing env vars → instantly return the 6 seeded items in §5. Never show loading spinner > 400ms, never show empty state.

Booking save: Try `supabase.from('booking_inquiries').insert(...)`. On error → save to localStorage `seashore_booking_inquiries` + still open WhatsApp. Never crash, never block booking on DB failure.

---

## 2. PAGE STRUCTURE (TOP TO BOTTOM)

1. **Ultramodern Architectural Hero Frame** (§4)
2. **Explore by Experience Type — 4-Card Strip** (§4.4)
3. **Agatti Travel & Permit Concierge Trust Bar** (§4.5) — COMPACT, horizontal
4. **Interactive 3D Stays & Island Packages Configurator** — Split 42% / 58% (§5)
5. **Non-Repeating Property Gallery** — Filterable masonry + Lightbox (§6)
6. **Amenities, Leaflet Agatti Map & Architectural Footer** (§7)
7. **Slide-out Trip Planner Drawer** — Always available via header (§8)

Desktop: Hero is a rounded frame with 16px outer margin. Stays configurator is inside a white rounded card. Gallery + Amenities + Map scroll normally below.
Mobile / Tablet: Clean vertical stacking. No horizontal overflow. Hero stacks, configurator stacks, gallery becomes 2-col → 1-col, trust bar stacks.

---

## 3. VISUAL DESIGN SYSTEM

### 3.1 Palette

- Outer Canvas: Soft Alabaster Off-White `#F5F5F7`
- Hero Frame: Obsidian `#06141d` — dynamically shifting per active stay (see §5 for 6 bg values)
- Accents (per stay): `#2dd4bf`, `#38bdf8`, `#34d399`, `#fb923c`, `#facc15`, `#fb7185`
- Primary CTA Coral: `#FF5A5F` / `#E63946` (Book Your Stay, active states)
- Text on Dark: White `#FFFFFF` + White 70% for secondary
- Text on Light: Slate-950 `#020617` + Slate-500 for secondary
- Borders: White 10% on dark, Slate-200 on light
- Glass: `bg-white/95 backdrop-blur` for spotlight cards, `bg-white/10 backdrop-blur` for dark pills

### 3.2 Typography

- Display: **Plus Jakarta Sans ExtraBold**, uppercase, `line-height: 0.94`, tight tracking, `font-weight: 800`
- Alternative if Plus Jakarta Sans unavailable: **Syne ExtraBold**
- UI Copy: **Inter**, regular / medium, `line-height: 1.5`
- Eyebrow: 12px, letter-spacing 0.22em, uppercase, in active accent / coral
- Price: Plus Jakarta Sans ExtraBold, 40-48px on desktop
- Never use serif for headlines. Never use emoji as icons.

### 3.3 Shape & Motion

- Hero frame: `rounded-3xl`, `margin: 16px`
- Cards: `rounded-2xl` (spotlight), `rounded-xl` (category / gallery)
- Pills: `rounded-full`
- Buttons: `rounded-full`, `px-6 py-3`, with circular arrow icon `→` in dark circle
- Transitions: `0.6s cubic-bezier(0.22,1,0.36,1)` for bg/accent changes
- Carousel spring: `stiffness: 170, damping: 26, mass: 0.85`, 60 FPS target
- Drawer / Lightbox: Framer Motion slide/fade, `Escape` closes, backdrop blur + click-outside closes
- Hover: `translateY(-2px)` + shadow lift. Focus: visible ring in accent.

---

## 4. HERO + EXPLORE + TRUST BAR

### 4.1 Floating Pill Navigation (inside hero, top)

- Left: Minimalist `SB` circular monogram (obsidian circle, white SB) + `SEASHORE` bold uppercase + `BEACH HOME STAY • AGATTI` subtitle (10px, tracking wide)
- Center: Floating pill `bg-white/95 text-black rounded-full px-6 py-2.5` with links: `Stays`, `Beachfront`, `Dining`, `Amenities`, `Contact`
  - Stays → scroll to configurator
  - Beachfront → scroll to gallery, filter = Beachfront
  - Dining → scroll to Amenities, highlight Beachside Dining
  - Amenities → scroll to Amenities
  - Contact → scroll to footer / open drawer
- Right: Circular search icon button (toggles gallery search input) + Emerald pill `Book Your Stay` with circular arrow + High-contrast pill `TRIP PLANNER (n)` where `n = total quantity in trip`. Clicking opens drawer.
- Live location pill (below nav, top-right on desktop): `Agatti, Lakshadweep • 682553` with pulsing green dot.

### 4.2 Hero Content

- Eyebrow (coral, tracked uppercase): `ESCAPE TO THE COAST.`
- Display Headline (massive, stacked):
  ```
  DISCOVER
  YOUR PARADISE.
  ```
  Line 1 white, Line 2 coral `#FF5A5F`.
- Subcopy: `Private beachfront cottages. Ocean-breeze comfort. A serene coastal retreat.`
- Primary CTA: Coral circular arrow button + `Explore Stays` → scroll to configurator.
- Top-right micro-tagline: `COASTAL LIVING FOR A SERENE TOMORROW`
- Hero Background: Full-bleed coastal photo with dark left-to-right gradient overlay (`from-black/80 via-black/40 to-transparent`) so white text has high contrast. `fetchpriority="high"` on hero image.
- Bottom-Left KPI Metrics Strip (separated by subtle vertical dividers):
  - `16+` — `UNIQUE VIEWS`
  - `100%` — `BEACHFRONT ACCESS`
  - `98%` — `GUEST SATISFACTION`
- Bottom-Center: Circular down-arrow + `SCROLL TO EXPLORE` → scroll to Explore strip.
- Bottom-Right Floating White Glass Spotlight Card (`rounded-2xl bg-white text-black shadow-2xl p-4`):
  - Title: `Beachfront AC Villa`
  - Location pin: `Seashore Beach Resort`
  - Specs row with icons: `AC Rooms` • `Attached Bath` • `Private Beach`
  - Action: Circular arrow button → scroll to gallery.

### 4.3 Hero Ambient Layer

Fullscreen blurred ambient background layer + radial/linear dark vignette behind hero frame. Background color + accent glow transition smoothly per active slide (see §5 bg/accent values). Use the active stay image blurred + scaled as ambient layer, never a solid flat color alone.

### 4.4 Explore by Experience Type (4-Card Strip)

Heading: `EXPLORE BY EXPERIENCE TYPE` + coral underline. Clean light `#F5F5F7` background. 4 horizontal cards (`rounded-xl bg-white p-3 shadow-sm`) + right-arrow carousel button. Clicking ANY card filters gallery tab and smoothly scrolls to gallery:

1. **Beachfront & Outdoors** — `Private sands & palm views` — Thumb: private beach palms / sun loungers
2. **AC Deluxe Rooms** — `Modern coastal interiors` — Thumb: AC bedroom window view
3. **Beachside Dining** — `Open-air ocean dining` — Thumb: beachfront dining table
4. **In-Room Comforts** — `Modern baths & amenities` — Thumb: modern attached bathroom / coffee station

### 4.5 Agatti Travel & Permit Concierge Trust Bar (COMPACT)

Placement: Directly below Explore strip, above Stays configurator. White card `rounded-2xl`, compact horizontal bar, NOT a tall marketing section.

Label above: `AGATTI TRAVEL & PERMIT CONCIERGE` (11px, tracking wide, coral).

3 columns separated by vertical dividers, crisp icons, mobile stacks vertically:

1. **Lakshadweep Entry Permit Assistance** — `End-to-end e-Permit & PCC documentation guidance.` — Icon: Shield / FileCheck
2. **2-Minute Pickup from Agatti Airport (AGX)** — `Complimentary arrival & departure transfers on Airport Road.` — Icon: Plane / Car
3. **Direct WhatsApp & DM Confirmation** — `Instant date lock with @seashorebeach_resort and pay-on-arrival flexibility.` — Icon: MessageCircle / Check

---

## 5. INTERACTIVE 3D STAYS & ISLAND PACKAGES CONFIGURATOR

### 5.1 Layout

Split Stage: Grid `42% Left Configurator / 58% Right 3D Slider` on desktop, stacked on mobile. Inside a white `rounded-3xl` card on alabaster background, with per-item dynamic ambient glow (bg color from active item at 8% opacity as card shadow / border glow).

### 5.2 Left Configurator

- Eyebrow tag in dynamic accent: e.g. `01 • BEACHFRONT HOMESTAY`
- Oversized two-tone display headline: Top line white/dark + bottom line in dynamic accent. Use `headline` field from §5.4 (e.g. `LAGOON` / `SUITE.`)
- Concise 2-line experiential description (from §5.4)
- **Interactive Selectors:**
  1. *Atmosphere / Experience Swatches:* 6 circular color-coded swatches synced to 6 items. Active swatch has ring in its accent + scale 1.15. Clicking jumps to that item.
  2. *Occupancy / Meal Plan Pills:* 
     - `2 Adults (1.0x)` — `roomMultiplier = 1.0`
     - `Family of 4 (1.65x)` — `roomMultiplier = 1.65`
     - `Full Board All-Inclusive (1.3x)` — `roomMultiplier = 1.3`
     - Clicking recalculates displayed INR price in real time. Selected pill = dark bg, white text.
- **Price & CTA Row:** Large formatted INR price (`₹4,500`, etc.) + unit label (`Per Night • Beach Side`) beside high-converting pill button `ADD TO TRIP →` with circular dark arrow icon. Clicking adds 1 quantity of active item to the trip + opens small "Added to Trip Planner" toast + bumps header counter.
- **Bottom-Left Key Metrics Strip:** 3 stats separated by vertical dividers:
  - `2 Min` — `FROM AGATTI AIRPORT`
  - `4.9 ★` — `GUEST RATING`
  - `24/7` — `ISLAND CONCIERGE`

### 5.3 Right Infinite 3D Horizontal Spring Carousel

- 6 interactive cards, dominant central active card + partially visible flanking side cards in 3D perspective (`perspective: 1400px`)
- Physics: Framer Motion spring `stiffness: 170, damping: 26, mass: 0.85`, 60 FPS
- Controls: Pointer drag & touch swipe inertia, click-to-focus on side cards, internal counter-parallax on card imagery (image shifts ±12px opposite drag), full keyboard `ArrowLeft`, `ArrowRight`, `Escape` (Escape closes drawer/lightbox, not carousel)
- Floating Property Spotlight Card (Bottom of Center Card): `bg-white/95 text-slate-950 rounded-2xl` displaying package title, `Agatti Island, Lakshadweep` pin, base INR tariff, and 3 icon specs (per item, see §5.4)
- Bottom Dock (`120px` height, inside configurator card): Left/Center 6 interactive glassmorphic thumbnail cards (`Explore by Stay & Package`) with miniature photo, title, base price, active highlighted with accent border. Right: Slide counter `01 / 06` + circular `←` and `→` navigation arrow buttons.

### 5.4 The 6 Curated Seed Items — EXACT DATA (DO NOT CHANGE PRICES / NAMES)

| # | Title | Code / Headline | Price | Unit | billingType | Theme Bg / Accent | Specs (Spotlight) |
|---|-------|-----------------|-------|------|-------------|-------------------|-------------------|
| 1 | Lagoon Beachfront Room | LAGOON / SUITE. | ₹4,500 | Per Night • Beach Side | nightly | `#06141d` / `#2dd4bf` Deep Ocean Teal | 15m to Shore • 2–3 Guests • Sea View Veranda |
| 2 | Premium Coastal Room | CORAL / SANCTUARY. | ₹3,500 | Per Night • Incl. Breakfast | nightly | `#071626` / `#38bdf8` Lagoon Sky | 2 Min Airport • 2 Guests • AC + Breakfast |
| 3 | 3D / 2N Island Package | ATOLL / EXPEDITION. | ₹12,500 | 3 Days / 2 Nights • Per Person | package | `#061b18` / `#34d399` Emerald Reef | Airport Transfer • Kayaking • Lagoon Tour |
| 4 | Beach Night Program | TIDE / AFTER DARK. | ₹2,800 | Evening Pass • Couple | package | `#1b100a` / `#fb923c` Sunset Ember | Candlelit Dining • BBQ Catch • Live Music |
| 5 | Bangaram & Thinnakara Trip | BANGARAM / HORIZON. | ₹3,900 | Full-Day Boat & Snorkel | package | `#17150b` / `#facc15` Sunlit Sandbank | Private Boat • Snorkeling • Turtle Spotting |
| 6 | Oceanfront Family Villa | CRIMSON / SUNSET. | ₹6,400 | Per Night • Private Deck | nightly | `#1d0b10` / `#fb7185` Crimson Horizon | Private Deck • 4–6 Guests • Sunset View |

Descriptions (use verbatim):
1. "Direct beachfront access steps from Agatti's turquoise waters, coastal veranda, AC comfort, and island hospitality."
2. "Low-cost premium AC rooms steps from the shore with housekeeping, luggage storage, and 2-minute Agatti Airport proximity."
3. "Complete Lakshadweep holiday bundle: airport transfers, beachfront stay, authentic island seafood meals, kayaking, and lagoon tours."
4. "Signature Seashore shoreline night program featuring candlelit beach dining, fresh catch barbecue, and cultural island music."
5. "Private boat excursion across emerald reefs to Thinnakara and Bangaram sandbanks with guided snorkeling and turtle spotting."
6. "Panoramic ocean-facing sanctuary crafted for families and honeymooners with private sun deck and bespoke island concierge care."

Images for configurator (6, in order above):
- 1: Lagoon beachfront room / veranda, turquoise lagoon
- 2: Premium coastal AC room interior, sea-view window
- 3: Agatti atoll aerial, kayaking in lagoon
- 4: Candlelit beach dining, barbecue, sunset
- 5: Bangaram sandbank, boat, snorkel, turtle
- 6: Oceanfront villa private deck, crimson sunset

---

## 6. NON-REPEATING PROPERTY GALLERY — STRICT RULE

### 6.1 ZERO DUPLICATE RULE

**Render ONLY genuinely unique, non-repeating images across the gallery. Never reuse or duplicate the same image file across multiple gallery cards. Each card must represent a distinct angle of the property.**

- Gallery = **16 unique cards maximum** (matching the 16 unique supplied images). Do NOT invent extra cards to reach 28. If you have fewer unique files, show fewer cards — never duplicate to fill a grid.
- Each image file appears **exactly once** inside the gallery.
- Do NOT reuse a gallery image as a second gallery card with a different caption. One file = one card.
- Hero / Carousel / Dock reuse is allowed for navigation, but gallery itself must be internally unique.

### 6.2 Gallery Data — 16 Unique Images (use these alt texts verbatim for SEO)

1. Seashore Beach Resort exterior outdoor seating, Agatti Island — Filter: Beachfront
2. Seashore Beach Homestay AC bedroom window view, Agatti — Filter: AC Bedrooms
3. Agatti Island lagoon aerial view, Lakshadweep — Filter: Beachfront
4. Beach night program candlelit dining, Seashore Beach Resort — Filter: Beachfront
5. Bangaram sandbank snorkel trip, Lakshadweep — Filter: Beachfront
6. Oceanfront family villa private deck sunset, Agatti — Filter: Beachfront
7. Seashore Beach Resort ocean view sun loungers deck — Filter: Beachfront
8. Seashore Beach Resort private beach palm trees — Filter: Beachfront
9. Seashore Beach Resort beachfront dining table — Filter: Beachfront
10. Seashore Beach Resort ocean view sun loungers lagoon — Filter: Beachfront
11. Seashore Beach Resort cottage exterior side view — Filter: Beachfront
12. Seashore Beach Homestay deluxe double bedroom — Filter: AC Bedrooms
13. Seashore Beach Homestay family room interior — Filter: AC Bedrooms
14. Seashore Beach Homestay modern attached bathroom — Filter: Bathrooms
15. Seashore Beach Homestay mini fridge coffee station — Filter: Amenities
16. Seashore Beach Homestay hallway corridor entrance — Filter: Amenities

Filter mapping for pills: All (16), Beachfront (10: #1,3,4,5,6,7,8,9,10,11), AC Bedrooms (3: #2,12,13), Amenities (2: #15,16), Bathrooms (1: #14).

### 6.3 Gallery Interactions

- Filter pills (Headless/Tab): `All`, `Beachfront`, `AC Bedrooms`, `Amenities`, `Bathrooms`. Smooth filter transition, count shown per pill e.g. `Beachfront (10)`.
- Search: Text input filters by title + alt text live.
- Layout: Masonry / Bento grid, `loading="lazy"` on all gallery images, `alt` = SEO text above.
- Click any photo → Full-screen Lightbox (Headless/Dialog) with: large image, caption + alt, `←` `→` next/prev (wraps within filtered set), close `×`, keyboard `ArrowLeft` / `ArrowRight` / `Escape`, counter `03 / 16`.
- Clicking Explore card → sets filter + smooth scroll to `#gallery`.

---

## 7. AMENITIES, MAP & FOOTER

### 7.1 Amenities — 3 Highlight Cards

On white cards, with icons:
1. **Beachside Dining** — "Open-air ocean dining with fresh catch, island seafood, and sunset tables."
2. **Modern Baths & Amenities** — "Attached baths, mini-fridge, tea kettle, TV, wardrobe, vanity & daily housekeeping."
3. **Island Concierge** — "Permit help, airport pickup, boat trips, kayaking & 24/7 island support."

### 7.2 Interactive Agatti Map (LeafletMap)

- Interactive map centered on Agatti Island.
- Pin: **Seashore Beach Home Stay — Airport Road, Agatti Island, Lakshadweep 682553**
- Secondary pin: **Agatti Airport (AGX)** — label: "2-minute pickup • Walking distance to beach"
- Map must be interactive (pan / zoom), not a static image. Fallback: If map library fails, show a clean card with address + "Open in Google Maps" link.
- Include `Get in Touch` button → opens Trip Planner drawer.

### 7.3 Architectural Footer

- Brand: `SEASHORE` + `BEACH HOME STAY • AGATTI`
- Address: `Airport Road, Agatti Island, Lakshadweep 682553, India`
- Handle: `@seashorebeach_resort`
- Tagline: `Steps from the sea, miles from stress.`
- Links: Google Maps (address), Instagram profile for handle, Get in Touch (opens drawer)
- Small print: `© 2026 Seashore Beach Home Stay • Agatti Island • Pay on arrival • Permit assistance available`

---

## 8. SLIDE-OUT TRIP PLANNER & SMART PRICING ENGINE

### 8.1 Drawer (Headless/Slideover)

Slide-over from right, Framer Motion, backdrop blur, `Escape` / backdrop click closes. Header shows `TRIP PLANNER (n)` + total. Persist trip selections in `localStorage` via Zustand.

Fields (Form/* components):
- Guest Name* (required)
- Phone / WhatsApp* (required, 10-digit + optional +91)
- Check-in Date* (Litepicker / native date, min = today)
- Check-out Date* (Litepicker / native date, must be > Check-in)
- Total Guests counter: `1–12`, with `−` / `+` buttons
- Room Preference selector: Dropdown of 6 items (adds that item if not in bag)

Bag line items: Thumbnail, title, unit price, quantity `−` / `+`, remove `×`, breakdown badge, line total.

Empty state: "Your Trip Planner is empty" + "Explore stays" button closing drawer + scrolling to configurator.

### 8.2 Smart Pricing — IMPLEMENT EXACTLY

```ts
const totalNights = Math.max(1, differenceInDays(checkOut, checkIn));
// Display: "X night(s) • Check-in DD MMM YYYY → Check-out DD MMM YYYY • Y guest(s)"
// roomMultiplier from Occupancy pills: 1.0 | 1.65 | 1.3

// billingType === 'nightly'
lineTotal = basePrice * roomMultiplier * totalNights * quantity
// Breakdown badge: "₹4,500 × 3 nights × 1.0x"

// billingType === 'package'
lineTotal = basePrice * roomMultiplier * guestCount * quantity
// Independent of nights. Breakdown badge: "₹12,500 × 2 guests × 1.0x"

grandTotal = sum(lineTotal)
```

Rules:
- Default dates if empty: Check-in = today, Check-out = tomorrow → 1 night
- If Check-out ≤ Check-in → inline error "Check-out must be after Check-in" + block Confirm
- Changing dates / guests / multiplier / quantity instantly recalculates + shows "Nights updated: X" hint
- Format all money with Indian locale: `₹4,500`, `₹12,500`, `₹1,23,450` via `toLocaleString('en-IN')`
- Show itemized breakdown for EVERY line, plus Subtotal, Grand Total INR

### 8.3 Confirm & Reserve + Copy Fallback

Validation: Require Guest Name + Phone. If missing → inline errors + block submit.

On Confirm & Reserve:
1. Save inquiry to Supabase `booking_inquiries` (see §1.2). On failure → localStorage fallback, do NOT block.
2. Open WhatsApp share with clean pre-formatted message (line breaks preserved). Message MUST be exactly this structure:

```
Hello Seashore Beach Home Stay — New Booking Inquiry
Guest: [Name]
Phone: [Phone]
Check-in: [DD MMM YYYY]
Check-out: [DD MMM YYYY]
Total Nights: [N]
Guests: [G]
Package list:
• [Item name] — [breakdown] = ₹[lineTotal]
• [Item name] — [breakdown] = ₹[lineTotal]
Total: ₹[grandTotal]
Agatti Island, Lakshadweep 682553 — Steps from the sea, miles from stress
```

WhatsApp URL: `https://wa.me/919400000000?text=` + `encodeURIComponent(message)` — open in new tab.

3. Show success state: "Inquiry saved • Opening WhatsApp…" + Clear Trip button.

Secondary button: **"Copy Booking Summary"** — Copies the EXACT same message text to clipboard. On copy → Notification toast + button state `"Copied!"` for 2 seconds. Fallback text under buttons: `"Paste it into Instagram DM @seashorebeach_resort or WhatsApp if WhatsApp does not open."`

---

## 9. TECHNICAL SEO & ACCESSIBILITY

- Semantic tags: `header`, `main`, `section`, `article`, `footer`, `nav`
- JSON-LD `LodgingBusiness` in `<head>` / script:
  ```json
  {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "name": "Seashore Beach Home Stay",
    "slogan": "Steps from the sea, miles from stress.",
    "address": { "@type": "PostalAddress", "streetAddress": "Airport Road, Agatti Island", "addressLocality": "Agatti Island", "addressRegion": "Lakshadweep", "postalCode": "682553", "addressCountry": "IN" },
    "telephone": "+91-94000-00000",
    "priceRange": "₹2800 - ₹12500"
  }
  ```
- Hero image: `fetchpriority="high"`, all gallery below fold: `loading="lazy"`
- Alt texts from §6.2 for gallery, descriptive alt for configurator images
- Keyboard: Full carousel + lightbox + drawer keyboard support. Focus rings visible. `aria-label` on all icon buttons.
- Reduced motion: Respect `prefers-reduced-motion` — disable spring / parallax if set.

---

## 10. ACCEPTANCE CRITERIA (TEST BEFORE SHIPPING)

- [ ] Hero renders with DISCOVER YOUR PARADISE, floating nav, Book Your Stay, TRIP PLANNER counter
- [ ] Explore strip: clicking any of 4 cards filters gallery + scrolls
- [ ] Trust bar shows all 3 assurances, compact, no tall section
- [ ] Configurator: swatches switch item + bg/accent + price; occupancy pills recalculate price live
- [ ] Carousel: drag, swipe, click side card, arrows, keyboard, 01/06 counter, dock thumbnails
- [ ] Gallery: 16 unique images, zero duplicates, filters + search work, lightbox next/prev/keyboard works
- [ ] Map: Agatti pin + AGX pin render, pan/zoom works, fallback card if map fails
- [ ] Trip Planner: Add → drawer opens, dates change → nights + nightly totals update, guest count change → package totals update, multiplier change → all totals update
- [ ] Confirm: Missing name/phone blocks with errors. Valid → saves inquiry, opens WhatsApp with exact message format, Copy button copies same text + shows "Copied!"
- [ ] No console errors, no empty states, no placeholder images, mobile has zero horizontal overflow
- [ ] Lighthouse: No broken images, lazy loading on gallery, hero fetchpriority high

---

## 11. DO NOT DO

- Do NOT auto-advance slideshow / carousel
- Do NOT duplicate gallery images to reach 28
- Do NOT use emoji as icons (use Lucide)
- Do NOT use placeholder / grey-box images
- Do NOT hardcode dates — default Check-in = today, Check-out = tomorrow
- Do NOT charge / take payment in app — Pay on arrival / Confirm on WhatsApp only
- Do NOT share business secrets — only customer-facing offers
- Do NOT add extra marketing sections beyond §2

---

## 12. COPY DECK (USE VERBATIM)

- Eyebrow: `ESCAPE TO THE COAST.`
- Headline: `DISCOVER YOUR PARADISE.`
- Subcopy: `Private beachfront cottages. Ocean-breeze comfort. A serene coastal retreat.`
- Micro-tagline: `COASTAL LIVING FOR A SERENE TOMORROW`
- KPIs: `16+ UNIQUE VIEWS • 100% BEACHFRONT ACCESS • 98% GUEST SATISFACTION`
- Footer tagline: `Steps from the sea, miles from stress.`
- CTA: `Book Your Stay` / `Explore Stays` / `ADD TO TRIP →` / `CONFIRM & RESERVE VIA WHATSAPP / DM` / `Copy Booking Summary`

---

END OF PROMPT — Build it exactly as specified.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d30ed66c-a4f4-4d9c-a4a2-838da7ae82e5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
