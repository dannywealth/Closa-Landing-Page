# Closa: GPS-powered roadside and emergency assistance (prototype)

A landing page with a working help finder. It is built with React, TypeScript, Tailwind CSS v4, Vite and Leaflet.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## What is real and what is a demo

| Feature | Status |
| --- | --- |
| Browser geolocation (asks permission, handles denial, timeout and missing support) | **Real** |
| Reverse geocoding and address or landmark search (Nominatim, prefers Nigerian results) | **Real** |
| Interactive map (Leaflet + OpenStreetMap tiles) | **Real** |
| Nearby places by category, distance and 24/7 hours (OpenStreetMap Overpass API, closest first) | **Real data**, community-mapped, **not verified** |
| Estimated arrival time | Estimate from straight-line distance and an assumed speed |
| Provider verification, ratings, live availability | **Not built.** The page shows "Not yet verified", "No reviews yet" and "call ahead" |
| Assistance requests and partner sign-ups | Saved to `localStorage` only. **Not sent to anyone** |
| Demo providers | Only when the user taps "Preview with demo data" after live data fails. Every one is labelled "Demo" |
| Live tracking and dispatch | Not built |
| Testimonials | Clearly labelled placeholders |

## Going to production

- **Map data:** public Overpass and Nominatim servers are rate-limited, and can block or fail for some networks. Host your own, or use Google Places or Mapbox, through `VITE_OVERPASS_URL`, `VITE_NOMINATIM_URL` and `VITE_TILE_URL` (see `.env.example`).
- **Backend:** connect Supabase (or similar) with tables for `providers` (with PostGIS for proximity queries), `users` and `service_requests`. Then replace `src/lib/requests.ts`. The request modal stops showing the prototype notice once `VITE_SUPABASE_URL` is set.
- **Keys:** keep all keys in `.env.local`. It is git-ignored.

## Structure

- `src/lib/finder.tsx`: shared state for location, filters and results
- `src/lib/osm.ts`: Overpass and Nominatim client, with fallback across mirrors
- `src/lib/categories.ts`: the service categories and their map tags
- `src/components/*`: the page sections

Photos are from Unsplash. Map data © OpenStreetMap contributors.
