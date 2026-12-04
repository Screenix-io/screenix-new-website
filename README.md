# screenix.io

The Screenix website. Built with [Astro](https://astro.build) as a static site, hosted on Netlify.

- Staging: https://screenix-new-website.netlify.app (team-only until launch)
- Every push to `main` is built and published automatically by Netlify.

## Editing content

Text, cases and lists live in `src/content/`, separate from the design:

| What | Where |
|---|---|
| The four application domains (Engage, Simulate, Assist, Sense) | `src/content/domains/*.json` |
| Industries (Retail, Corporate) | `src/content/industries/*.json` |
| Cases on the Work page | `src/content/cases/*.json` |
| Email, LinkedIn, client names, founders | `src/content/site.json` |
| Images | `public/images/` |

Page layouts and one-off page copy are in `src/pages/`. Shared parts (header, footer, the interactive space explorer) are in `src/components/`.

## Running locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Forms

The contact and blueprint forms use Netlify Forms. Submissions appear in the Netlify dashboard under Forms, where email notifications to info@screenix.io are set up.

## Still to do before launch

- Replace the hero image with a video loop of real installations
- Higher-resolution originals for all images
- Founder bios (`src/content/site.json`) and photos
- Case details: challenge and results per case
- A real photo for Sense
- Review the privacy policy text
- Point screenix.io to Netlify
