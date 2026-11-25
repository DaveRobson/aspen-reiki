---
name: edit-site
description: Make content changes to the Aspen Reiki website (prices, wording, dates, contact details, photos, theme). Use when the user asks to change anything on the site.
---
Read `AGENTS.md` at the repo root first and follow it exactly: it says where each kind of content lives, what must never be changed, and the rules on health claims.

Typical requests:
- **Change a price** → edit the matching entry in `src/content/prices.json` (number, GBP).
- **Reword a page** → edit the body or frontmatter of the file in `src/content/pages/`. Do not write new health claims; flag them.
- **Add/remove a section** → edit the page's `sections` list. Allowed types: hero, richText, serviceCards, priceList, gallery, contact.
- **Add a therapy** → new file in `src/content/therapies/` with `title`, `summary`, `order`.
- **Switch look** → change `theme` in `src/site.config.ts`.

Always finish with `npm run build`, then commit and push to `main`, then summarise the change in one or two plain sentences.
