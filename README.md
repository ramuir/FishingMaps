# FishingMaps

## What It Is
FishingMaps is a map-first fishing intelligence app built to help users quickly understand where to fish, how to access an area, and what current conditions matter.

The current experience centers on an interactive map with lake-specific intelligence, weather, water data, access overlays, and saved spots.

## What It Is Becoming
This project is growing toward a reusable fishing intelligence platform that can expand from one lake to many without changing the core workflow.

The long-term direction is a fast, practical decision-support tool that combines map context, local access, live conditions, and area-specific fishing insight in a simple interface.

## Current Product Shape
- Interactive map built with MapLibre, Vite, and TypeScript.
- Basemap and overlay controls.
- Trip intelligence carousel for weather, water, lake details, and saved spots.
- Access-point overlay for marinas, ramps, and resorts.
- Saved spots with quick navigation and editing.
- Lake-specific profile data, currently centered on Lake of the Ozarks.

## Product Priorities
- Keep the experience map-first, fast, and easy to read.
- Prefer practical decision support over feature sprawl.
- Build features so they can scale from one lake to broader regional coverage.
- Keep visual semantics clear, especially for markers, overlays, and condition data.

## Architecture
- Frontend app lives primarily in `src/main.ts` and `src/style.css`.
- Lake profile content is defined in `src/data/lakeProfiles.ts`.
- There is no backend currently; the app fetches third-party data directly.
- Saved spots persist in browser localStorage.

## Security And Safety
- Treat all external data as untrusted input.
- Never render unsanitized HTML from external payloads.
- Do not store secrets in client code, localStorage, or repo files.
- If protected APIs are needed later, move them behind a secure backend or proxy.

## Current Watchlist
- External POI providers can be unstable or rate-limited.
- Map interactions and popup behavior should remain stable while adding new layers and save flows.
- Bundle size is currently large enough to trigger a build warning and should be monitored over time.

## Development
- Install: `npm install`
- Dev server: `npm run dev`
- Build check: `npm run build`

## Automated Data Ingest
- Access points (ramps, marinas, resorts): `npm run ingest:access`
- Hotspot research candidates: `npm run ingest:hotspots`
- Both commands pull from OpenStreetMap Overpass and regenerate:
	- `src/data/generatedLakeAccessPoints.ts`
	- `src/data/generatedHotspotCandidates.ts`

Generated files are replaceable outputs. Keep manually curated guidance in source files and treat ingested coordinates as research inputs that still require lake-specific verification.
