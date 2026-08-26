# Installation

## 1. Prerequisites

- **Node.js** 20 or later
- **npm** (included with Node.js)

## 2. Get the Code

Clone or download the project source.

## 3. Install Dependencies

```bash
npm install
```

## 4. Environment Variables

The dev server reads `PORT` from the environment (defaults to `4321`).

- Copy `.env.example` to `.env`
- Set `PORT` if you need a different port (e.g., `PORT=3000`)

## 5. Start Development Server

```bash
npm run dev
```

Opens at [http://localhost:4321](http://localhost:4321) (or the port you configured).

## 6. Production Build

```bash
npm run build
```

Output is written to the `dist/` directory.

To preview the built site locally:

```bash
npm run preview
```

## 7. Troubleshooting

- **Port already in use** – Set a different `PORT` in `.env` or inline: `PORT=3000 npm run dev`.
- **Old Node.js version** – Ensure you are running Node.js 20 or later. Check with `node --version`.
- **TypeScript errors** – The project targets TypeScript 5.5. If you see type errors, verify your `tsconfig.json` is present and contains `"moduleResolution": "bundler"` (Astro default).