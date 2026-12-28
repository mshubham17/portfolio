# Shubham Mehta: portfolio

Vite + React 19 + Tailwind CSS v4. No animation library: reveals use one IntersectionObserver,
the cursor and starfield each use a single `requestAnimationFrame` loop, and all motion respects
`prefers-reduced-motion`.

```
npm install
npm run dev      # local
npm run build    # outputs dist/
```

## Where things live
- `src/data.js`: **all content** (profile, about, experience, projects, stack, "currently exploring").
- `src/sections/`: one file per page section (Hero, About, Projects, WorkLog, Contact, Footer).
- `src/components/`: Header (nav + mobile menu + theme toggle), IssReadout (live ISS panel),
  Cursor, Sky (night-theme starfield), Altitude (scroll "altitude" readout), shared `ui.jsx`.
- `src/index.css`: design tokens for the night and day themes, type, and motion.
- `public/og.png`: social preview image (a screenshot of the hero).

## Notes
- Theme: night by default, day if the OS prefers light; the toggle choice is saved in localStorage.
- The hero ISS panel calls the public `api.wheretheiss.at` API from the browser every 6 s while the tab is visible.
- Contact form posts to Web3Forms; set `VITE_WEB3FORMS_KEY` (see `.env.example`). Without it the form tells visitors to email instead.

## TODO
- [ ] Soil Sentry's repo (`mshubham17/soil-sentry-system`) isn't public. Add the correct URL in `src/data.js`, or leave it as "Source not public".
