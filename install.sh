#!/usr/bin/env bash
set -euo pipefail

export CI=true
export npm_config_yes=true

echo "==> Installing Slate dependencies..."
npm install --no-audit --no-fund

echo ""
echo "==> Production build (astro build)..."
npm run build

echo ""
echo "==> Setup complete. Run 'npm run dev' to start the dev server."
echo "    The site will be available at http://localhost:4321"
