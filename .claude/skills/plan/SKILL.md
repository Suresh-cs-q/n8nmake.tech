---
name: plan
description: "Plan mode for the n8nmake.tech revamp: write a markdown plan, no execution. Use when the user wants a plan instead of code changes."
---

# Plan Mode

Use this skill when the user wants a plan instead of execution.

## Core behavior

For this turn, you are planning only.

- Do not implement code.
- Do not edit project files except the plan markdown file.
- Do not run mutating terminal commands, commit, push, or perform external actions.
- You may inspect the repo or other context with read-only tools (Read, Grep, Glob) when needed.
- Your deliverable is a markdown plan saved under `docs/plans/`.

## Output requirements

Write a markdown plan that is concrete and actionable.

Include, when relevant:
- Goal
- Current context / assumptions
- Proposed approach
- Step-by-step plan
- Files likely to change
- Tests / validation
- Risks, tradeoffs, and open questions

If the task is code-related, include exact file paths, likely test targets, and verification
steps (`npm run dev`, `npm test`, `npm run build`).

## Save location

Save the plan under:
- `docs/plans/YYYY-MM-DD_HHMMSS-<slug>.md`

Treat that as relative to the repo root (`/Users/suresh/Desktop/My_Startup_/n8nmake.tech`).
Create `docs/plans/` if it doesn't exist. If the runtime provides a specific target path, use
that exact path; otherwise create a sensible timestamped filename yourself.

## Interaction style

- If the request is clear enough, write the plan directly.
- If no explicit instruction accompanies `/plan`, infer the task from the current conversation context.
- If it is genuinely underspecified, ask a brief clarifying question instead of guessing.

## Applied to n8nmake.tech

- **Read `.claude/product-marketing.md` first** for current context: the known technical issues
  (§8) and the current → target site map (§9) are usually the "Goal" and "Current context" of any
  revamp plan. Anchor proposed changes to the resolved facts there (teal `#0d9488` primary, navy
  `#0C4A6E` ink, `business@n8nmake.tech`, Calendly booking link).
- This is a React 18 + TypeScript + Vite repo — frame validation in terms of `npm test` /
  `npm run build`, and flag the live Tailwind v3/v4 and React 18/19 mismatches (§8) as risks when
  a plan touches them.
- Note the honesty constraint (§7): if a plan involves proof/stats/testimonials, call out the
  unverified-claims risk as an open question rather than planning to ship them as-is.
- Plan only this turn; do not change any project file except the plan markdown.

## Related Skills

- [writing-plans](../writing-plans/SKILL.md) — the detailed format/structure this skill pairs with
  (bite-sized TDD tasks, exact paths, complete code) when it's time to flesh out and execute.
- [website-revamp](../website-revamp/SKILL.md) — orchestrator; tells you what to plan next.
- [content-strategy](../content-strategy/SKILL.md) — source for which §9 pages a plan should target.
