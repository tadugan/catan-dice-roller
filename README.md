# Catan Dice Roller

A mobile-first dice roller for Catan and the Cities & Knights expansion. Every roll is recorded per game save (persisted in localStorage), and a statistics screen charts the actual distributions against the statistical expectation — so the table can see whether the dice are really being unfair.

## Features

- Game saves for base Catan (red + yellow dice) or Cities & Knights (adds the progress die: 3 barbarian sides, 1 yellow, 1 green, 1 blue)
- One-tap rolling with die faces, the resource number (red + yellow), and the progress value (progress color + red die)
- Statistics screen: resource number distribution (2–12) and progress value distribution (yellow/green/blue × 1–6) with expected-value overlays, plus a barbarian roll counter

## Development

```sh
npm install
npm run dev      # dev server on port 3000
npm test         # vitest unit tests
npm run check    # biome lint + format check
npm run build    # production build
```

## Deployment

Pushed to `main`, the GitHub Actions workflow in `.github/workflows/deploy.yml` builds the app and deploys it to GitHub Pages (served from `/catan-dice-roller/`). In the repo settings, set Pages → Source to "GitHub Actions".
