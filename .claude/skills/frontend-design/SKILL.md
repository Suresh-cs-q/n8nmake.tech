---
name: frontend-design
description: Create distinctive, production-grade frontend interfaces with high design quality. Use this skill when the user asks to build web components, pages, artifacts, posters, or applications (examples include websites, landing pages, dashboards, React components, HTML/CSS layouts, or when styling/beautifying any web UI). Generates creative, polished code and UI design that avoids generic AI aesthetics.
---

This skill guides creation of distinctive, production-grade frontend interfaces that avoid generic "AI slop" aesthetics. Implement real working code with exceptional attention to aesthetic details and creative choices.

The user provides frontend requirements: a component, page, application, or interface to build. They may include context about the purpose, audience, or technical constraints.

## Applied to n8nmake.tech

Read `.claude/product-marketing.md` first — it is the shared source of truth for brand, voice, audience, and the offer, and it overrides any generic default in this skill.

- **Stack:** React 18 + Vite + TailwindCSS + framer-motion. framer-motion **is** installed, so the Motion-library guidance below applies (use it for React motion rather than hand-rolled CSS keyframes where a spring or orchestration helps).
- **Brand color:** primary is **teal `#0d9488`** (the live identity — theme-color, logo gradient, navbar/buttons), with **navy `#0C4A6E` as "deep ink"** for dark text/headings/deep backgrounds only (per product-marketing §5). Do not reintroduce the old indigo/amber accents. Drive tokens from `tailwind.config.js` (`primary` = teal, `ink` = navy) so colors don't drift across components.
- **Current site:** a single landing page being rebuilt. Build distinctive, then hand off to `make-interfaces-feel-better` for polish.
- **Typography note:** the live site uses Inter (a font this skill normally avoids). The revamp may upgrade to a more distinctive display face paired with a refined body font — if you change it, update product-marketing §5 so other skills follow.
- **Honesty constraint:** never build UI around fabricated stats or testimonials (product-marketing §7). Flag unverified proof rather than designing it in.

## Design Thinking

Before coding, understand the context and commit to a BOLD aesthetic direction:
- **Purpose**: What problem does this interface solve? Who uses it?
- **Tone**: Pick an extreme: brutally minimal, maximalist chaos, retro-futuristic, organic/natural, luxury/refined, playful/toy-like, editorial/magazine, brutalist/raw, art deco/geometric, soft/pastel, industrial/utilitarian, etc. There are so many flavors to choose from. Use these for inspiration but design one that is true to the aesthetic direction.
- **Constraints**: Technical requirements (framework, performance, accessibility).
- **Differentiation**: What makes this UNFORGETTABLE? What's the one thing someone will remember?

**CRITICAL**: Choose a clear conceptual direction and execute it with precision. Bold maximalism and refined minimalism both work - the key is intentionality, not intensity.

Then implement working code (HTML/CSS/JS, React, Vue, etc.) that is:
- Production-grade and functional
- Visually striking and memorable
- Cohesive with a clear aesthetic point-of-view
- Meticulously refined in every detail

## Frontend Aesthetics Guidelines

Focus on:
- **Typography**: Choose fonts that are beautiful, unique, and interesting. Avoid generic fonts like Arial and Inter; opt instead for distinctive choices that elevate the frontend's aesthetics; unexpected, characterful font choices. Pair a distinctive display font with a refined body font.
- **Color & Theme**: Commit to a cohesive aesthetic. Use CSS variables for consistency. Dominant colors with sharp accents outperform timid, evenly-distributed palettes.
- **Motion**: Use animations for effects and micro-interactions. Prioritize CSS-only solutions for HTML. Use Motion library for React when available. Focus on high-impact moments: one well-orchestrated page load with staggered reveals (animation-delay) creates more delight than scattered micro-interactions. Use scroll-triggering and hover states that surprise.
- **Spatial Composition**: Unexpected layouts. Asymmetry. Overlap. Diagonal flow. Grid-breaking elements. Generous negative space OR controlled density.
- **Backgrounds & Visual Details**: Create atmosphere and depth rather than defaulting to solid colors. Add contextual effects and textures that match the overall aesthetic. Apply creative forms like gradient meshes, noise textures, geometric patterns, layered transparencies, dramatic shadows, decorative borders, custom cursors, and grain overlays.

NEVER use generic AI-generated aesthetics like overused font families (Inter, Roboto, Arial, system fonts), cliched color schemes (particularly purple gradients on white backgrounds), predictable layouts and component patterns, and cookie-cutter design that lacks context-specific character.

Interpret creatively and make unexpected choices that feel genuinely designed for the context. No design should be the same. Vary between light and dark themes, different fonts, different aesthetics. NEVER converge on common choices (Space Grotesk, for example) across generations.

**IMPORTANT**: Match implementation complexity to the aesthetic vision. Maximalist designs need elaborate code with extensive animations and effects. Minimalist or refined designs need restraint, precision, and careful attention to spacing, typography, and subtle details. Elegance comes from executing the vision well.

Remember: Claude is capable of extraordinary creative work. Don't hold back, show what can truly be created when thinking outside the box and committing fully to a distinctive vision.

## Related Skills

- [make-interfaces-feel-better](../make-interfaces-feel-better/SKILL.md) — its companion. Use this skill to **build** the distinctive interface, then run `make-interfaces-feel-better` to **polish** the details (border radius, motion, optical alignment, hit areas).
- [brand-guidelines](../brand-guidelines/SKILL.md) — pull brand tokens (teal/navy/neutrals, typography) from here so the design stays on-brand.
- [copywriting](../copywriting/SKILL.md) — for the actual headlines, CTAs, and section copy the interface frames.
- [content-strategy](../content-strategy/SKILL.md) — for which pages/sections exist and what each needs to do.
- [ai-seo](../ai-seo/SKILL.md) — keep markup machine-readable and discoverable as you build.
- [website-revamp](../website-revamp/SKILL.md) — the overall sequence and known technical issues the rebuild must fix.
