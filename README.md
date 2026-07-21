# goncar.co — portfolio

Single-page Astro portfolio for Gabriel González.

## Run it

```bash
npm install
npm run dev      # local dev at http://localhost:4321
npm run build    # static output in dist/
```

## How the app icons work

- The three iOS icons (1800Flowers, Edible, Sezzle) are fetched **at build
  time** from Apple's official iTunes Lookup API, so the artwork is always the
  real, current App Store icon. Rebuild the site and the icons refresh.
- Google Play has no public metadata API, so the Auction.com icon URL was
  captured from the live Play listing (see `src/lib/apps.ts`).
- If any fetch fails (offline build, rotated CDN URL), the tile degrades to a
  branded monogram — never a broken image.

## Before publishing

- Replace the `#` LinkedIn/GitHub placeholders in the footer of
  `src/pages/index.astro` with your real profile URLs.
- Content (roles, dates, impact numbers) comes straight from your CV brief —
  edit `src/lib/apps.ts` and the `otherRoles` array in `index.astro`.
