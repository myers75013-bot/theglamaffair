# The Glam Affair Luxury

Editorial affiliate site for medical-grade facial skincare and aesthetic treatments.

## Affiliate links

All products and outbound URLs live in `src/data/affiliates.ts`. Treatment booking links live in `src/data/treatments.ts`.

- Leave `affiliateUrl` blank to send visitors to the official brand or clinic page.
- After a program approves you, paste the full https tracking URL into `affiliateUrl` for that item.
- Keep `officialUrl` filled in as the fallback.

## Find Nearby

Every product card, treatment card, and regimen recommendation can open a Find Nearby drawer. Search uses the browser Geolocation API, Zippopotam.us for U.S. ZIP codes, OpenStreetMap Nominatim for city lookup, and the OpenStreetMap Overpass API for nearby clinics. No paid map keys are required. If live clinic search is thin or unavailable, the drawer still offers a Google Maps search and the brand’s official locator when one exists.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
