---
name: brand-guidelines
description: Applies n8nmake.tech's visual identity — the teal-primary / navy-ink / slate-neutral system, Inter typography, gradients, shadows, and logo/OG assets — to any artifact (the marketing site, React components, OG/social images, docs, decks, emails). Use whenever brand colors, fonts, visual formatting, or design standards apply to n8nmake.tech work, and to resolve the legacy color conflicts the repo shipped.
---

# n8nmake.tech Brand Styling

## Applied to n8nmake.tech

**Read `.claude/product-marketing.md` first** (especially §5 Brand identity and §6 Contact).
That file is the shared source of truth; this skill is the operational, codebase-specific
expansion of its §5. If §5 changes, update this file to match.

n8nmake.tech is a no-code/low-code **AI automation agency** built on **n8n + Make.com**.
The visual identity should read clean, modern, trustworthy, and technical-but-approachable —
matching the "professional but friendly, outcome-focused, no hype" voice in §4.

> **Why this skill exists:** the repo shipped *conflicting* brand colors. `tailwind.config.js`
> declared `primary = #0C4A6E` (navy) and `secondary = #6366F1` (indigo), while the live
> identity users actually see — `index.html` `theme-color`, `manifest.json` `theme_color`,
> `logo.svg`, the navbar, and the buttons — is **teal `#0d9488`**. Components also hardcode
> `teal-500` and `amber-400`. This document resolves all of that into one system.

---

## 1. Color system (RESOLVED)

### Primary — Teal
Teal is THE brand color. It is the live `theme-color`, the `manifest.json` `theme_color`, and
the `logo.svg` / `og-image.svg` gradient. All "primary" usage standardizes on teal.

| Token | Hex | Use |
|---|---|---|
| `teal` / `primary.DEFAULT` | `#0d9488` | Core brand. Buttons, links, active nav, focus rings, key accents. (Confirmed in logo.svg, theme-color, manifest.) |
| `teal-400` (light) | `#2dd4bf` | Gradient highlights, hover sheens, light accents on dark. (In og-image.svg.) |
| `teal-500` (mid) | `#14b8a6` | Gradient mid-stop, secondary teal surfaces. |
| `teal-deep` (`0f766e`) | `#0f766e` | Deep teal — gradient end-stop, pressed/hover button state, dark teal panels. (In logo.svg.) |
| `teal-tint` (lighter) | `#F0FDFA` | Very light teal wash for section backgrounds / callout cards. (`F0F9FF`-ish; og-image uses `#F0FDFA`/`#CCFBF1`.) |

### Supporting ink — Navy
Navy `#0C4A6E` is **demoted** from its old `primary.DEFAULT` role to a **deep-ink accent only**.

| Token | Hex | Use |
|---|---|---|
| `ink` / `ink.DEFAULT` | `#0C4A6E` | Dark headings on light, deep navy backgrounds/footers, high-contrast text where slate-900 feels too neutral. |
| `ink.dark` | `#075985` | Darker navy variant for hover on navy surfaces. |

Navy is an **ink/structure** color, never the call-to-action color. CTAs are teal.

### Neutrals — Slate scale
Use the slate scale already in `tailwind.config.js` (exposed as `neutral`). This is the
workhorse for text, borders, and backgrounds.

`50 #F8FAFC` · `100 #F1F5F9` · `200 #E2E8F0` · `300 #CBD5E1` · `500 #64748B` ·
`600 #475569` · `700 #334155` · `800 #1E293B` · `900 #0F172A`

- Body text: `neutral-600`. Headings: `neutral-900` (or `ink` navy for brand-forward headings).
- Page background: `neutral-50`. Card background: white. Borders/dividers: `neutral-200`.

### Semantic (already defined — keep)
- Success `#10B981` · Danger `#EF4444` · Warning `#F59E0B`.
- Use only for status/feedback (form validation, alerts), never as brand accents.

### RESOLVING the secondary-color conflict
Three different "secondary" signals shipped at once and they fight:
- `tailwind.config.js` → `secondary = #6366F1` (indigo)
- `components/Button.tsx` → `secondary` button uses `amber-400` gradient
- `index.css` `.text-gradient` / `.bg-gradient` → end on `secondary`

