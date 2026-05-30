---
name: writing-plans
description: "Write implementation plans for the n8nmake.tech revamp: bite-sized tasks, exact file paths, complete code, verification. DRY, YAGNI, TDD."
---

# Writing Implementation Plans

## Overview

Write comprehensive implementation plans assuming the implementer has zero context for the
codebase and questionable taste. Document everything they need: which files to touch, complete
code, testing commands, docs to check, how to verify. Give them bite-sized tasks. DRY. YAGNI.
TDD. Frequent commits.

Assume the implementer is a skilled developer but knows almost nothing about the toolset or
problem domain. Assume they don't know good test design very well.

**Core principle:** A good plan makes implementation obvious. If someone has to guess, the plan
is incomplete.

## When to Use

**Always use before:**
- Implementing multi-step features (e.g. a new service page, the brand-color migration)
- Breaking down complex requirements
- Tackling any of the §8 technical fixes in `.claude/product-marketing.md`

**Don't skip when:**
- The change seems simple (assumptions cause bugs)
- You plan to implement it yourself (future you needs guidance)
- Working alone (documentation matters)

## Bite-Sized Task Granularity

**Each task = 2-5 minutes of focused work.**

Every step is one action:
- "Write the failing test" — step
- "Run it to make sure it fails" — step
- "Implement the minimal code to make the test pass" — step
- "Run the tests and make sure they pass" — step
- "Commit" — step

**Too big:**
```markdown
### Task 1: Rebuild the homepage
[50 lines of code across 5 files]
```

**Right size:**
```markdown
### Task 1: Add `ink` (navy) color to tailwind.config.js
[3 lines, 1 file]

### Task 2: Replace hardcoded teal-500 in Button component with `primary`
[2 lines, 1 file]

### Task 3: Remove amber-400 usage from Hero
[4 lines, 1 file]
```

## Plan Document Structure

### Header (Required)

Every plan MUST start with:

```markdown
# [Feature Name] Implementation Plan

> Implement task-by-task, verifying each task before moving to the next.

**Goal:** [One sentence describing what this builds]

**Architecture:** [2-3 sentences about approach]

**Tech Stack:** React 18 + TypeScript + Vite (+ Tailwind, react-helmet)

---
```

### Task Structure

Each task follows this format:

````markdown
### Task N: [Descriptive Name]

**Objective:** What this task accomplishes (one sentence)

**Files:**
- Create: `src/exact/path/NewComponent.tsx`
- Modify: `src/exact/path/Existing.tsx:45-67` (line numbers if known)
- Test: `src/exact/path/Existing.test.tsx`

**Step 1: Write failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

test('renders with the primary teal background', () => {
  render(<Button>Get Your Free Consultation</Button>);
  expect(screen.getByRole('button')).toHaveClass('bg-primary');
});
```

**Step 2: Run test to verify failure**

Run: `npm test -- Button`
Expected: FAIL — class `bg-primary` not applied

**Step 3: Write minimal implementation**

```tsx
export const Button = ({ children }: { children: React.ReactNode }) => (
  <button className="bg-primary text-white">{children}</button>
);
```

**Step 4: Run test to verify pass**

Run: `npm test -- Button`
Expected: PASS

**Step 5: Commit**

```bash
git add src/path/Button.tsx src/path/Button.test.tsx
git commit -m "feat: standardize Button on primary teal"
```
````

## Writing Process

### Step 1: Understand Requirements

Read and understand:
- Feature requirements (and `.claude/product-marketing.md` §8/§9 for the revamp)
- Design documents or user description
- Acceptance criteria
- Constraints

### Step 2: Explore the Codebase

In Claude Code you explore with the **Read**, **Grep**, and **Glob** tools (not a shell
pseudo-API). Typical exploration before writing a plan:

```text
# Understand project structure — list source files
Glob: src/**/*.{ts,tsx}

# Find where a pattern lives (e.g. a hardcoded color to migrate)
Grep: pattern="teal-500|amber-400"  glob="*.tsx"

# Find existing tests to match their style
Glob: src/**/*.{test,spec}.{ts,tsx}

