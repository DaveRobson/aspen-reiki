# Agent guide: aspen-reiki

Static Astro site for Aspen Reiki (Kay), published to GitHub Pages. Pushing to `main` deploys it live after the build passes. The build fails on missing or invalid content, so if it fails, fix the content rather than working around the schema.

## Where things live
| To change… | Edit |
| --- | --- |
| Prices, durations | `src/content/prices.json` (each entry has a `group` heading and an `order`) |
| A therapy's wording | `src/content/therapies/*.md` |
| Page wording or which sections a page has | `src/content/pages/*.md` (frontmatter `sections`, body text) |
| Phone, email, location, nav, site name | `src/site.config.ts` |
| Look and feel | `theme` in `src/site.config.ts` (`aspen` is the current default and matches the original site; also `woodland`, `quiet-light`, `golden-hour`); colours and fonts in `src/theme/presets/` |
| A photo | add file to `src/assets/images/`, then update `images` in `src/site.config.ts` (alt text is required) |
| Contact page | email, phone and location come from `contact` in `src/site.config.ts` (there is no contact form; email is a mailto link) |

## Never change
`.github/`, `public/CNAME`, `astro.config.mjs`, `package.json`, the keys (not values) in `src/site.config.ts`, `src/content.config.ts`, and anything to do with DNS or email. If a request needs one of these, stop and tell the user to contact David.

## Content rules
- Never invent copy, prices, dates, qualifications or testimonials. Use only what the user gives you.
- Health or medical-sounding claims (e.g. "heals", "treats", "cures", "relieves anxiety"): do not write them. Flag them and ask the user to confirm the exact wording.
- Keep the existing tone: calm, plain, warm. UK spelling.
- Prices are numbers in GBP in `prices.json` (e.g. `45`), not strings.
- Every image needs alt text in the image map.
- Text marked `TODO(copy)` is placeholder and must be replaced with real wording from the user.

## Workflow
1. Make the smallest change that does the job.
2. Run `npm run build`. Do not push if it fails.
3. Commit with a plain-English message, e.g. "Update Reiki price to £50".
4. Tell the user what changed and that it will be live in a couple of minutes.