**Resolution: drop the conflicting secondary entirely.** Standardize on **teal + neutrals,
with navy ink**. Indigo and amber are both off-brand for the teal identity and contradict
each other. Concretely:
1. Remove `secondary` (indigo) from the config and stop using `.btn-secondary` / the amber
   button variant. A single primary teal button + an outline teal button covers all needs.
2. Re-point `.text-gradient` / `.bg-gradient` to a **teal-only** ramp (see §5).
3. **Only if** a single deliberate accent is later required (e.g. one warm highlight for a
   promo), pick ONE warm color, document it here as `accent`, and use it sparingly — never
   reintroduce two competing accents.

---

## 2. Typography

- **Current body & UI face: Inter** — loaded in `index.html` and set as `fontFamily.sans`
  in `tailwind.config.js`. Treat Inter as the current default for headings and body.
- Body uses OpenType features `cv02 cv03 cv04 cv11` (set in `index.css`) — keep them; they
  refine Inter's letterforms.

**Usage rules**
- **Headings:** Inter, bold, `tracking-tight`. Use the existing `.heading-1/2/3` utilities
  in `index.css`. Color: `neutral-900` default, or `ink` (navy) for brand-forward hero/section
  titles. May contain a `.text-gradient` teal span for one emphasized phrase — not the whole heading.
- **Body:** Inter, `neutral-600`, `leading-relaxed`. Long-form uses `.prose-custom`.
- **UI labels / buttons:** Inter `font-semibold`.

> **Display-face note:** `frontend-design` may introduce a distinctive **display face** for
> headings/hero (to make the brand less generic than default Inter). **If it does, this section
> MUST be updated** with the chosen face, its loading method, and which weights/sizes use it,
> so every other skill follows the same typography. Until then, Inter is canonical.

---

## 3. Single source of truth (anti-drift)

The brand drifts because colors live in three places: the config, hardcoded component classes,
and CSS utilities. Fix it so **`tailwind.config.js` is the only place a brand hex appears.**

**Required changes**
1. Set `primary` = **teal**, add `ink` = **navy**, drop `secondary` (indigo).
2. Stop hardcoding `teal-500` / `teal-400` / `amber-400` in components. Replace with the
   tokens below. Specifically refactor:
   - `components/Navbar.tsx:87` — `from-primary via-teal-500 to-primary` → use `.text-gradient`.
   - `components/Button.tsx:42,44` — `to-teal-500` / `via-teal-400` → `primary-mid` / `primary-light` tokens.
   - `components/Button.tsx:54,56` — remove the amber `secondary` variant.
3. Re-point `.text-gradient` / `.bg-gradient` in `index.css` to the teal ramp.

**Corrected `theme.extend.colors` snippet**

```js
// tailwind.config.js
colors: {
  // PRIMARY — teal (the live brand identity)
  primary: {
    light:   '#2dd4bf', // teal-400 — gradient highlight / accents on dark
    mid:     '#14b8a6', // teal-500 — gradient mid-stop
    DEFAULT: '#0d9488', // brand core — buttons, links, active nav, focus
    dark:    '#0f766e', // teal-deep — pressed/hover, gradient end
    tint:    '#F0FDFA', // light teal wash for backgrounds/callouts
  },
  // SUPPORTING INK — navy (dark headings / deep backgrounds ONLY, never a CTA)
  ink: {
    DEFAULT: '#0C4A6E',
    dark:    '#075985',
  },
  // NEUTRALS — slate scale (text, borders, surfaces)
  neutral: {
    50:'#F8FAFC',100:'#F1F5F9',200:'#E2E8F0',300:'#CBD5E1',
    500:'#64748B',600:'#475569',700:'#334155',800:'#1E293B',900:'#0F172A',
  },
  // SEMANTIC — status feedback only
  success: '#10B981',
  danger:  '#EF4444',
  warning: '#F59E0B',
  // NOTE: `secondary` (indigo #6366F1) intentionally REMOVED — resolves the brand conflict.
}
```

