# Start here (for the humans)

This folder is the full project for the Merln AI website. Claude Code reads `CLAUDE.md` automatically and follows `docs/BUILD_BRIEF.md`.

## 1. Add the written content (5 minutes, important)
Claude Code cannot see your Claude documents, so export them and drop them in `docs/copy/` with these exact names (Download as Markdown, or Word if Markdown is not offered):

| Document | Save as |
|---|---|
| Merln AI, Website Copy (English) | `docs/copy/website-copy-en.md` |
| Merln AI, Copy del sito (Italiano) | `docs/copy/website-copy-it.md` |
| Merln AI, Pagine legali (Italiano) | `docs/copy/legal-it.md` |
| Merln AI, Legal Pages (English) | `docs/copy/legal-en.md` |

Without these files Claude Code can only rewrite from the short copy already in the pages, and it will not have the blog posts or legal text.

## 2. Fill in the facts
Open `docs/FACTS_NEEDED.md` and fill what you can (company name, VAT number, address, emails, hosting, form service). Claude Code will use them and leave the rest in brackets.

## 3. Start Claude Code
```
cd merln-ai-website
claude
```
Paste **Prompt 1** from `docs/PROMPTS.md`. Then continue one phase at a time. Review each phase in the browser before moving on.

## 4. Preview any time
```
npm run dev
```
Then open http://localhost:8080 (English) and http://localhost:8080/it/ (Italian).

## Honest warnings
- The legal pages are skeletons until a lawyer approves the text. Do not remove `noindex` before that.
- Nothing is live until the contact form endpoint, analytics choice and hosting are set (Phases 3 and 8).
- Italian copy should be read once by a native speaker before launch.
