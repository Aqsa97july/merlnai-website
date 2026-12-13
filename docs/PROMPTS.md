# Prompts to paste into Claude Code (one per phase)

Use them in order. Wait for the report after each one and review it in the browser before you continue.

**Prompt 1 (audit)**
Read CLAUDE.md, docs/BUILD_BRIEF.md and docs/FACTS_NEEDED.md. Run the site locally and complete Phase 0: git init, baseline screenshots, lint, links, axe and Lighthouse, then write reports/audit.md with a ranked list of problems. Do not change the site yet. End with a short plan for Phase 1.

**Prompt 2 (content)**
Do Phase 1. Use docs/copy/ as the wording source. Build the solution pages, the industries page and the 3 blog articles in both languages, then update sitemap, hreflang and internal links. Keep text minimal. Show me screenshots of every new page at 1440 and 390 px.

**Prompt 3 (legal)**
Do Phase 2. Insert the legal text verbatim from docs/copy/legal-it.md and legal-en.md, fill company facts from docs/FACTS_NEEDED.md, keep every unknown as a [bracket], keep noindex, and write reports/legal-open-items.md. Do not edit the legal wording.

**Prompt 4 (form and consent)**
Do Phase 3. Connect the contact form to [SERVICE], add the booking calendar, set up consent-based analytics with [TOOL], and prove with a network capture that nothing third-party loads before consent.

**Prompt 5 (motion and performance)**
Do Phase 4. Review every section at 1440, 768 and 390 px in both languages, fix anything unfinished, self-host the font, convert images, add pause-when-offscreen and the low-power fallback. Target Lighthouse mobile 95+.

**Prompt 6 (SEO)**
Do Phase 5: per-page Open Graph images, full structured data, llms.txt, and an Italian keyword pass on titles, headings and descriptions.

**Prompt 7 (accessibility and QA)**
Do Phase 6. Give me the QA report with screenshots and a list of every Italian string for a native speaker to proofread.

**Prompt 8 (decision: Astro)**
Propose the Astro migration plan from Phase 7 (structure, risks, effort). Do not start until I approve.

**Prompt 9 (deploy)**
Do Phase 8 for [HOST]: headers, redirects, DNS notes, email authentication checklist. Produce reports/launch.md and wait for me before going live.
