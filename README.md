# cioThe_Chef — tasting table front-end (React + Vite)

## Run
```
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Images and video in /public
- `background.jpg`            : your page background
- `table_with_food_4K.png`    : the 3840x3840 table with the 6 dishes (fallback image)
`table_with_food_2400.webp` (included) is what browsers load first, to keep the page fast.
- The Room page now ships with Unsplash room photos (`public/images/room-1.jpg` … `room-8.jpg`), an Unsplash video poster (`public/images/ambience-poster.jpg`), and a silent Pexels MP4 loop (`public/videos/ambience.mp4`). See `public/images/CREDITS.txt` and `public/videos/CREDITS.txt`.
- The Menu page now ships with 18 representative dish photos in `public/images/dishes/<id>.jpg` (1200x800 JPEG), sourced from Unsplash and Pexels. See `public/images/CREDITS.txt`. Replace them with the restaurant's real dish photography when available.
- The About page now ships with three story/chef photos (`public/images/about-chef.jpg`, `about-kitchen.jpg`, `about-chef-portrait.jpg`) and six square social tiles (`public/images/social/1.jpg` … `6.jpg`), sourced from Unsplash. See `public/images/CREDITS.txt`.

## Where things are
- `src/data/courses.js`  : the 6 courses (EN/FR texts, price, chef, wine, 4 options). Chefs, wines, prices and options are PLACEHOLDERS (see the TODO at the top).
- `src/config.js`        : every tunable number (rotation smoothness, wheel/drag sensitivity, zoom, price deltas, geometry).
- `src/hooks/useTurntable.js` : the Lazy Susan engine (wheel, drag, keyboard, snapping, no overshoot).
- `src/styles/`          : tokens (colours, fonts, dark/light), base, layout (table on the right, text on the left).
- `src/i18n/`            : EN/FR dictionary.

## Controls
Mouse wheel / drag / arrow keys / "Scroll or drag" button turn the table. Click the dish in front of the text to open the detail view (Esc or "Back to the table" to leave).
The "Book the tasting menu" and "Order Now" buttons show a notice for now: connect them to your booking/ordering flow.

## Hosting, SEO and TODOs
- `public/_redirects` provides the Netlify SPA fallback (`/* /index.html 200`). On other hosts, configure the equivalent rewrite so deep links such as `/menu` serve `index.html`.
- This is a client-side rendered app: crawlers that do not run JavaScript see limited content. Prerendering or SSR is recommended later for production SEO.
- `public/robots.txt`, `public/sitemap.xml`, `src/hooks/usePageMeta.js` and `src/components/JsonLd.jsx` still use the placeholder domain `https://www.example.com`. Replace it before launch.
- Add the real `public/og-image.jpg` (social preview) and replace all PLACEHOLDER data/copy, including the legal and privacy pages (TODO: professional review).
- The cookie notice only stores a consent flag in `localStorage`; no tracker is loaded yet.

