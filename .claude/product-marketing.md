# Product Marketing Context — n8nmake.tech

> **This is the shared source of truth.** Every skill in `.claude/skills/` reads this file
> first, before asking the user anything. It is how the skills "communicate" — they all
> pull brand, voice, audience, and offer from here so their output stays consistent.
> When a fact here changes, every skill inherits the change. Keep it current.

Last reviewed: 2026-05-30

---

## 1. Company

- **Name:** N8N & Make AI Automation (brand shorthand: **N8N & Make AI**)
- **Domain:** https://n8nmake.tech
- **What we do:** We design and build custom, AI-powered business automations on **n8n**
  and **Make.com**. No-code/low-code workflows that connect a client's apps, orchestrate
  processes, and embed AI (e.g. GPT-driven content, data analysis, decisioning).
- **Business model:** Done-for-you automation agency / consultancy. Primary conversion =
  booking a free consultation (Calendly).
- **Stage:** Small startup, revamping the existing single-page marketing site.

## 2. The offer

- Custom **n8n** automation (complex, highly customizable, self-hostable workflows).
- **Make.com** solutions (fast visual no-code for marketing, sales, e-commerce, reporting).
- **AI integration** layered onto either platform.
- Delivery model: Discovery & Strategy → Custom Design & Build → Deployment & Support.
- **Primary CTA:** "Get Your Free Consultation" → https://calendly.com/n8n-make-ai/30min

## 3. Ideal customer (ICP)

- SMBs and growing teams drowning in **repetitive manual processes** and disconnected tools.
- Roles: founders/CEOs, operations managers, marketing directors — non-technical buyers who
  feel the pain of manual work but don't want to hire engineers or write code.
- Core pains (use their words): "drowning in manual tasks," "manual reporting eats hours,"
  "our tools don't talk to each other," "errors from copy-paste work," "can't scale without
  hiring." Desired outcome: reclaim time, cut errors, scale without proportional headcount.

## 4. Voice & tone

- **Professional but friendly.** Confident, plain-spoken, outcome-focused. Not corporate,
  not hypey. No exclamation points. No buzzwords ("leverage," "synergy," "cutting-edge").
- Benefits over features; specific over vague; active voice; "you"-focused.
- Honesty rule (hard constraint): **never fabricate statistics or testimonials.** See §7.

## 5. Brand identity (RESOLVED — was conflicting in the codebase)

The repo shipped two competing brand colors. Resolution for the revamp:

- **Primary brand color — Teal `#0d9488`.** This is the live identity: it is the
  `theme-color` in `index.html`, the `theme_color` in `manifest.json`, the logo gradient,
  and the actual navbar/button color users see. All "primary" usage standardizes on teal.
  - Teal light: `#2dd4bf` (teal-400) · Teal mid: `#14b8a6` (teal-500) · Teal deep: `#0f766e`
- **Supporting "deep ink" — Navy `#0C4A6E`.** Demoted from "primary" to a dark text /
  heading / deep-background accent only. (Previously `primary.DEFAULT` in tailwind.config.js.)
- **Neutrals:** slate scale (`#0F172A` → `#F8FAFC`) as already defined in tailwind.config.js.
- **Secondary accent:** pick ONE and kill the indigo/amber conflict. Default to a warm
  contrast only if a second accent is truly needed; otherwise teal + neutrals is enough.
- **Typography:** currently Inter (loaded in index.html). `frontend-design` may upgrade to a
  more distinctive display face; if so, update this section so other skills follow.

> **Action for the revamp:** make tailwind.config.js the single source — set `primary` = teal,
> add `ink` = navy, remove hardcoded `teal-500`/`amber-400` from components so nothing drifts.

## 6. Contact info (RESOLVED — was inconsistent)

Standardize on ONE set everywhere (site, schema, llms.txt, footer):

- **Email:** `business@n8nmake.tech`  *(the index.html JSON-LD `n8n.make.ai@gmail.com` is
  wrong — replace it.)*