# Read the key files in full once you've located them
Read: src/components/Hero.tsx
Read: tailwind.config.js
```

Prefer Glob/Grep to locate things and Read for the exact file once you know the path. Avoid
`cat`/`sed`/`grep` in Bash for this — the dedicated tools are faster and give line numbers.

### Step 3: Design Approach

Decide:
- Component / file organization
- Dependencies needed (avoid adding any you don't need — YAGNI)
- Testing strategy
- For the revamp: which §8 issue or §9 page this addresses, and its order in the sequence

### Step 4: Write Tasks

Create tasks in order:
1. Setup/infrastructure
2. Core functionality (TDD for each)
3. Edge cases
4. Integration
5. Cleanup/documentation

### Step 5: Add Complete Details

For each task, include:
- **Exact file paths** (not "the config file" but `tailwind.config.js`)
- **Complete code examples** (not "add the color" but the actual config object)
- **Exact commands** with expected output (`npm test`, `npm run build`, `npm run dev`)
- **Verification steps** that prove the task works

### Step 6: Review the Plan

Check:
- [ ] Tasks are sequential and logical
- [ ] Each task is bite-sized (2-5 min)
- [ ] File paths are exact
- [ ] Code examples are complete (copy-pasteable)
- [ ] Commands are exact with expected output
- [ ] No missing context
- [ ] DRY, YAGNI, TDD principles applied

### Step 7: Save the Plan

Save under `docs/plans/YYYY-MM-DD-feature.md`:

```bash
mkdir -p docs/plans
# Save plan to docs/plans/YYYY-MM-DD-feature.md (e.g. 2026-05-30-brand-color-migration.md)
git add docs/plans/
git commit -m "docs: add implementation plan for [feature]"
```

## Principles

### DRY (Don't Repeat Yourself)

**Bad:** Hardcode the teal hex in 3 components
**Good:** Define `primary` once in tailwind.config.js, use `bg-primary` everywhere

### YAGNI (You Aren't Gonna Need It)

**Bad:** Add "flexibility" for future requirements
**Good:** Implement only what's needed now

```tsx
// Bad — YAGNI violation
type ButtonProps = {
  children: React.ReactNode;
  variant?: string;     // not used yet
  analyticsId?: string; // not used yet
};

// Good — YAGNI
type ButtonProps = {
  children: React.ReactNode;
};
```

### TDD (Test-Driven Development)

Every task that produces code should include the full TDD cycle:
1. Write failing test
2. Run to verify failure
3. Write minimal code
4. Run to verify pass

(Use Vitest / React Testing Library via `npm test`.)

### Frequent Commits

Commit after every task:
```bash
git add [files]
git commit -m "type: description"
```

## Common Mistakes

### Vague Tasks

**Bad:** "Fix the SEO"
**Good:** "Remove the four `<PageSEO>` components from HomePage so react-helmet has one deterministic title"

### Incomplete Code

**Bad:** "Step 1: Add the color"
**Good:** "Step 1: Add the color" followed by the complete `colors.primary` config object

### Missing Verification

**Bad:** "Step 3: Test it works"
**Good:** "Step 3: Run `npm run build`, expected: build succeeds with no Tailwind errors"

### Missing File Paths

**Bad:** "Create the page component"
**Good:** "Create: `src/pages/ServiceN8n.tsx`"

## Execution Handoff

After saving the plan, implement it **task-by-task, verifying each task before moving on**:
write the failing test, watch it fail, write minimal code, watch it pass, commit. Don't batch
multiple tasks into one change. Pair this skill with the `plan` skill when the user wants the
plan written but not yet executed.

## Applied to n8nmake.tech

- **Read `.claude/product-marketing.md` first.** §8 is your backlog of concrete fixes; §9 is
  the page sequence. Plans should target one of these and reference the resolved facts (teal
  `#0d9488` primary, navy `#0C4A6E` ink, `business@n8nmake.tech`, Calendly link).
- **This is a React 18 + TypeScript + Vite repo.** Explore with Read/Grep/Glob; build/test with
  `npm run dev`, `npm test`, `npm run build`. Note the live Tailwind v3/v4 and React 18/19
  mismatches (§8) — a plan touching those must pick one version and align all the files involved.
- **Honesty rule (§7) carries into plans:** if a task would render unverified stats or fake
  testimonials, the plan must flag them for removal/substantiation, not wire them up.
- Save plans to `docs/plans/YYYY-MM-DD-feature.md`.

## Remember

```
Bite-sized tasks (2-5 min each)
Exact file paths
Complete code (copy-pasteable)
Exact commands with expected output
Verification steps
DRY, YAGNI, TDD
Frequent commits
```

**A good plan makes implementation obvious.**

## Related Skills

- [plan](../plan/SKILL.md) — plan-mode wrapper; produces the plan file this skill formats, no execution.
- [website-revamp](../website-revamp/SKILL.md) — orchestrator that sequences what gets planned.
- [content-strategy](../content-strategy/SKILL.md) — decides which §9 pages to plan and build.
- [frontend-design](../frontend-design/SKILL.md) — design intent your plan implements.
