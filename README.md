# Chibits

**Tiny characters. Big personality.** · [Try the live playground](https://chibits.vercel.app/)

![Chibits — Tiny characters. Big personality. Animated mascots for React. A nine-frame sheet shows the logo winking and smiling. Install with npx skills add nmrisrl11/chibits.](apps/playground/src/app/opengraph-image.png)

Chibits turns a description or reference into animated WebP sprites for React. Ask Codex to create and integrate a mascot in one pass, or approve the character, poses and animation separately. Both workflows include an offline preview.

[Contributing](CONTRIBUTING.md) · [Quick start](docs/getting-started.md) · [React API](docs/component-api.md) · [Create a mascot](docs/creating-mascots.md) · [Sprite format](docs/sprite-specification.md) · [Analytics](docs/analytics.md) · [Licensing](ARTWORK.md)

<details>
<summary>From photo to Chibit</summary>

|                                           AI-generated reference                                            |                                                    Chibi design                                                    |                                              Wave                                               |
| :---------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------: |
| <img src="examples/mascots/reference/photo.webp" width="160" alt="Lina in a mustard beanie and red jacket"> | <img src="examples/mascots/reference/character.webp" width="160" alt="Lina as a smiling chibi in the same outfit"> | <img src="docs/images/lina-wave.webp" width="160" alt="Lina raising her hand and waving twice"> |

Attach your own image to Codex. [See the reference workflow and sample prompt](docs/creating-mascots.md#from-photo-to-chibit).

</details>

## Install the Codex skill

From your React project, install for **this project only**. Add `-g` for all projects on your account. See [setup and workflow options](docs/creating-mascots.md).

```sh
npx skills add nmrisrl11/chibits --skill chibits -a codex -y
```

Start a new Codex chat in the app. The playground’s **Use the Codex skill** guide has separate controls for installation scope and workflow. You can switch workflows without reinstalling. [New to Codex?](docs/creating-mascots.md#first-time-using-codex) · [Troubleshooting](docs/creating-mascots.md#troubleshooting) · [Update Chibits](docs/creating-mascots.md#update-chibits)

Open any gallery animation and expand **Sample Codex prompt** to copy a starting point for your own character and movement.

## Try the playground

Use Node.js 24 and npm from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the address printed by Next.js. Choose from 66 animations across eleven collections. Each has six sheets.

| Character   | Animations                                                                |
| ----------- | ------------------------------------------------------------------------- |
| Chibi & Bit | Hello, Idle, Thinking, Creating, Alive!, Oops                             |
| Nomer       | Wave, Celebrate, Offline, Lookout, Sleep, Empty                           |
| Tala        | Sowing, Watering, Repotting, Pruning, Harvesting, Wheelbarrow             |
| Tibo        | Limit reached, Waiting, Almost there, Reset, Token drop, Restored         |
| Dog         | Paw wave, Head tilt, Fetch, Beg, Shake off, Nap                           |
| Cat         | Yarn chase, Stretch, Groom, Pounce, Knead, Doze                           |
| Byte        | 404 Not found, 403 Forbidden, 500 Server error, Loading, Error, Success   |
| Mochi       | Empty cart, Order placed, Processing, Shipping, Delivered, Payment failed |
| Sprout      | Welcome, Empty state, In progress, Achievement, Reminder, Streak lost     |
| Codi        | Typing, Debugging, Building, Tests passed, Build failed, Deploying        |
| Claudie     | Thinking, Writing, Reading, Idea, Confused, Celebrating                   |

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/mascot-preview.webp">
  <img src="docs/images/mascot-preview.gif" width="840" alt="Nomer waves, Tala waters two seedlings and Dog waves a paw.">
</picture>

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

For a complete result in one pass, start a new Codex session in the target app and try this prompt.

> $chibits Create a tiny forest courier, animate a wave, run and delivery, then integrate all three into this React app in one pass. Include an offline preview.

For design approval before animation, try this instead.

> $chibits Create a rooftop gardener from my reference. Show me the character first, then make a watering pose for approval. Keep the boots and flowerpot steady. Preview the loop at 128px before integrating it.

The skill uses image generation for artwork and Node.js with Sharp for processing. Its [offline review](skills/chibits/references/tools.md) works without the Next.js server.

Adding a pose to an existing mascot? Try [the Offline and Empty prompt](docs/creating-mascots.md#add-poses-to-an-existing-character) or see [continuing a character in React or Next.js](skills/chibits/references/existing-apps.md).

See [R2 sprite sheets](docs/getting-started.md#r2-sprite-sheets) for single-file uploads, dry runs and public verification.

## Development scripts

| Command                               | Purpose                                                    |
| ------------------------------------- | ---------------------------------------------------------- |
| `npm run dev`                         | Start the playground                                       |
| `npm run format`                      | Apply Oxfmt and blank-line rules                           |
| `npm run format:check`                | Check formatting without writing                           |
| `npm run lint:all`                    | Check source and Tailwind classes                          |
| `npm run typecheck`                   | Generate route types and check TypeScript                  |
| `npm run test:skill`                  | Test the skill, gallery sheets and copied React components |
| `npm run test:discovery -- <project>` | Check project-only Codex discovery without a global copy   |
| `npm run build:vercel`                | Build and measure the linked production artifact locally   |
| `npm run build`                       | Build a static preview with local sheets                   |
| `npm run brand`                       | Regenerate the project’s icons, wordmarks and social image |

The six CI checks run without deployment credentials. See [Git hooks and CI](docs/getting-started.md#git-hooks-and-ci) for parallel checks and production deployment setup. Run `npm run hooks:install` to restore local hooks. See [development setup](docs/getting-started.md) for optional agent skills and local files.

## License

The original source code, documentation and [Codex skill](skills/chibits/LICENSE) are [MIT licensed](LICENSE). **Character artwork and branding are reserved.** Downloading a sheet or copying its component does not grant permission to reuse the artwork. See [artwork and brand terms](ARTWORK.md).