- **Phone:** `+92 313 1136263`
- **Booking:** https://calendly.com/n8n-make-ai/30min

## 7. Proof & claims status (IMPORTANT — credibility risk)

The current site shows unverified numbers (`500+`, `98%`, `10K+`, `24/7`) and three
testimonials with generic names. Per our own honesty rule and the `copywriting` /
`copy-editing` skills, these must be **either substantiated or replaced** before relaunch.

- If real data exists → use it with specifics and attribution.
- If not → remove the numbers, or reframe as honest qualitative claims, and gather real
  testimonials/case studies before publishing fabricated-looking proof.
- This is a blocking item: any skill writing copy must flag unverified proof, not repeat it.

## 8. Known technical issues — STATUS (2026-05-30 revamp pass)

All items below were fixed in the 2026-05-30 implementation. Build + `tsc --noEmit` pass clean.

1. ✅ **Tailwind v3/v4 mismatch** — standardized on **v3** (matches package.json + the JS
   plugins + the full v3 config). `index.css` now uses `@tailwind base/components/utilities`;
   `postcss.config.js` uses `tailwindcss` + `autoprefixer`. (Chose v3 over v4 as the
   lower-risk path; revisit only if migrating to v4 deliberately.)
2. ✅ **React 18 vs 19** — removed the esm.sh importmap from index.html; Vite bundles React 18.
3. ✅ **Duplicate entry script** — index.html now loads `/index.tsx` once.
4. ✅ **Invalid HTML** — Leadsy `<script>` moved inside `<head>`.
5. ✅ **SEO conflict** — removed all four `<PageSEO>` usages and deleted `PageSEO.tsx`; the
   single global `<SEO>` in App.tsx is the one source of title/description/canonical.
6. ✅ **Brand color conflict** — resolved to teal primary / navy `ink` (see §5).
7. ✅ **Contact conflict** — JSON-LD email unified to `business@n8nmake.tech`.
8. ✅ **Invalid schema** — `addressCountry:'Global'` replaced with `areaServed:'Worldwide'`;
   footer `#privacy`/`#terms` dead links removed. ⚠️ STILL OPEN: og-image is SVG (export a
   PNG/JPG for reliable social previews); sitemap still only lists the homepage (expand as
   real pages are added).
9. ✅ **Missing AI-discovery files** — added `public/llms.txt` and `public/pricing.md`.

### Open follow-ups (not blocking, need human input)
- **Real proof** (§7): hero stats were replaced with honest capability tiles and the
  fabricated testimonials with an honest "Automations We Build" showcase. Add REAL
  testimonials/case studies + real metrics when available.
- **Legal pages**: Privacy/Terms removed from footer rather than fabricated — add real,
  reviewed legal pages (needs routing or static pages).
- **og-image PNG** and **sitemap expansion** as above.
- **Multi-page expansion**: still a single landing page. Use `content-strategy` +
  `programmatic-seo` to add service/use-case/comparison/blog pages (§9).

## 9. Site map (current → target)

- **Current:** one page, anchor sections (Hero, Problem, Solution, Process, Why-Us, Benefits,
  Testimonials, Contact).
- **Target (to be decided via `content-strategy`):** keep a strong home, then add real pages —
  candidates: dedicated service pages (n8n / Make.com / AI integration), use-case/persona pages,
  comparison pages (n8n vs Make), a blog/glossary, pricing, and legal (privacy/terms).

---

### How skills use this file
- **content-strategy / programmatic-seo** → §1, §3, §9 (what to build, for whom).
- **copywriting / copy-editing** → §3, §4, §7 (voice, claims, audience language).
- **brand-guidelines / frontend-design / make-interfaces-feel-better** → §5 (visual identity).
- **ai-seo** → §1, §6, §8.9 (entity facts, contact, machine-readable files).
- **writing-plans / plan / website-revamp** → §8 (what's broken), §9 (sequence).
