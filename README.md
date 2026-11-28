# aspen-reiki

Static site for Aspen Reiki, built with [Astro](https://astro.build) and published to GitHub Pages at https://www.aspenreiki.co.uk.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + build; fails on missing or invalid content
```

Content, theme and structure are separate. See `AGENTS.md` for where everything lives. Changes to `main` deploy automatically.

## Launch checklist
- [ ] Replace every `TODO(copy)` with real wording (`npm run check:todos` must pass)
- [ ] Replace placeholder images in `src/assets/images/` with real photos (same filenames, or update the image map); add Kay's portrait
- [ ] Choose a theme in `src/site.config.ts`
- [ ] Repo Settings → Pages → Source: **GitHub Actions** (first deploy uses the default `<owner>.github.io/aspen-reiki/` URL)
- [ ] Custom domain (later): copy `docs/CNAME.for-later` to `public/CNAME`, set the domain in Pages settings, enforce HTTPS. The build picks up the new origin automatically.
- [ ] At Squarespace DNS, change **only** the website records: `www` CNAME → `<owner>.github.io`, and apex A records → GitHub Pages IPs (see GitHub docs). **Leave MX/TXT (email) records untouched.**
- [ ] Verify the site over HTTPS and send a test email before cancelling Squarespace
- [ ] Check the domain renewal price before cancelling the Squarespace plan
- [ ] Protect `main` (optional, recommended once the agent flow is running)

## Reusing as a template
Client-specific values are confined to `src/site.config.ts`, `src/content/`, `src/assets/images/`, `public/CNAME`, `public/robots.txt` and this README. Everything else is generic.
