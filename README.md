# Call for Book Chapters — Artificial Intelligence for Securing 5G and Beyond

Standalone React + TypeScript + Vite + Tailwind single-page app.

## Run
```bash
npm install
npm run dev      # local dev server
npm run build    # outputs static site to dist/
npm run preview  # serve the production build locally
```

## Edit content
Everything (title, deadlines, topics, editors, rules) lives in `src/data/call.ts`.
- Deadlines drive the status badge, countdown and submit button automatically
  (open → full-chapter phase → closed).
- To show a "Download Poster" button, put a PDF in `public/` and set `posterUrl` in `src/data/call.ts`.
- To use real publisher logos, replace the `<Mark>` elements in `src/App.tsx` with `<img>` tags.

## Deploy
`dist/` is a plain static site. Upload to Netlify, Vercel, Cloudflare Pages, GitHub Pages or any web server.
No server-side routing is needed (single page, hash anchors only).