After this, a component should never contain a raw hex or a `teal-*`/`amber-*` Tailwind class —
only `primary*`, `ink*`, `neutral*`, and semantic tokens.

---

## 4. Usage rules — where each color goes

- **Teal (`primary`)** → primary CTAs ("Get Your Free Consultation"), links, active nav item,
  focus rings, icons/illustration accents, the brand gradient. This is the color that drives action.
- **Navy (`ink`)** → dark text headings when you want brand weight, deep footer/section
  backgrounds, contrast panels. Pair white or `teal-400` text on navy. Never use navy for a CTA.
- **Neutrals (`neutral`)** → 90% of text and surfaces. Body copy `neutral-600`, headings
  `neutral-900`, page bg `neutral-50`, cards white, borders `neutral-200`.
- **Semantic** → only inline status (form errors `danger`, success toasts `success`, warnings).

**Contrast:** teal `#0d9488` on white passes AA for large text and UI; for small teal text on
white prefer `teal-deep #0f766e`. White on teal passes AA. Always check navy/teal text combos.

### Gradients
The site uses teal gradients (logo, og-image, buttons). Standardize on a **teal-only** ramp:
- Brand gradient: `from-primary via-primary-mid to-primary-dark`
  (i.e. `#0d9488 → #14b8a6 → #0f766e`), or `from-primary-light to-primary-dark` for a brighter sheen.
- The og-image direction (`#2DD4BF → #0D9488 → #0F766E` over a `#F0FDFA` field) is the canonical look.
- Use gradients on the logo wordmark, hero accent text, and the primary button — sparingly,
  not on every surface.

### `.text-gradient` utility
Keep `.text-gradient` (and `.bg-gradient`) in `index.css`, but **re-point them to teal**:

```css
.text-gradient { @apply bg-clip-text text-transparent
  bg-gradient-to-r from-primary via-primary-mid to-primary-dark; }
.bg-gradient   { @apply bg-gradient-to-r from-primary via-primary-mid to-primary-dark; }
```

Use `.text-gradient` for ONE emphasized phrase in a heading or the logo wordmark — not full paragraphs.

### Shadows
Use the existing tokens in `tailwind.config.js`: `shadow-card` for resting cards,
`shadow-card-hover` on hover (already wired into `.card`). Keep shadows soft and neutral
(black alpha) — do not tint shadows teal. Elevation hierarchy: flat sections → `shadow-card`
cards → `shadow-card-hover` on interaction.

---

## 5. Logo & assets

Located in `public/`:
- **`logo.svg`** — primary wordmark/mark, teal gradient (`#0D9488` → `#0F766E`). Use on light
  backgrounds. For dark/navy backgrounds use a white or `teal-400` treatment.
- **`icon-192x192.svg`**, **`icon-512x512.svg`** — PWA / favicon icons (teal `#0D9488`),
  referenced by `manifest.json`. Keep their fill in sync with `primary.DEFAULT`.
- **`og-image.svg`** — social/Open Graph image, teal gradient on a `#F0FDFA` field. This is the
  canonical brand-color reference.
  - **Action (per product-marketing §8):** og-image is **SVG, which most social platforms
    won't render.** Export it to **PNG** (1200×630) and reference the PNG in the `og:image` /
    `twitter:image` meta tags. Keep the SVG as the editable source.

Asset color rule: every asset's teal must equal `primary.DEFAULT` `#0d9488` (and `#0f766e` for
the deep stop). If the token changes, re-export the assets.

---

## Related Skills

- [`../frontend-design/SKILL.md`](../frontend-design/SKILL.md) — component/layout craft; owns any future display-face decision (update §2 here if it lands).
- [`../make-interfaces-feel-better/SKILL.md`](../make-interfaces-feel-better/SKILL.md) — motion, states, and interaction polish using these tokens.
- [`../copywriting/SKILL.md`](../copywriting/SKILL.md) — voice/tone for any text placed on brand surfaces.
- [`../website-revamp/SKILL.md`](../website-revamp/SKILL.md) — sequencing the revamp, including the config/component refactor in §3.
