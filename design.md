# BlendSense AI — Design System Reference

> Source of truth for visual language, component patterns, and implementation rules.
> Derived from three reference images: Apple Store 1997, Hans Portfolio Catalogue, April Recap Folder.

---

## 1. Design Philosophy

BlendSense AI lives at the intersection of three aesthetics:

| Reference | Takeaway |
|---|---|
| Apple Store 1997 | Systematic catalog grid, browser OS chrome, serif slab headlines, pipe-nav bottom bar |
| Hans Portfolio | Editorial chaos, scattered sticker pills, barcode/catalog strips, crosshair decorators, mixed bitmap + script type |
| April Recap Folder | OS folder chrome with manila tabs, serif inside felt-texture body, pixel cursor, photographic bleed |

The resulting language: **"archived beauty catalog that lives in a browser window."** Dark base, hard retro chrome, mixed font personalities, physical-feeling card skins, systematic catalog numbering.

---

## 2. Typography

### Type Scale

```
Display   — Georgia, "Times New Roman", serif — font-weight: 900 — hero headlines only
           Example: "BlendSense AI" as massive serif slab (ref: "The Apple Store" text)

Heading   — Geist (sans) — font-weight: 800 — section titles, card headings

Label     — "Courier New", Courier, monospace — ALL CAPS — addresses, IDs, dates, catalog numbers
           Example: "ANALYSIS_001" / "http://blendsense.ai/analyze"

Body      — Geist (sans) — font-weight: 400 — paragraphs, descriptions

Sticker   — Geist (sans) — font-weight: 700 — uppercase — pill badge text

Tag       — Geist Mono — size 9–11px — copyright lines, barcodes, item IDs
```

### Rules
- Serif is reserved exclusively for top-level hero display moments — never body text
- Mono is used for anything "system-generated": URLs, IDs, timestamps, catalog numbers
- Mix serif display + mono label + sans body within the same section intentionally — the contrast is the point
- Headlines may use `font-style: italic` for key words (carries over from current system)
- Avoid title case on headers — lowercase or ALL CAPS only, never mixed

---

## 3. Color System

No changes to core palette — dark base stays. These are additive accent tokens:

```css
--color-retro-blue:   #0050FF;  /* Folder chrome, address bar, active tabs */
--color-retro-yellow: #FFE500;  /* Sticker highlights, price tags, sale marks */
--color-retro-red:    #FF2D00;  /* Sticker danger, sale tags, attention badges */
--color-retro-green:  #00CC44;  /* Success stickers, checkmarks */
--color-catalog-bg:   #F5F0E8;  /* Warm paper tint — used inside "light" window panels */
--color-chrome:       #D4D0C8;  /* OS window chrome gray — title bars, address bar bg */
```

Usage rules:
- Retro colors appear on sticker badges and catalog UI chrome only — never on large background areas
- `--color-catalog-bg` is for inverted "paper" panels that contrast with the dark page — optional for hero demo card
- Chrome gray is used inside title bars and address bar backgrounds (not page backgrounds)

---

## 4. Core UI Components

### 4.1 Browser Address Bar

**Reference:** Apple Store 1997 — the IE address bar strip at the top of the window.

```
┌─────────────────────────────────────────────────┐
│  Address │ http://blendsense.ai/analyze          │
└─────────────────────────────────────────────────┘
```

- Gray chrome background (`--color-chrome` / `rgba(255,255,255,0.06)`)
- "Address" label in mono bold
- URL text in mono, color `--color-retro-blue` or white
- Full-width horizontal strip, small height (28–32px)
- Used as: section headers, card top-chrome, nav enhancement

CSS class: `.address-bar`

### 4.2 OS Folder Card

**Reference:** April Recap — blue felt-texture folder with rounded manila tabs.

```
┌─[SCORES]──[FEEDBACK]──[HEATMAP]─────────────────┐
│                                                  │
│   card body content                              │
│                                                  │
└──────────────────────────────────────────────────┘
```

