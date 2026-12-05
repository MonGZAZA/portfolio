# Portfolio Architecture

A modular, data-driven **Dark & Modern** software portfolio powered by **Vite** and **CSS Scroll-Driven Animations** (with automatic `IntersectionObserver` fallbacks).

## Structure

- `index.html` — Semantic HTML5 shell, `<meta name="color-scheme" content="dark">`, scroll-progress bar, ambient parallax layers
- `src/data/portfolio.json` — **Single source of truth** for all content (profile, bio, projects, experience, skills, social links)
- `src/styles/` — Layered CSS architecture (`@layer reset, base, theme, components, utilities`)
  - `tokens.css` — Color, typography, spacing, and motion tokens
  - `animations.css` — Native `animation-timeline: scroll()` / `view()` effects + `prefers-reduced-motion` support
  - `components.css` — Hero, Bento project cards with pointer spotlight, timeline, and contact box
- `src/js/` — Modular DOM renderer (`render.js`), scroll fallback & active nav (`scroll-effects.js`), and interactive UI (`interactions.js`)

## Commands

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Output static production bundle to dist/
```

## Deploying (Free)

- **Vercel / Netlify / Cloudflare Pages:** Connect your GitHub repo — build command `npm run build`, output directory `dist`.
- **Custom Domain:** Point an `A` / `CNAME` record (via Cloudflare, Porkbun, or Namecheap) to your host.

## Rendering and accessibility

The Vite HTML transform renders portfolio content into the production HTML using the same renderer as the browser. Content remains readable without JavaScript; JavaScript adds filters, navigation state, and motion. Content and curated media are maintained in `src/data/portfolio.json`.

Awards use a static responsive list with no duplicated entries. Year filters refer to chapter start years, with a live result count. Three featured projects expand to show existing timeline context and link to their chronological chapter. Mobile navigation supports Escape and closes when switching to desktop width. Reduced-motion preferences disable decorative animation.

Curated resources from the supplied certificate archive are copied to `public/media`, with original source filenames recorded in `src/data/resource-sources.json`. Images are optimized WebP files with lazy loading, descriptions, captions, and links to full images or PDF documents. The rice project includes evaluation context from the supplied camera-ready paper, separately from mobile app claims. Certificate issue dates are labeled separately from event years. The seven-medal chronology still needs confirmation from the owner.
