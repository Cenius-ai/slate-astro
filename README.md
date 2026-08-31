# Slate — Astro learning platform reference implementation

Clone it. Run it. Own it. **Slate** is a complete, Apache-2.0-licensed learning platform in Astro — full source, demo data included. A tutorials video/media library built with Astro and TypeScript, featuring YouTube-embedded playlists, light/dark mode, and a polished responsive UI. Self-host Slate on your own infrastructure, or open it on [cenius.ai](https://cenius.ai/marketplace/p/slate-2?ref=gh&utm_campaign=slate-astro) to request changes and get a Slate fresh build.


[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE) ![Stack](https://img.shields.io/badge/Stack-Astro-3b82f6) [![Built with cenius.ai](https://img.shields.io/badge/Built%20with-cenius.ai-8b5cf6)](https://cenius.ai)

[![Open in cenius.ai](https://img.shields.io/badge/▶%20Open%20%26%20edit%20in-cenius.ai-8b5cf6?style=for-the-badge)](https://cenius.ai/marketplace/p/slate-2?ref=gh&utm_campaign=slate-astro)

> **▶ [Open & edit in cenius.ai](https://cenius.ai/marketplace/p/slate-2?ref=gh&utm_campaign=slate-astro)** — one click to an editable workspace: describe changes in plain English, get an instant preview, one-click deploy and host. Modifications made on the platform come with full rebrand & relicense rights.

_Local clone? See [Quick start](#quick-start) below. cenius.ai is the zero-setup path._

## Demo

![Slate demo — learning platform built with Astro](.github/media/hero.gif)

▶ **[Watch the full demo video](https://cenius.ai/marketplace/p/slate-2?ref=gh&utm_campaign=slate-astro)** — the complete walkthrough, playing on the project's cenius.ai page · [MP4 file](.github/media/demo.mp4)

## Screenshots

<img src=".github/media/shot-1.png" width="32%" alt="Slate learning platform screenshot 1"/> <img src=".github/media/shot-2.png" width="32%" alt="Slate learning platform screenshot 2"/> <img src=".github/media/shot-3.png" width="32%" alt="Slate learning platform screenshot 3"/>

## Usage guide

### Homepage

The landing page at `/` shows featured playlists in a responsive grid. Click any playlist card to view its detail page, or click "View all" to see the full collection.

### Browsing playlists

Visit `/playlists` to see all available playlists in a responsive grid. Use the search bar at the top to filter by title or description — filtering works client-side with no page reload.

### Viewing a playlist

Each playlist page at `/playlists/{slug}` shows:

- Playlist cover image and metadata (description, video count)
- Numbered list of videos with embedded YouTube players

### Theme toggle

Click the sun/moon icon in the header to switch between light and dark mode. Your preference is saved to `localStorage` and persists across visits.

### Static API

The site generates static JSON endpoints during build:

| Endpoint                              | Description              |
|---------------------------------------|--------------------------|
| `/api/playlists.json`                 | All playlists            |
| `/api/playlists/featured.json`        | Featured playlists only  |
| `/api/playlists/{slug}.json`          | Single playlist by slug  |

These are plain JSON files in the `dist/api/` directory after a production build.

### Keyboard navigation

- **Tab** — move focus between interactive elements
- **Enter / Space** — activate buttons and links
- All interactive elements have visible focus indicators.

_Full guide: [`USAGE.md`](USAGE.md)_

## Features

- Browse Playlists
- Playlist Detail
- Video Playback
- Light/Dark Mode
- Responsive UI
- Search/Filter Playlists
- Featured Homepage

## Quick start

```bash
./install.sh   # installs dependencies + seeds demo data
```

See [`INSTALL.md`](INSTALL.md) for full setup and usage instructions.

## Architecture

A self-contained Astro project (44 files): top-level directories include `public/`, `src/`. Dependency management and data seeding are both handled by `./install.sh` — run it once, then start the server. For environment-specific setup, see [`INSTALL.md`](INSTALL.md).

## FAQ

### How do I run Slate on my own server?

It runs entirely on your own machine. Clone, run `./install.sh`, and follow [`INSTALL.md`](INSTALL.md) — the whole stack is in this repo, no external dependencies required.

### Is there a no-code way to modify Slate?

Open it on [cenius.ai](https://cenius.ai/marketplace/p/slate-2?ref=gh&utm_campaign=slate-astro) and describe the changes you want in plain English — the platform modifies the app and gives you a new, downloadable build.

### What technologies are in Slate's stack?

The app is built with Astro. What you see in this repo is the full production source, demo data included. Highlights include video Playback.

### What license does Slate use?

Yes — it ships under the Apache-2.0 license, which permits commercial use, modification and redistribution. The full text is in [LICENSE](LICENSE).

### How do I make Slate my own brand?

Yes. The MIT license lets you remove the original branding and ship under your own name. For a guided approach, [remix it on cenius.ai](https://cenius.ai/marketplace/p/slate-2?ref=gh&utm_campaign=slate-astro): you get a fresh build with full rebrand and relicense rights.

## License & rebranding

Released under the [Apache License 2.0](LICENSE) (© 2026 Cenius AI) — free for personal and commercial use. The Cenius name/logo are trademarks (see NOTICE).

**Need a customized version?** [Remix this app on cenius.ai](https://cenius.ai/marketplace/p/slate-2?ref=gh&utm_campaign=slate-astro) — modifications made on the platform come with **full rebrand & relicense rights** over your derivative.

## Built with cenius.ai

This entire application — code, design, seeded demo data — was generated on **[cenius.ai](https://cenius.ai)** from a plain-English description.

- 🚀 [Build your own app on cenius.ai](https://cenius.ai)
- 🎛️ [Remix Slate on the marketplace](https://cenius.ai/marketplace/p/slate-2?ref=gh&utm_campaign=slate-astro) — open it in a workspace, prompt for changes, and ship your own version.

More open-source apps: [the Cenius-ai catalog](https://github.com/Cenius-ai) · [showcase index](https://github.com/Cenius-ai/showcase)
