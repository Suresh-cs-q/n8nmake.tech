---
name: internal-comms
description: Resources to write internal communications in the formats the team likes to use. Claude should use this skill whenever asked to write internal comms for the n8nmake.tech revamp — revamp progress updates (3P), launch announcements, release notes, status reports, leadership updates, FAQs, or incident notes.
---

## When to use this skill

Use this skill to write internal communications, especially:

- **3P updates** (Progress, Plans, Problems) — weekly revamp status
- **Launch announcements** — "the new site / a new page is live"
- **Release notes** — what changed in a website deploy
- **Status reports / leadership updates** — where the revamp stands
- **FAQ responses** — common questions from the team or stakeholders
- **Incident notes** — when something on the site breaks

Keep it lightweight. These are short, scannable internal messages, not external marketing copy.

## How to use this skill

1. **Read `.claude/product-marketing.md` first** (shared source of truth). It tells you the
   project state, the known technical issues (§8), and the target site map (§9) you'll be
   reporting progress against.
2. **Identify the communication type** from the request.
3. **Match the tone to the audience:** factual and plain-spoken for the team; outcome-focused
   for leadership. No hype. Lead with the takeaway.
4. **Write it** using the relevant template below. If the type doesn't match any template,
   ask for clarification or adapt the closest one.

## Formats

### 3P update (Progress / Plans / Problems)

Use weekly for revamp status. Keep each bullet to one line where possible.

```markdown
# Revamp Update — [Week of YYYY-MM-DD]

**Progress** (shipped / done this week)
- [What landed, e.g. "Standardized brand color to teal across tailwind.config.js + components"]
- [Link to the page/PR if relevant]

**Plans** (next week)
- [Next concrete step, tied to the §9 site map or §8 fix list]

**Problems** (blockers / risks — flag, don't bury)
- [Blocker + who/what is needed to unblock]
- [e.g. "Unverified proof numbers (500+/98%) still on site — need real data or we remove them"]
```

### Launch / release note

Use when a deploy goes out (new page, redesign, or fix batch).

```markdown
# Released: [What] — [YYYY-MM-DD]

**Summary:** [One sentence: what's now live and why it matters.]

**What changed**
- [User-facing change, e.g. "New n8n service page at /services/n8n"]
- [Fix, e.g. "Corrected JSON-LD contact email to business@n8nmake.tech"]

**Verify**
- [How to confirm it's live, e.g. "Check /llms.txt returns 200"]

**Known issues / follow-ups**
- [Anything deferred, with a link or owner]
```

### FAQ / status snippet

For one-off questions, answer directly: lead with the answer, then a sentence of context.
Reference the relevant section of `.claude/product-marketing.md` so answers stay consistent
(e.g. brand color → §5, contact info → §6, what's broken → §8).

## Voice for internal comms

Follow the brand voice in `.claude/product-marketing.md` §4 but dialed down for internal use:
plain, direct, honest. No exclamation points, no buzzwords. Report problems as plainly as
progress — the honesty rule (§7) applies internally too: never inflate status.

## Applied to n8nmake.tech

- **Read `.claude/product-marketing.md` before writing anything.** Progress is measured
  against the known issues in §8 (Tailwind v3/v4 mismatch, React 18 vs 19, duplicate entry
  script, invalid HTML/schema, brand + contact conflicts, missing AI-discovery files) and the
  current → target site map in §9.
- A "Progress" item usually means one of those §8 issues is resolved or one §9 page shipped.
- A "Problems" item must call out the blocking credibility risk in §7 (unverified `500+` / `98%`
  / `10K+` stats and generic testimonials) until it's resolved — don't let it disappear.
- Launch/release notes should name the exact corrected facts (teal `#0d9488`,
  `business@n8nmake.tech`, `+92 313 1136263`, Calendly booking link) so the team can verify them.

## Related Skills

- [website-revamp](../website-revamp/SKILL.md) — orchestrator; internal comms report on its pipeline.
- [content-strategy](../content-strategy/SKILL.md) — defines the §9 pages your updates track.
- [copywriting](../copywriting/SKILL.md) — for external-facing announcement copy (vs. internal).

## Keywords

3P updates, progress update, weekly update, launch announcement, release notes, status report,
leadership update, faqs, internal comms, revamp update
