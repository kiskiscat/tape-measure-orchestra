# Tape Measure Orchestra

Tap a short phrase and hear how tightly it fits the beat.

[Open the live demo](https://kiskiscat.github.io/tape-measure-orchestra/)

![Tape Measure Orchestra running in Chromium](docs/preview.png)

## Record a rhythm

Tap a short phrase using the button or Space. Inspect early and late beats, then listen to the original and aligned versions in turn.

## Run locally

Tested with Node.js 26.12 and pnpm 12.15. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local app](http://127.0.0.1:5316/). The app runs locally in the browser. The repository includes its visual assets.

## How it works

The median gap between successive taps estimates one beat. Every tap is compared with its intended beat on a uniform grid starting at the first tap. Start with [src/rhythm.ts](src/rhythm.ts).

## Checks

Timing tests include a late beat and repeated timestamps. The browser records with Space and plays both versions. Playwright runs the scenario at desktop width and at 375 pixels. Stop the development server before the browser check so its port is available.

```sh
pnpm lint
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

`pnpm build` includes strict TypeScript checking. Individual component checks are in [tests](tests), and the browser journey is in [e2e/session.spec.ts](e2e/session.spec.ts).

## Scope

Each tap represents one beat. Rests or deliberate changes of tempo are interpreted as timing differences.

Vue 3 · Vite · TypeScript. The heading typeface is Space Mono, distributed locally under the [SIL Open Font License](public/fonts/OFL.txt). Code style follows selected naming and typing conventions from the [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html).
