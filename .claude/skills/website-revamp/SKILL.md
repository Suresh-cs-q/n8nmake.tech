---
name: website-revamp
description: Orchestrator for revamping the n8nmake.tech marketing site. Use when the user wants to plan, restructure, redesign, rewrite, or improve the website as a whole — or asks "where do I start with the revamp". Sequences the specialist skills (content-strategy, copywriting, copy-editing, brand-guidelines, frontend-design, make-interfaces-feel-better, ai-seo, programmatic-seo) into one coordinated pipeline and routes each request to the right specialist.
---

# Website Revamp Orchestrator

This skill coordinates the whole revamp of **n8nmake.tech**. It does not do the detailed work
itself — it routes to the specialist skills and keeps them in sync through the shared context.

## Always start here

1. **Read `.claude/product-marketing.md`.** It is the single source of truth (brand, voice,
   ICP, offer, known issues). Every specialist skill reads it too — that's how they stay
   consistent with each other.
2. Confirm what the user wants this session (strategy? copy? design? SEO? a fix?).
3. Route to the matching specialist below. Hand off, don't duplicate.

## The revamp pipeline (and how the skills communicate)

```
            ┌─────────────────────────────────────────────┐
            │   .claude/product-marketing.md (shared SoT)  │
            └─────────────────────────────────────────────┘
                       ▲  every skill reads/updates it
   plan ──► writing-plans ──► content-strategy ──► copywriting ──► copy-editing
                                     │                                   │
                                     ▼                                   ▼
                              programmatic-seo                   brand-guidelines
                                     │                                   │
                                     ▼                                   ▼
                                  ai-seo ◄──────────── frontend-design ──► make-interfaces-feel-better
```

**Reading order for a full revamp:**

| Phase | Skill | Produces |
|-------|-------|----------|
| 0. Decide | [plan](../plan/SKILL.md) / [writing-plans](../writing-plans/SKILL.md) | A scoped, task-by-task plan |
| 1. What to build | [content-strategy](../content-strategy/SKILL.md) | Pages, pillars, topic map (updates §9 of context) |
| 2. Words | [copywriting](../copywriting/SKILL.md) | Draft copy per page |
| 3. Polish words | [copy-editing](../copy-editing/SKILL.md) | Tightened, honest copy (enforces §7 claims rule) |
| 4. Visual identity | [brand-guidelines](../brand-guidelines/SKILL.md) | Resolved colors/type tokens (§5) |
| 5. Build UI | [frontend-design](../frontend-design/SKILL.md) | Distinctive components/pages |
| 6. Polish UI | [make-interfaces-feel-better](../make-interfaces-feel-better/SKILL.md) | Micro-detail refinement |
| 7. Be found | [ai-seo](../ai-seo/SKILL.md) + [programmatic-seo](../programmatic-seo/SKILL.md) | Citability, llms.txt, scaled pages |
| (ongoing) | [internal-comms](../internal-comms/SKILL.md) | Launch notes / release updates |

## Quick router

- "What pages should we have / what should I write about?" → **content-strategy**
- "Write the hero / a page / a headline" → **copywriting** (then **copy-editing**)
- "This copy is weak / proofread / tighten this" → **copy-editing**
- "What are our colors/fonts / make it on-brand" → **brand-guidelines**
- "Build/redesign this component or page" → **frontend-design** (then **make-interfaces-feel-better**)
- "It feels off / polish the animation, spacing, shadows" → **make-interfaces-feel-better**
- "Get cited by ChatGPT / show up in AI answers / add llms.txt" → **ai-seo**
- "Generate many pages (use-cases, comparisons, integrations)" → **programmatic-seo**
- "Plan this out first" → **plan** / **writing-plans**

## Guardrails for the revamp

Before shipping anything, the orchestrator checks the known-issues list (§8 of the context):
the Tailwind v3/v4 mismatch, React 18/19 mismatch, duplicate entry script, the multi-`<Helmet>`
SEO conflict, the brand-color conflict, the contact-info conflict, and the unverified
proof/testimonials. Don't build new features on top of these — flag or fix them first.

## Keeping skills in sync

When a specialist makes a decision that affects others (e.g. brand-guidelines picks a font,
content-strategy adds a page, copywriting finalizes the value prop), **update
`.claude/product-marketing.md`** so the rest of the pipeline inherits it. That single file is
the contract between all the skills.