- Tabs sit above the card body, rounded tops only (bottom flush with card edge)
- Active tab: slightly lighter, tab color matches card body
- Inactive tab: same color but with slight opacity
- Card body: `bg-card border border-border`
- Tab text: mono uppercase, 10–11px
- **Used for:** Results page (Scores / Feedback / Heatmap), Dashboard (analyses), Settings navigation, Upload drag zone

CSS class: `.folder-card`, `.folder-tab`, `.folder-tab-active`

### 4.3 Catalog Icon Grid

**Reference:** Apple Store 1997 — product icon grid with icon image + label beneath.

```
[  icon  ]  [  icon  ]  [  icon  ]  [  icon  ]
  Label       Label       Label       Label
```

- Small square cells (72–96px), slight border radius
- Icon/emoji centered in the cell
- Label in 11px mono ALL CAPS underneath, centered
- Hover: subtle lift + border highlight
- **Used for:** Features section (replacing retro-window cards), Pricing plan features list

CSS class: `.catalog-grid`, `.catalog-item`

### 4.4 Catalog Bottom Strip

**Reference:** Hans Portfolio — the bottom strip with wordmark, legal, barcode, item ID.

```
BLENDSENSE ® CATALOGUE ©2026  |  WWW.BLENDSENSE.AI  |  [barcode element]  |  ID: BS-141004
```

- Full-width horizontal strip, ~40px height
- Very small mono text (9–10px)
- Pipe `|` separators between zones
- Barcode: CSS-generated using thin vertical bars (purely decorative)
- Item ID: random-looking catalog number derived from page/section
- **Used for:** Footer, individual Results cards, Pricing plans, any section footer

CSS class: `.catalog-strip`, `.catalog-barcode`

### 4.5 Crosshair Decorators

**Reference:** Hans Portfolio — scattered `⊕`, `×`, `+` marks throughout the layout.

- Pure decorative SVG or unicode: `⊕` (crosshair), `×` (x-mark), `+` (plus)
- Placed at low opacity (0.15–0.25) in corners and between sections
- Various sizes (8px–16px)
- Color: `rgba(255,255,255,0.2)`
- Never interactive, always `pointer-events: none`

CSS class: `.crosshair-scatter` (container), `.crosshair-mark`

### 4.6 Bottom Navigation Bar

**Reference:** Apple Store 1997 — the thick horizontal bottom rule with pipe-separated links.

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Analyze  |  Pricing  |  Dashboard  |  Privacy  |  BlendSense AI  ▸
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

- Top and bottom horizontal rules (1px white/rgba border)
- Link items in small mono, `|` pipe separators (rendered as literal character with margin)
- Brand name right-aligned with small ▸ arrow
- **Used for:** Footer (replaces current column-grid footer), optional in-page section dividers

CSS class: `.pipe-nav`

### 4.7 Serif Hero Display

**Reference:** Apple Store 1997 — "The Apple Store" in massive serif at the bottom of the page.

- Font: `Georgia, "Times New Roman", serif`
- Weight: 900 (bold as available from system font)
- Size: 64px–100px at desktop, scale down on mobile
- Color: white or `gradient-text`
- Mixed with regular sans body text in the same section
- Can have `font-style: italic` on key words
- **Used for:** Main hero headline (swap from current all-sans)

CSS class: `.serif-display`

### 4.8 Enhanced Sticker Badges

Build on existing `.sticker` system with new variants:

- `.sticker-price` — red diamond-shape tag like the "SALE" in ref 1 (rotated 45deg corner badge)
- `.sticker-catalog` — gray monochrome, mono font, used for catalog/ID labels
- All stickers may be given explicit `transform: rotate(Xdeg)` inline for the scattered effect

---

## 5. Page-by-Page Implementation Map

### Landing (`/`)

**Hero section:**
- Address bar chrome above the demo card: `Address | http://blendsense.ai/` 
- Main headline: swap from Geist Black to serif display (Georgia 900)
- Background: add scattered crosshair marks (`⊕ × +`) at very low opacity
- Below the CTA: Apple Store catalog icon grid showing 4 key features (icon + mono label)

