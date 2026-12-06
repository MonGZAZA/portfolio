# Kirati Pothidang’s Portfolio

An English and Thai portfolio covering my computer engineering projects, research, and awards. It includes the VisionAlign eye-tracking case study, my IEEE paper on estimating rice paddy moisture from color, and the MoistureMate mobile app that grew out of that research.

[Visit the portfolio](https://mongzaza.github.io/)

[MoistureMate app source](https://github.com/MonGZAZA/finding-rice-moisture-with-picture-a-moblie-phone-adaptation-)

## Run locally

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist/`. Run `npm run preview` to check the production build locally. The build generates separate HTML pages for the main sections and project case studies.

## Edit the site

- `src/data/portfolio.json` contains profile, project, timeline, award, and skill data.
- `src/js/projects.js` contains the case-study layouts and their galleries.
- `src/js/thai.js` contains Thai translations.
- `src/styles/` contains the site layout, themes, and motion styles.
- `public/media/` contains the images and documents served by the site.

## Publish updates

GitHub Pages serves the generated site from the root of the [publishing repository](https://github.com/MonGZAZA/mongzaza.github.io). Build from a clean source checkout, sync the contents of `dist/` to that repository’s `main` branch, keep the `.nojekyll` file, and push. The source repository is private.
