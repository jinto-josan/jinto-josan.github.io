# jinto-josan.github.io

Personal Solution Architecture & Systems Engineering storefront built with **Astro 5** and **Tailwind CSS**.

## Features
- **Build-Time `@jmjlabs` Sync:** Automatically fetches all public repositories from `github.com/jmjlabs` (including live GitHub Pages demo links and `robo-*` hardware repositories) without exposing private repositories.
- **Editorial Paper / Charcoal Theme:** Subtle forest-emerald accents, dark/light toggle, and mobile-swipeable domain filters.
- **Field Notes & RSS:** Markdown-based architecture notes (`src/content/notes/`) with direct LinkedIn discussion links and `/rss.xml` feed.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & GitHub Pages Deployment

1. Push this repository to `github.com/jinto-josan/jinto-josan.github.io` (`main` branch).
2. In GitHub **Settings -> Pages -> Build and deployment**, set **Source** to **GitHub Actions**.
3. `.github/workflows/deploy.yml` runs automatically on push and every 6 hours to sync new public `@jmjlabs` repositories.