**Features section:**
- Replace retro-window cards with `.catalog-grid` layout
- Each feature = `.catalog-item` (icon in box + mono label + short description)

**Social proof ticker:**
- Strengthen tick strip: add `☺` smiley marks between items (Hans Portfolio style)

**Footer:**
- Replace current column-grid footer with two-zone layout:
  - Top: `.pipe-nav` bottom navigation bar
  - Bottom: `.catalog-strip` with barcode, copyright, item ID

### Upload (`/upload`)

- Wrap drag zone in `.folder-card` with three tabs: "YOUR PHOTO" | "CAMERA" | "TIPS"
- Keep all existing logic; only change the visual wrapper
- Address bar at top of card: `Address | http://blendsense.ai/upload`

### Results (`/results/[id]`)

- Primary card: `.folder-card` with tabs "SCORES" | "FEEDBACK" | "HEATMAP"
- Header: serif display for style name (`Glam Evening` in Georgia serif)
- Footer of the card: `.catalog-strip` with analysis ID + timestamp + decorative barcode

### Dashboard (`/dashboard`)

- History list: each item in `.catalog-item` style (numbered index left edge, catalog number right)
- Section header: `.address-bar` showing `http://blendsense.ai/dashboard`
- Add `.crosshair-scatter` to the background

### Pricing (`/pricing`)

- Plans as `.catalog-item` cells in a grid (icon + plan name label below)
- Popular plan: `.sticker-price` red SALE tag on card corner
- Feature list: mono ALL CAPS labels

### Settings (`/settings`)

- Tab navigation: `.folder-card` tabs (Profile | Notifications | Privacy | Billing)
- Section labels: mono ALL CAPS

### Privacy & Terms (`/privacy`, `/terms`)

- Page top: `.address-bar` strip with URL
- Section wrappers: keep `.retro-window` but upgrade to `.folder-card` style

---

## 6. Animation & Motion Rules

No changes to existing Framer Motion patterns. Additions:

- Crosshair decorators: static, no animation (to avoid distraction)
- Address bar: static, no animation
- Folder tabs: instant swap (no transition — OS-like behavior)
- Catalog grid items: stagger on scroll (existing pattern)
- Sticker prices: subtle rotate on mount (spring, 1 frame)

---

## 7. File Change Map

| File | Change Type | Summary |
|---|---|---|
| `app/globals.css` | Extend | Add serif utility, address-bar, folder-card, catalog-grid, catalog-strip, pipe-nav, crosshair CSS |
| `app/layout.tsx` | Minor | Load Georgia (system font — no import needed) via CSS variable |
| `components/nav.tsx` | Enhance | Add address bar strip below the main nav bar |
| `components/footer.tsx` | Rewrite | Replace column grid with pipe-nav + catalog-strip |
| `components/landing/hero.tsx` | Enhance | Serif display headline, address bar on demo card, catalog grid, crosshairs |
| `components/landing/features.tsx` | Rewrite | Catalog icon grid layout |
| `components/landing/social-proof.tsx` | Enhance | Add ☺ to ticker |
| `components/landing/pricing-preview.tsx` | Enhance | Catalog grid plans, price tag sticker |
| `app/upload/page.tsx` | Enhance | Folder-card wrapper with tabs |
| `app/results/[id]/page.tsx` | Enhance | Folder-card with tabs, serif style name, catalog strip |
| `app/dashboard/page.tsx` | Enhance | Catalog-numbered items, address bar, crosshair bg |
| `app/pricing/page.tsx` | Enhance | Catalog grid plans, serif headline, price-tag sticker |
| `app/settings/page.tsx` | Enhance | Folder-card tab navigation |
| `app/privacy/page.tsx` | Enhance | Address bar header |
| `app/terms/page.tsx` | Enhance | Address bar header |

---

## 8. CSS Implementation Snippets

### Serif display
```css
.serif-display {
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 900;
  font-style: normal;
  line-height: 0.92;
  letter-spacing: -0.02em;
}
```

