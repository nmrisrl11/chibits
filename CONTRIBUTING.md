# Contributing to Chibits

Use Node.js 24 and run `npm ci` at the root. [Local development](docs/getting-started.md) uses the sample sheets and needs no cloud credentials.

Keep the player React-only. Put playground controls in components/playground/controls and keep the inspector and skill guide lazy. Check keyboard navigation, both themes and reduced motion on a narrow screen.

Run `npm run format`, `npm run format:check`, `npm run lint:all`, `npm run typecheck`, `npm run test:skill` and `npm run build`. Include reproduction steps and screenshots for visual changes.

Submit original code under the [MIT license](LICENSE). Respect the [artwork terms](ARTWORK.md). Keep reference photos, generated drafts, credentials and deployment files out of contributions. Report sensitive issues privately to the maintainer.

## Before making the repository public

Verify the repository URL in apps/playground/src/lib/brand.json. Review history for credentials and private references, confirm distribution rights for every included image and audit optional skill sources. Test a fresh checkout without personal skills or cloud access. Keep deployment disabled until the production environment and main branch are protected.
