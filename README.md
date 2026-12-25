# Chibits

**Tiny characters. Big personality.**

![Chibits — Tiny characters. Big personality. Animated mascots for React. A nine-frame sheet shows the logo winking and smiling. Install with npx skills add nmrisrl11/chibits.](apps/playground/src/app/opengraph-image.png)

Chibits turns a character reference into animated WebP sprites for React. Design your character with the Codex skill, review the animation in a browser, then copy a single React component into your app.

[Contributing](CONTRIBUTING.md) · [Quick start](docs/getting-started.md) · [React API](docs/component-api.md) · [Create a mascot](docs/creating-mascots.md) · [Sprite format](docs/sprite-specification.md) · [Analytics](docs/analytics.md) · [Licensing](ARTWORK.md)

## Install the Codex skill

Run the command below and select Codex. For a local checkout, follow the [local installation guide](docs/creating-mascots.md).

```sh
npx skills add nmrisrl11/chibits
```

## Try the playground

Use Node.js 24 and npm from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the address printed by Next.js. Choose from 30 animations across five characters. Each has six sheets.

| Character | Animations                                                        |
| --------- | ----------------------------------------------------------------- |
| Nomer     | Wave, Celebrate, Offline, Lookout, Sleep, Empty                   |
| Tala      | Sowing, Watering, Repotting, Pruning, Harvesting, Wheelbarrow     |
| Tibo      | Limit reached, Waiting, Almost there, Reset, Token drop, Restored |
| Dog       | Paw wave, Head tilt, Fetch, Beg, Shake off, Nap                   |
| Cat       | Yarn chase, Stretch, Groom, Pounce, Knead, Doze                   |

![Tala’s gallery with six gardening animations and controls for speed, size and shadows](docs/images/tala-playground.webp)

Choose **Use the Codex skill** for installation, a starter prompt and React integration. Choose a card to pause playback, inspect individual frames or download its sheet for local review. Try **Harvesting** at half speed to see how a longer pause makes the final grin readable.

## Use a mascot in React

1. Open **Nomer → Wave** and choose **Copy component**. Save the code as `chibit.tsx`.
2. Provide your own matching WebP in `public/` at the path specified in the copied file. For a different grid, update the preset using the [sprite guide](docs/sprite-specification.md).
3. Render the default export. The copied component needs only React. It includes the timing, layout and shadow settings.

```tsx
import Chibit from "./chibit";

export default function Welcome() {
	return <Chibit label="Waving hello" size={128} speed={0.8} />;
}
```

For multiple actions, copy the [generic player](packages/chibit/src/chibit.tsx) once and pass it different animation objects. See the [working example](packages/chibit/examples/wave.tsx). There is no npm package to install.

## How it works

Each animation uses one transparent WebP grid. The player moves a background across equal cells in the order specified by the animation. Replaying the same drawing for different durations lets a character blink quickly and linger on a smile. Shadows are drawn separately in CSS. The player starts on a still frame when reduced motion is enabled.

| Part                                     | Purpose                                                          |
| ---------------------------------------- | ---------------------------------------------------------------- |
| [Playground](apps/playground)            | Next.js gallery, controls, frame inspector and component export  |
| [Chibit](packages/chibit)                | Portable React player with inline styles                         |
| [Chibits skill](skills/chibits/SKILL.md) | Character approval, pose design, WebP packing and offline review |

## Create your own character

Follow the [Codex setup guide](docs/creating-mascots.md), then try this prompt.

> $chibits Create a rooftop gardener from my reference. Show me the character first, then make a watering pose for approval. Keep the boots and flowerpot steady. Preview the loop at 128px before integrating it.

The skill uses image generation for artwork and Node.js with Sharp for processing. Its [offline review](skills/chibits/references/tools.md) works without the Next.js server.

See [R2 sprite sheets](docs/getting-started.md#r2-sprite-sheets) for single-file uploads, dry runs and public verification.

## Development scripts

| Command                | Purpose                                                    |
| ---------------------- | ---------------------------------------------------------- |
| `npm run dev`          | Start the playground                                       |
| `npm run format`       | Apply Oxfmt and blank-line rules                           |
| `npm run format:check` | Check formatting without writing                           |
| `npm run lint:all`     | Check source and Tailwind classes                          |
| `npm run typecheck`    | Generate route types and check TypeScript                  |
| `npm run test:skill`   | Test the skill, gallery sheets and copied React components |
| `npm run build:vercel` | Build and measure the linked production artifact locally   |
| `npm run build`        | Build a static preview with local sheets                   |
| `npm run brand`        | Regenerate the project’s icons, wordmarks and social image |

The six CI checks run without deployment credentials. See [Git hooks and CI](docs/getting-started.md#git-hooks-and-ci) for parallel checks and production deployment setup. Run `npm run hooks:install` to restore local hooks. See [development setup](docs/getting-started.md) for optional agent skills and local files.

## License

The original source code, documentation and [Codex skill](skills/chibits/LICENSE) are [MIT licensed](LICENSE). **Character artwork and branding are reserved.** Downloading a sheet or copying its component does not grant permission to reuse the artwork. See [artwork and brand terms](ARTWORK.md).
