# NL-Portfolio

Personal portfolio built with Astro, React, and Tailwind, featuring a dark minimal aesthetic with color accents on hover.

## Stack

- Astro
- React
- Tailwind CSS
- Three.js
- GSAP

## Requirements

- Node.js 20+
- npm

## Installation

```bash
git clone https://github.com/nicolasloto/NL-Portfolio.git
cd NL-Portfolio
npm install
```

## Development

```bash
npm run dev
```

Local app runs at `http://localhost:4321`.

## Languages

The sun/moon toggle switches between dark (emerald accents) and light
(monochrome) palettes. The first visit follows the system color scheme; a
manual choice persists as `portfolio-theme`. Project images keep their colors.

The EN / ES selector uses the browser's preferred language on the first visit
(Spanish for `es-*`, English otherwise). A manual choice is saved in
`localStorage` as `portfolio-language` and persists across pages and visits.
If storage is unavailable, switching still works for the current page.

Translations live in `src/i18n/translations.ts`, keyed by the original English
copy. Update the dictionary whenever visible copy or accessible labels change.
Brand names and technology names remain unchanged. Without JavaScript, the
static English content remains available.

Run language checks with `node --test tests/language.test.mjs`.

## Production build

Project screenshots are managed in `src/data/project.ts`. `ProjectThumbnail`
generates a lightweight card image and a larger WebP preview loaded on demand.
Click a thumbnail to open the accessible viewer; use Enlarge to scroll through
vertical captures, Escape to close, or the external-link icon to open the image alone.

```bash
npm run build
npm run preview
```

## Contact Form

The Astro form posts directly to Formspree. Its existing JavaScript handles
validation and bilingual feedback. The HTML form also works without JavaScript.

Verify the notification recipient in the Formspree dashboard, then submit a
test from the preview deployment and check the dashboard and inbox.

## Deploy

Import the repository into Vercel and deploy the Astro site.
