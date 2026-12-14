# Convival MUN 2026: landing page

Next.js (App Router) single landing page. No backend, no database.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

Where things live
- `app/page.js`: the page (hero, about, chambers, scoring, schedule, dates, safeguarding)
- `lib/data.js`: chamber details and the two-day schedule; edit content here
- `lib/mapPath.js`: world map traced to an SVG path (hero)
- `public/gavel.jpg`: gavel-hand cut-out (hero)
- `components/ScrollFX.js`: scroll-driven motion; `Loader.js`: intro counter
- `app/globals.css`: all styles

To do: exact conference dates, the final position-paper email, and a real registration link once registration opens.
