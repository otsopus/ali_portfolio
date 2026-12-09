# Ali Domingo's portfolio

A React + Vite portfolio combining Ali's business administration background and authentic creative work. The visual direction is a playful digital scrapbook, informed by the user's reference and revised portfolio.

## Run locally

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite. For a production build, run `npm run build`; Vite writes the static website to `dist/`. Run `npm run preview` to serve that build locally.

## Update content

Edit `src/content.json` for resume details, contact information, project descriptions, image captions, and filters. Images are stored in `public/assets/`. Each image's source is recorded in `.impeccable/asset-sources.json` and its adjacent JSON sidecar. Use original supplied work; the PDF's generic project examples were deliberately excluded.

The downloadable resume is `public/ali-domingo-resume.pdf`. After changing resume content, regenerate it with `python scripts/create-resume.py` using a Python environment with ReportLab installed, then inspect both pages before release. Website builds use the checked-in PDF and do not require Python.

## Behavior

- Category filters narrow the work collections.
- Project links use hash routes such as `#project/paburrito`, which work on static hosting without rewrite rules.
- Experience and leadership sections expand to show the supplied descriptions.
- Mobile navigation supports keyboard operation and Escape to close.
- Motion respects the device's reduced-motion preference.
- Email, telephone, LinkedIn, and the resume download use real destinations; there is no form submission service.

Hosting remains undecided. The local build is ready for static deployment; no site has been published by this project.
