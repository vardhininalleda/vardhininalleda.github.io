# Shiva Naga Vardhini Nalleda: portfolio

A one-page static site built with Next.js 16. All resume content comes from `content/resume.json`, which follows the [JSON Resume](https://jsonresume.org/schema) schema.

## How content gets here

The private resume lives in the resume workspace (`../resume-enhancer`). `npm run sync` copies it into this repo without anything that shouldn't be public:

- `content/resume.json`: the JSON resume without her email or phone number, with the phrase swaps applied.
- `public/Shiva-Naga-Vardhini-Nalleda-Resume.pdf`: the same resume as a 2-page A4 PDF whose contact line is LinkedIn and city only.

The phrase swaps live in `portfolio-redactions.json` in the resume workspace, not here, because they name what they keep off the site. Sync stops if a forbidden phrase survives or the PDF isn't 2 pages. Use `RESUME_DIR=/path/to/resume-enhancer` if the workspace is somewhere else.

## Commands

```bash
npm run sync    # after every resume change (needs Python 3 with pypdf, and Google Chrome)
npm run dev     # local preview at http://localhost:3000
npm run build   # static export to out/, then the leak check
```

`npm run build` always runs `scripts/check-public.mjs` afterwards. It fails if `out/`, `content/resume.json` or the PDF contains her email address, her phone number or a forbidden phrase, or if the LinkedIn link is missing.

## Editing

- Resume text: change it in the resume workspace, then run `npm run sync`. Don't edit `content/` by hand.
- Copy that isn't in the resume (tagline, figure labels, button text): `src/content/site.ts`. Every claim there must trace back to the resume, and she approves changes before they go live.
- Design tokens (colours, type roles, motion): `src/app/globals.css`.
- A project with a `url` in the resume gets a link automatically, which is where her GitHub projects will show.

## Publishing

The site is live at https://vardhininalleda.github.io. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site with the right base path and stops the deploy if the leak check fails.

Still to do: put her answers to the question sheet into the resume, run `npm run sync`, and have her approve the copy.

The repo is set up like this, in case it ever has to be redone:

1. **Pages > Source** is **GitHub Actions**.
2. The repository secret `PUBLIC_FORBID` holds the `forbid` array from `portfolio-redactions.json`, for example `["pattern"]`. Without it, the deploy still checks for email and phone shapes, but not for the forbidden phrases.

Never commit the private resume files (`base-resume.md`, `facts.md`, or the unredacted `.md`, `.json` and `.pdf`).
