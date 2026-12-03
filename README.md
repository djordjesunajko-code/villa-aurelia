# Villa Aurelia

A fictional boutique hotel on Lake Como, built as a luxury hospitality portfolio project. The site includes four accommodations, a seasonal restaurant menu, spa and excursion pages, an illustrated estate explorer, fullscreen galleries, and a simulated reservation from date selection through confirmation.

[Desktop homepage](docs/screenshots/home-desktop.webp) · [Mobile homepage](docs/screenshots/home-mobile.webp) · [Mobile reservation review](docs/screenshots/reservation-mobile.webp)

[Full desktop page](docs/screenshots/full-desktop.webp) · [Full mobile page](docs/screenshots/full-mobile.webp)

## Local development

Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

React and TypeScript power the site. Vite produces the static build, React Router serves the routes, Motion handles transitions, and Lucide supplies interface icons. Fonts and photographs are served locally. The site has no backend or runtime API dependencies.

## Reservations

Availability is simulated. The form checks the date order and total room occupancy, counts calendar nights, and adds each selected experience once per reservation. Rates are in euros. A browser-local confirmation reference is created after review. The guest can cancel the demonstration or start again. The form uses no personal information or payment details, and refreshing or leaving the page clears the reservation.

## Static deployment

Run `npm ci` for dependencies and `npm run build` for production. Publish the entire **dist** directory. The build includes HTML entry files and Open Graph metadata for every route, along with a 404 page.

- **Cloudflare Pages or Netlify** · Connect this repository, set `npm run build` as the build command and `dist` as the output directory. Set `VILLA_SITE_URL` to the deployed origin to generate absolute social images, canonical URLs and a sitemap.
- **GitHub Pages** · Set Pages to GitHub Actions and upload `dist` as the Pages artifact. For a project site under `/villa-aurelia/`, build with the commands below. Adjust the origin if you use a custom domain.

```sh
npm ci
VITE_BASE_PATH=/villa-aurelia/ VILLA_SITE_URL=https://djordjesunajko-code.github.io npm run build
```

## Browser verification

Build first, then install a browser and run the Playwright suite.

```sh
npx playwright install chromium
npm test
```

The suite covers horizontal overflow and image loads at 390, 430, 768, 1440 and 1920 px. It also checks direct routes and metadata, mobile navigation, estate markers, FAQ disclosures, gallery filtering and keyboard controls, reservation validation and pricing, edit/cancel flows, and axe checks on the homepage and booking page.

Cloud verification passed TypeScript, the root production build, the GitHub Pages subpath metadata check, and all 11 Chromium tests. WebKit verification was blocked by the Cloud environment’s browser-download restrictions.

Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use a preinstalled Chromium. Set `PLAYWRIGHT_CAPTURE=1` to save new review images in `.review/`. For the optional iPhone-profile run, install WebKit and run `PLAYWRIGHT_TEST_WEBKIT=1 npm test -- --project=webkit`.

## Photography and design research

[Asset provenance and font licenses](docs/ASSETS.md)

The design draws on UI/UX Pro Max queries for boutique hospitality, editorial typography, luxury palettes, inline validation, modal keyboard focus, reduced motion and image performance. The brief’s palette and type pairing set the visual direction. The estate, its imagery and its information are fictional.
