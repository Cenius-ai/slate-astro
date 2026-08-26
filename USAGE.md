# Usage Guide

## Homepage

The landing page at `/` shows featured playlists in a responsive grid. Click any playlist card to view its detail page, or click "View all" to see the full collection.

## Browsing playlists

Visit `/playlists` to see all available playlists in a responsive grid. Use the search bar at the top to filter by title or description — filtering works client-side with no page reload.

## Viewing a playlist

Each playlist page at `/playlists/{slug}` shows:

- Playlist cover image and metadata (description, video count)
- Numbered list of videos with embedded YouTube players

## Theme toggle

Click the sun/moon icon in the header to switch between light and dark mode. Your preference is saved to `localStorage` and persists across visits.

## Static API

The site generates static JSON endpoints during build:

| Endpoint                              | Description              |
|---------------------------------------|--------------------------|
| `/api/playlists.json`                 | All playlists            |
| `/api/playlists/featured.json`        | Featured playlists only  |
| `/api/playlists/{slug}.json`          | Single playlist by slug  |

These are plain JSON files in the `dist/api/` directory after a production build.

## Keyboard navigation

- **Tab** — move focus between interactive elements
- **Enter / Space** — activate buttons and links
- All interactive elements have visible focus indicators.
