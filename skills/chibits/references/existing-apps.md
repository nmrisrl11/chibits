# Continuing an existing character

Run from the project root. Replace SKILL with the installed skill directory. Use only source projects the user identified. Keep private inputs outside public assets and check that no .mascot files are already tracked.

## Find and reuse a profile

```sh
node "SKILL/scripts/profile.mjs" list . "../previous-app"
node "SKILL/scripts/profile.mjs" import "../previous-app" mika concept.png
node "SKILL/scripts/check-tools.mjs" --setup --character mika
```

List checks each named project's .mascot directory for top-level Markdown filenames matching a character slug. Read the matching profile to confirm identity. Prefer the existing target profile. If missing, import before setup creates a blank template. The optional last argument names a single approved concept PNG or WebP inside the source .mascot directory. Omitting it copies only the Markdown. The example creates .mascot/mika.md and .mascot/mika.png. Repeating an identical import is safe. Different destination contents stop the import.

Review any old relative paths and note the current app and approved revisions in the target profile. No other drafts, reference photos, dependencies or animations are copied automatically.

## Protect existing files

```sh
node "SKILL/scripts/preserve.mjs" save before-mika src/components public/mascots src/chibits
```

Choose actual existing paths relative to the working directory. Include the host player, original sheets, configs and unrelated components. Exclude files intentionally being edited and inspect their diffs separately. The private baseline stores relative paths and SHA-256 digests for existing files. Use a new name for each run. Additions are allowed. After integration and build, verify the saved baseline.

```sh
node "SKILL/scripts/preserve.mjs" check before-mika
```

Missing or changed files fail the check. Investigate each path against the original working tree. Preserve unrelated user edits. Never reset the project or regenerate the baseline to hide a failure.

## Compare standing poses

```sh
node "SKILL/scripts/continuity.mjs" .mascot/wave-v3/wave.json .mascot/think-v1/think.json .mascot/cheer-v1/cheer.json
```

Use an approved neutral standing pose as the first input. Supply a transparent still or a JSON config beside its matching WebP. For sheets the first physical cell is the reference. Every target cell is measured independently. JSON output reports relative changes. Exit 2 requests visual review. Other errors indicate invalid inputs or execution failures.

The heuristic measures median opaque pixels per row at 16–31% and 76–85% of silhouette height, normalized by height. It flags changes over 15% in the upper band or 25% around the legs. A sheet reference also checks relative standing height within the cell, flagging changes over 10%. Padding, props, arm positions and bent knees can affect these estimates. Use visual comparison for seated poses, jumps, facial identity, hair, palette and accessories. Record explanations for intentional differences in the profile. Repeat after repairs.

## Next.js App Router

1. Inspect the installed Next.js version, local guides, app root, existing components, basePath and export mode. In a workspace, resolve public and src relative to the app package.
2. Keep existing layouts and server pages intact. Put playback hooks, event handlers and browser APIs in a small client component with `"use client"`. Read matchMedia in an effect and start paused until the preference is known. Pass serializable animation data. Key the player by action.
3. Reuse the host player, buttons and motion hook. When those already exist, adapt the reviewed runtime JSON and sheet paths directly. The default handoff command assumes a root-served React app. Keep the original wave unchanged. For a file at public/mika/wave.webp use /mika/wave.webp with any required basePath prefixed exactly once. Check for conflicts with existing routes, asset policies and CDN configuration. Keep Sharp, review reports and source art private.
4. Run the host build. Serve the actual export or production server locally. Check hydration, navigation back to the existing app, asset requests, reduced motion, mobile width and all actions. Use the [browser smoke test](tools.md#react-export-and-verification) with CHIBITS_CONFIG_DIR pointing at the runtime JSON directory. Verify the original gallery and run the preservation check.
