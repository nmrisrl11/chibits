# Development setup

Use Node.js 24 and npm. Work from the repository root so npm resolves both workspaces.

```sh
npm ci
npm run dev
```

Open the local URL printed by Next.js. Use the character picker to switch between Nomer, Tala, Tibo, Dog, Cat, Chibi & Bit, Byte, Mochi, Sprout, Codi and Claudie. Open a card to inspect frames and copy its TSX. For the portable version see the [React API](component-api.md).

The header’s theme menu defaults to **System**. Choose **Light** or **Dark** to override your device preference. The playground saves the choice in local storage. Select **System** to follow device changes again.

## Preview status screens

With `npm run dev`, use the port printed by Next.js.

- [Loading](http://localhost:3000/?preview=loading) stays visible until you choose the home logo.
- [Error](http://localhost:3000/?preview=error) shows a sample reference. Try again returns to the playground.
- [Not found](http://localhost:3000/missing-page) uses the normal 404 route.

The first two render the real fallback components without delaying requests or throwing errors. Production ignores these parameters. Check both themes, narrow widths, keyboard focus and reduced motion.

## Project files

- [Gallery data](../apps/playground/src/data/animations.ts) defines the character collections. Match each public URL to a file under [mascots](../examples/mascots).
- Keep private references and revision folders in the ignored `.mascot/` directory. Keep secrets in local environment files. No API keys are needed to run the gallery.
- Commit both lockfiles. `package-lock.json` pins npm packages. `skills-lock.json` records public developer skills. Keep personal skill entries out of the shared lockfile. To restore the latter, run `npx skills install` at the root with access to their source repositories. See the [Skills CLI](https://github.com/vercel-labs/skills).
- Installed copies under `.agents/skills/` stay local. The authored [Chibits skill](../skills/chibits/SKILL.md) belongs in source control. The shared editor settings and recommended extensions are tracked.
- Run `npm run format` before the [verification commands](../README.md#development-scripts).

## Git hooks and CI

Run `npm ci` locally with lifecycle scripts enabled. Lefthook installs its hooks automatically. Run `npm run hooks:install` to reinstall them if needed.

- [Pre-commit](../lefthook.yml) uses staged paths to select Oxlint, Tailwind lint and formatting with spacing checks. Selected jobs check the working tree in parallel, so unfinished edits elsewhere can also fail a check. The hooks never rewrite or stage files.
- Pre-push runs type checking and the skill and gallery tests in parallel. The production build runs in CI to keep local pushes fast.
- [GitHub Actions](../.github/workflows/ci.yml) runs six independent jobs on pull requests targeting main, pushes to main and manual dispatch. Each runner uses Node.js 24 and caches npm downloads. One failing check leaves the others running. A newer run for the same event and ref cancels the older run.

### Enable production deployment

The six verification jobs need no project secrets. The build job exercises local samples. Production publishing requires the following settings.

| Location                                   | Setting                              | Value                                                                      |
| ------------------------------------------ | ------------------------------------ | -------------------------------------------------------------------------- |
| GitHub repository variable                 | `VERCEL_DEPLOY_ENABLED`              | Leave unset for checks only. Set to `true` to enable eligible main pushes. |
| GitHub environment secrets in `production` | `VERCEL_TOKEN`                       | A Vercel access token for the project team                                 |
| GitHub environment secrets in `production` | `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` | Copy `orgId` and `projectId` from the linked local `.vercel/project.json`  |
| Vercel Production only                     | `NEXT_PUBLIC_ASSETS_URL`             | `https://assets.nmrisrl.dev/chibits/v1`                                    |
| Cloudflare                                 | None in CI                           | Public reads use the existing R2 domain. Keep upload keys local.           |

1. Use the Chibits Vercel project with the Next.js preset, Root Directory `apps/playground` and access to workspace files outside that directory. The player and license live at repository level. [Vercel configuration](../apps/playground/vercel.json) disables duplicate Git deployments.
2. Create the GitHub `production` environment and configure the secrets above before enabling the repository variable.

Only a push to main that passes all six checks can deploy. Pull requests and manual runs always skip publication. The deployment job pulls production settings, builds with the pinned Vercel CLI and publishes that prebuilt output. Production settings stay off the verification runners and out of shared artifacts.

## Production assets and discovery

The [brand settings](../apps/playground/src/lib/brand.json) drive the metadata, manifest, structured data, status copy and logo generator. Run `npm run brand` after changing the name, repository or tagline. The [standalone SVG variants](brand) stay outside the deployed app. Local and preview builds request no indexing. Production lists only the homepage in the sitemap. Web Analytics accepts only the canonical production playground and discards query strings and fragments.

The [gallery](../apps/playground/src/data/animations.ts) exposes six sheets per character. Local development and preview builds read those files from [examples](../examples/mascots). The four extra Nomer sheets remain local references. Vercel production builds use [the asset URL helper](../apps/playground/src/lib/assets.ts) and exclude the sample directory. Keep brand icons, social metadata and the generated component text on the application origin.

## R2 sprite sheets

The first two Chibi & Bit and Nomer cards show AVIF stills while their animation sheets load in parallel. Run `node scripts/opening-frames.mjs` after changing Hello, Idle, Wave or Celebrate to regenerate those first frames. The player, inspector and downloads still use the complete animation sheets.

Production gallery cards use 192px cells. Chibi & Bit use AVIFs under `mascots/companion/display-*` with lossless alpha. The remaining cards use WebPs under `assets/chibits/v1/previews-192/`. The inspector, downloads, copied code and manifest use the original `mascots/` sheets. Set `NEXT_PUBLIC_ASSETS_URL=https://assets.nmrisrl.dev/chibits/v1` only in Vercel Production. Local builds and previews prerender the 66 gallery files, three reference images and companion AVIFs. Production emits no local sheets. Byte, Mochi, Sprout, Codi and Claudie use a linear preview resize with isolated alpha cleanup. Earlier immutable previews keep their original encoder settings.

Run commands from the repository root. The upload and sync commands read `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` and optional `R2_BUCKET_NAME=assets` from the shell or ignored root `.env.local`. Use credentials scoped to this bucket. Keep them out of Vercel and browser code. Public verification needs no credentials.

```sh
npm run assets:sync -- --dry-run
npm run assets:upload -- examples/mascots/nomer/wave.webp --dry-run
npm run assets:verify
npm run assets:sync -- --companion --dry-run
npm run assets:sync -- --companion
npm run assets:verify -- --companion
npm run assets:sync -- --previews --dry-run
npm run assets:sync -- --previews
npm run assets:verify -- --previews
npm run assets:sync -- --reference --dry-run
npm run assets:sync -- --reference
npm run assets:verify -- --reference
```

Review the keys before removing `--dry-run`. By default, sync selects only gallery entries. Use `--companion` for hero sheets, gallery stills and display AVIFs. The desktop hero uses a 320px photo and a full-grid AVIF wave. The guide uses the original WebPs. Use a new key or version prefix when replacing immutable artwork. Use `--reference` separately for the photo, character and wave in [the guide example](../examples/mascots/reference). Both commands validate the sheets, compare existing objects and skip identical bytes. They never delete objects or replace existing keys. The preview flag generates smaller inline WebPs in memory and checks the grid, transparency and byte savings before uploading. Verify originals, previews, companion assets and reference assets before releasing a new prefix. The original uploader preserves the original WebPs and sets attachment filenames for direct downloads without cross-origin JavaScript access.

Objects use `public, max-age=31536000, immutable`. For changed artwork, increment the version in the asset helper, sync the new prefix and verify it before switching the public environment variable. Retain prior versions for cached clients.

## Local production artifact

Use Node.js 24 and Vercel CLI 65.12.1. From the linked workspace root, run `vercel pull --yes --environment=production` and then `npm run build:vercel`. This builds and audits the artifact locally without publishing. On Windows the command uses the JavaScript CLI shipped with the global Vercel installation to avoid native builder symlinks. Install it with `npm install -g vercel@65.12.1` if needed.

Next.js exports static files. Keep cache headers in `apps/playground/vercel.json`. Icons and the social image have a one-day browser lifetime. Unversioned component source and the sprite manifest revalidate before reuse. The inspector shares one successful source request per page load and retries failures on reopen. Next.js manages immutable hashed chunks. The production catalog lists R2 URLs in `/mascots/manifest.json`. The local and preview exports include the actual samples. The audit rejects bundled WebPs and AVIFs and reports static files and the entire output directory separately. The latter includes build diagnostics.