### Address bar
```css
.address-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: rgba(255,255,255,0.05);
  border-bottom: 1px solid rgba(255,255,255,0.08);
  font-family: "Courier New", Courier, monospace;
  font-size: 11px;
}
.address-bar-label {
  font-weight: 700;
  color: rgba(255,255,255,0.4);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  white-space: nowrap;
  padding-right: 8px;
  border-right: 1px solid rgba(255,255,255,0.1);
}
.address-bar-url {
  color: #6090FF;   /* retro browser blue tint */
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

### Folder card
```css
.folder-card { position: relative; }
.folder-tabs {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  padding: 0 8px;
  position: relative;
  z-index: 1;
}
.folder-tab {
  padding: 5px 14px 6px;
  font-family: "Courier New", Courier, monospace;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  border: 1px solid rgba(255,255,255,0.1);
  border-bottom: none;
  border-radius: 6px 6px 0 0;
  background: rgba(255,255,255,0.03);
  color: rgba(255,255,255,0.4);
  cursor: pointer;
  transition: color 0.15s, background 0.15s;
}
.folder-tab-active {
  background: var(--color-card);
  color: #ffffff;
  border-color: rgba(255,255,255,0.12);
}
.folder-body {
  background: var(--color-card);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 0 8px 8px 8px;
  overflow: hidden;
}
```

### Catalog grid
```css
.catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(88px, 1fr));
  gap: 12px;
}
.catalog-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 14px 8px 10px;
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 10px;
  background: rgba(255,255,255,0.03);
  text-align: center;
  transition: border-color 0.15s, background 0.15s;
}
.catalog-item:hover {
  border-color: rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.05);
}
.catalog-item-icon {
  font-size: 28px;
  line-height: 1;
}
.catalog-item-label {
  font-family: "Courier New", Courier, monospace;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255,255,255,0.5);
  line-height: 1.3;
}
```

### Catalog strip
```css
.catalog-strip {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 8px 14px;
  border-top: 1px solid rgba(255,255,255,0.07);
  background: rgba(255,255,255,0.02);
  font-family: "Courier New", Courier, monospace;
  font-size: 9px;
  color: rgba(255,255,255,0.3);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  overflow: hidden;
}
.catalog-strip-sep {
  margin: 0 10px;
  opacity: 0.3;
}
/* Decorative barcode: a row of thin vertical bars */
.catalog-barcode {
  display: inline-flex;
  align-items: flex-end;
  gap: 1px;
  height: 14px;
  margin-left: auto;
}
.catalog-barcode span {
  display: inline-block;
  width: 1px;
  background: rgba(255,255,255,0.35);
}
```

### Pipe nav
```css
.pipe-nav {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 10px 0;
  border-top: 1px solid rgba(255,255,255,0.15);
  border-bottom: 1px solid rgba(255,255,255,0.15);
  font-family: "Courier New", Courier, monospace;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.pipe-nav a {
  padding: 0 14px;
  color: rgba(255,255,255,0.55);
  text-decoration: none;
  transition: color 0.15s;
  white-space: nowrap;
}
.pipe-nav a:hover { color: #ffffff; }
.pipe-nav-sep {
  color: rgba(255,255,255,0.2);
  flex-shrink: 0;
}
```

### Crosshair decorator
```css
.crosshair-scatter {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.crosshair-mark {
  position: absolute;
  font-size: 12px;
  color: rgba(255,255,255,0.12);
  user-select: none;
  line-height: 1;
}
```

---

## 9. Accessibility & Production Notes

- Folder tabs must have `role="tab"`, `aria-selected`, `aria-controls` for screen readers
- Address bar is decorative chrome — use `aria-hidden="true"` on the label portion
- Catalog barcode is purely decorative — `aria-hidden="true"`
- Crosshair decorators: `aria-hidden="true"`, `pointer-events: none`
- Pipe nav in footer: ensure all links have accessible labels
- Serif display at large sizes must meet 4.5:1 contrast on dark background (white on #0A0A0A passes at all sizes)
- Folder tabs: keyboard navigation with arrow keys (left/right) + Enter/Space to activate
