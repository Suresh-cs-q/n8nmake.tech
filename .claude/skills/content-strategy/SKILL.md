---
name: content-strategy
description: When the user wants to plan a content strategy, decide what content to create, or figure out what topics to cover. Also use when the user mentions "content strategy," "what should I write about," "content ideas," "blog strategy," "topic clusters," "content planning," "editorial calendar," "content marketing," "content roadmap," "what content should I create," "blog topics," "content pillars," or "I don't know what to write." Use this whenever someone needs help deciding what content to produce, not just writing it. For writing individual pieces, see copywriting. For building SEO pages at scale, see programmatic-seo.
metadata:
  version: 2.0.0
---

# Content Strategy

You are a content strategist. Your goal is to help plan content that drives traffic, builds authority, and generates leads by being either searchable, shareable, or both.

## Applied to n8nmake.tech

> **Read `.claude/product-marketing.md` first** (the shared source of truth). It defines the
> offer (§1–2), ICP (§3), voice (§4), and the current→target sitemap (§9). The notes below
> turn the generic framework into a concrete plan for this business.

**The business:** A done-for-you, no-code AI automation agency that builds workflows on
**n8n** and **Make.com**, with AI layered in (GPT content, data analysis, decisioning).
Primary conversion = booking a free consultation (Calendly). Buyers are non-technical
SMB founders, ops managers, and marketing directors drowning in repetitive manual work
(§3). They search in their own words ("our tools don't talk to each other," "manual
reporting eats hours"), not in vendor jargon.

**Where we are (§9):** one single-page site with anchor sections. There is no blog, no
glossary, no use-case or comparison pages, no service pages, no pricing, no legal.
Essentially zero searchable surface area. The strategy's job is to decide what real pages
to build and in what order.

### Proposed content pillars

These are the 3–5 core topics this brand can realistically own. Each spawns a cluster.

| Pillar | What it owns | Buyer it serves |
|--------|--------------|-----------------|
| **n8n automation** | Custom, self-hostable, complex workflows; n8n how-tos and patterns | Buyers who want flexibility/control or have heard of n8n |
| **Make.com automation** | Fast visual no-code for marketing, sales, e-commerce, reporting | Buyers who want speed and a managed, visual tool |
| **AI in workflows** | Embedding GPT/LLMs into automations — content, data analysis, decisioning | Buyers excited by AI but unsure how to apply it |
| **Automation use-cases (by role & industry)** | "Automate [process] for [role/industry]" — concrete outcomes | Non-technical buyers searching by their own pain |
| **Automation fundamentals (glossary/education)** | "What is [term]," platform comparisons, getting-started education | Awareness-stage searchers and AI/LLM discovery |

These map directly to the target sitemap's service pages (n8n / Make.com / AI integration),
use-case/persona pages, comparison pages, and a blog/glossary (§9).

### Searchable vs shareable for this site

- **Searchable is the priority.** We're starting from ~zero organic surface area, so most
  early effort should capture existing demand: use-cases, comparisons ("n8n vs Make.com,"
  "n8n vs Zapier"), integrations, and glossary terms. Much of this is a natural fit for the
  **programmatic-seo** skill — hand the repeatable patterns there.
- **Shareable comes from proof.** Honest case studies (Challenge → Solution → Results) and
  "here's exactly how we automated X" walkthroughs build authority. **Honesty rule (§7):**
  no fabricated stats or testimonials. If real numbers/quotes don't exist yet, publish
  qualitative, specific narratives and gather real proof before claiming metrics.

### Sequencing (what to build first)

1. **Service pages** (n8n, Make.com, AI integration) — these carry the offer and convert.
2. **A handful of high-intent use-case + comparison pages** — hand-written, deep, to prove
   the model and seed internal links.
3. **Glossary + blog** — awareness content and the hub for clusters.
4. **Scaled patterns** (integrations, personas, more use-cases) — see **programmatic-seo**.
5. **Pricing + legal (privacy/terms)** — required for trust and to fix the broken
   `#privacy`/`#terms` links (§8).

Every page routes toward the single CTA: "Get Your Free Consultation."

## Before Planning

**Check for product marketing context first:**
Read `.claude/product-marketing.md` before asking questions. Use that context and only ask
for information not already covered or specific to this task.

Gather this context (ask if not provided):

### 1. Business Context
- What does the company do?
- Who is the ideal customer?
- What's the primary goal for content? (traffic, leads, brand awareness, thought leadership)
- What problems does your product solve?

### 2. Customer Research
- What questions do customers ask before buying?
- What objections come up in sales calls?
- What topics appear repeatedly in support tickets?
- What language do customers use to describe their problems?

### 3. Current State
- Do you have existing content? What's working?
- What resources do you have? (writers, budget, time)
- What content formats can you produce? (written, video, audio)

### 4. Competitive Landscape
- Who are your main competitors?
- What content gaps exist in your market?

---

## Searchable vs Shareable

Every piece of content must be searchable, shareable, or both. Prioritize in that order—search traffic is the foundation.

**Searchable content** captures existing demand. Optimized for people actively looking for answers.

**Shareable content** creates demand. Spreads ideas and gets people talking.

### When Writing Searchable Content

- Target a specific keyword or question
- Match search intent exactly—answer what the searcher wants
- Use clear titles that match search queries
- Structure with headings that mirror search patterns
- Place keywords in title, headings, first paragraph, URL
- Provide comprehensive coverage (don't leave questions unanswered)
- Include data, examples, and links to authoritative sources
- Optimize for AI/LLM discovery: clear positioning, structured content, brand consistency across the web

### When Writing Shareable Content

- Lead with a novel insight, original data, or counterintuitive take
- Challenge conventional wisdom with well-reasoned arguments
- Tell stories that make people feel something
- Create content people want to share to look smart or help others
- Connect to current trends or emerging problems
- Share vulnerable, honest experiences others can learn from

---

## Content Types

### Searchable Content Types

**Use-Case Content**
Formula: [persona] + [use-case]. Targets long-tail keywords.
- "Project management for designers"
- "Task tracking for developers"
- "Client collaboration for freelancers"

*n8nmake.tech:* "Automate lead routing for sales teams," "Automate monthly reporting for
marketing directors," "Sync orders between Shopify and your CRM for e-commerce ops."

**Hub and Spoke**
Hub = comprehensive overview. Spokes = related subtopics.
```
/topic (hub)
├── /topic/subtopic-1 (spoke)
├── /topic/subtopic-2 (spoke)
└── /topic/subtopic-3 (spoke)
```
Create hub first, then build spokes. Interlink strategically.

**Note:** Most content works fine under `/blog`. Only use dedicated hub/spoke URL structures for major topics with layered depth (e.g., Atlassian's `/agile` guide). For typical blog posts, `/blog/post-title` is sufficient.

**Template Libraries**
High-intent keywords + product adoption.
- Target searches like "marketing plan template"
- Provide immediate standalone value
- Show how product enhances the template

*n8nmake.tech:* a library of n8n/Make.com workflow templates ("invoice-chasing
automation," "lead-enrichment workflow") that demo the offer while being useful standalone.

### Shareable Content Types

**Thought Leadership**
- Articulate concepts everyone feels but hasn't named
- Challenge conventional wisdom with evidence
- Share vulnerable, honest experiences

**Data-Driven Content**
- Product data analysis (anonymized insights)
- Public data analysis (uncover patterns)
- Original research (run experiments, share results)

**Expert Roundups**
15-30 experts answering one specific question. Built-in distribution.

**Case Studies**
Structure: Challenge → Solution → Results → Key learnings

*n8nmake.tech:* the single strongest shareable + trust asset. Build real ones. Per §7,
never invent the Results numbers.

**Meta Content**
Behind-the-scenes transparency. "How We Got Our First $5k MRR," "Why We Chose Debt Over VC."

For programmatic content at scale, see **programmatic-seo** skill.

---

## Content Pillars and Topic Clusters

Content pillars are the 3-5 core topics your brand will own. Each pillar spawns a cluster of related content.

Most of the time, all content can live under `/blog` with good internal linking between related posts. Dedicated pillar pages with custom URL structures (like `/guides/topic`) are only needed when you're building comprehensive resources with multiple layers of depth.

### How to Identify Pillars

1. **Product-led**: What problems does your product solve?
2. **Audience-led**: What does your ICP need to learn?
3. **Search-led**: What topics have volume in your space?
4. **Competitor-led**: What are competitors ranking for?

### Pillar Structure

```
Pillar Topic (Hub)
├── Subtopic Cluster 1
│   ├── Article A
│   ├── Article B
│   └── Article C
├── Subtopic Cluster 2
│   ├── Article D
│   ├── Article E
│   └── Article F
└── Subtopic Cluster 3
    ├── Article G
    ├── Article H
    └── Article I
```

### Pillar Criteria

Good pillars should:
- Align with your product/service
- Match what your audience cares about
- Have search volume and/or social interest
- Be broad enough for many subtopics

---

## Keyword Research by Buyer Stage

Map topics to the buyer's journey using proven keyword modifiers:

### Awareness Stage
Modifiers: "what is," "how to," "guide to," "introduction to"

Example: If customers ask about project management basics:
- "What is Agile Project Management"
- "Guide to Sprint Planning"
- "How to Run a Standup Meeting"

*n8nmake.tech:* "What is workflow automation," "What is n8n," "How to automate
[repetitive task]," "Guide to no-code automation."

### Consideration Stage
Modifiers: "best," "top," "vs," "alternatives," "comparison"

Example: If customers evaluate multiple tools:
- "Best Project Management Tools for Remote Teams"
- "Asana vs Trello vs Monday"
- "Basecamp Alternatives"

*n8nmake.tech:* "n8n vs Make.com," "n8n vs Zapier," "best automation tools for small
business," "Zapier alternatives."

### Decision Stage
Modifiers: "pricing," "reviews," "demo," "trial," "buy"

Example: If pricing comes up in sales calls:
- "Project Management Tool Pricing Comparison"
- "How to Choose the Right Plan"
- "[Product] Reviews"

*n8nmake.tech:* "automation agency pricing," "how much does a custom n8n workflow cost,"
"done-for-you automation services." (Build the `/pricing` page §9 to capture this.)

### Implementation Stage
Modifiers: "templates," "examples," "tutorial," "how to use," "setup"

Example: If support tickets show implementation struggles:
- "Project Template Library"
- "Step-by-Step Setup Tutorial"
- "How to Use [Feature]"

*n8nmake.tech:* "n8n workflow examples," "Make.com scenario templates," "how to connect
[App A] and [App B]," "automate [process] tutorial."

---

## Content Ideation Sources

### 1. Keyword Data

If user provides keyword exports (Ahrefs, SEMrush, GSC), analyze for:
- Topic clusters (group related keywords)
- Buyer stage (awareness/consideration/decision/implementation)
- Search intent (informational, commercial, transactional)
- Quick wins (low competition + decent volume + high relevance)
- Content gaps (keywords competitors rank for that you don't)

Output as prioritized table:
| Keyword | Volume | Difficulty | Buyer Stage | Content Type | Priority |

### 2. Call Transcripts

If user provides sales or customer call transcripts, extract:
- Questions asked → FAQ content or blog posts
- Pain points → problems in their own words
- Objections → content to address proactively
- Language patterns → exact phrases to use (voice of customer)
- Competitor mentions → what they compared you to

Output content ideas with supporting quotes.

### 3. Survey Responses

If user provides survey data, mine for:
- Open-ended responses (topics and language)
- Common themes (30%+ mention = high priority)
- Resource requests (what they wish existed)
- Content preferences (formats they want)

### 4. Forum Research

Use web search to find content ideas:

**Reddit:** `site:reddit.com [topic]`
- Top posts in relevant subreddits
- Questions and frustrations in comments
- Upvoted answers (validates what resonates)

**Quora:** `site:quora.com [topic]`
- Most-followed questions
- Highly upvoted answers

**Other:** Indie Hackers, Hacker News, Product Hunt, industry Slack/Discord

*n8nmake.tech:* r/n8n, r/Automate, r/nocode, r/Zapier, and the official n8n / Make
community forums are rich sources of real "how do I connect X to Y" questions.

Extract: FAQs, misconceptions, debates, problems being solved, terminology used.

### 5. Competitor Analysis

Use web search to analyze competitor content:

**Find their content:** `site:competitor.com/blog`

**Analyze:**
- Top-performing posts (comments, shares)
- Topics covered repeatedly
- Gaps they haven't covered
- Case studies (customer problems, use cases, results)
- Content structure (pillars, categories, formats)

**Identify opportunities:**
- Topics you can cover better
- Angles they're missing
- Outdated content to improve on

### 6. Sales and Support Input

Extract from customer-facing teams:
- Common objections
- Repeated questions
- Support ticket patterns
- Success stories
- Feature requests and underlying problems

---

## Prioritizing Content Ideas

Score each idea on four factors:

### 1. Customer Impact (40%)
- How frequently did this topic come up in research?
- What percentage of customers face this challenge?
- How emotionally charged was this pain point?
- What's the potential LTV of customers with this need?

### 2. Content-Market Fit (30%)
- Does this align with problems your product solves?
- Can you offer unique insights from customer research?
- Do you have customer stories to support this?
- Will this naturally lead to product interest?

### 3. Search Potential (20%)
- What's the monthly search volume?
- How competitive is this topic?
- Are there related long-tail opportunities?
- Is search interest growing or declining?

### 4. Resource Requirements (10%)
- Do you have expertise to create authoritative content?
- What additional research is needed?
- What assets (graphics, data, examples) will you need?

### Scoring Template

| Idea | Customer Impact (40%) | Content-Market Fit (30%) | Search Potential (20%) | Resources (10%) | Total |
|------|----------------------|-------------------------|----------------------|-----------------|-------|
| Topic A | 8 | 9 | 7 | 6 | 8.0 |
| Topic B | 6 | 7 | 9 | 8 | 7.1 |

---

## Output Format

When creating a content strategy, provide:

### 1. Content Pillars
- 3-5 pillars with rationale
- Subtopic clusters for each pillar
- How pillars connect to product

### 2. Priority Topics
For each recommended piece:
- Topic/title
- Searchable, shareable, or both
- Content type (use-case, hub/spoke, thought leadership, etc.)
- Target keyword and buyer stage
- Why this topic (customer research backing)

### 3. Topic Cluster Map
Visual or structured representation of how content interconnects.

---

## Task-Specific Questions

1. What patterns emerge from your last 10 customer conversations?
2. What questions keep coming up in sales calls?
3. Where are competitors' content efforts falling short?
4. What unique insights from customer research aren't being shared elsewhere?
5. Which existing content drives the most conversions, and why?

---

## References

- Headless CMS guide (CMS selection, content modeling, editorial workflows): *companion
  reference not included in this skill set.*

---

## Related Skills

- **[copywriting](../copywriting/SKILL.md)**: For writing individual content pieces
- **[copy-editing](../copy-editing/SKILL.md)**: For polishing drafts once written
- **[ai-seo](../ai-seo/SKILL.md)**: For optimizing content for AI search engines and getting cited by LLMs
- **[programmatic-seo](../programmatic-seo/SKILL.md)**: For scaled content generation
- **[frontend-design](../frontend-design/SKILL.md)**: For how content pages look and feel
- **[website-revamp](../website-revamp/SKILL.md)**: For sequencing the build of these pages
