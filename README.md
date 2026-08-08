# Flame House restaurant website

Restaurant-specific content lives in `app/data/restaurant.ts`. Update that one file to reuse the website for another restaurant.

Replace `public/menu.pdf` with the restaurant's final PDF menu. A small valid placeholder PDF is included so the embedded viewer, download button, QR experience, and new-tab fallback all work before the menu is ready.

Food placeholders are local files in `public/images/`. To switch to client-owned photography, replace those files or update their paths in `app/data/restaurant.ts`.

## Run locally

```bash
npm install
npm run dev
```
