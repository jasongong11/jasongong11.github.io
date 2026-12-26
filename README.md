# Xuanjun (Jason) Gong: personal website

Source for [www.xuanjungong.com](https://www.xuanjungong.com), built with [Astro](https://astro.build) and served by GitHub Pages.

## Updating the site

| To change | Edit |
|---|---|
| Publications | `src/data/papers.bib` (instructions at the top), PDFs in `public/assets/pdf/` |
| Paper figures | `src/data/figures.ts`, images in `src/assets/figures/` |
| Research themes and their pages | `src/data/themes.ts` |
| Portrait | `src/assets/portrait.jpg` |
| Courses | `src/data/teaching.yml` |
| CV | `src/data/cv.yml`, and the PDF `public/assets/pdf/Resume-Xuanjun_Gong.pdf` |
| Contact details, profile links | `src/data/site.ts` |
| Colors and fonts | `src/styles/global.css` |

Pushing to `master` publishes the site.

## Running it locally

Needs Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

`npm run check` finds type errors. `npm run build` writes the finished site to `dist/`.
