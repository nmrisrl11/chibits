# Local tools

Use Node 22.12+ or 24. Run from the target project. Replace SKILL with the absolute folder containing SKILL.md. Quote paths with spaces. Use new output names. Examples assume a private ignored .mascot directory.

Run `node "SKILL/scripts/check-tools.mjs" --setup --character pip` with the chosen slug. Without flags it only diagnoses. Setup protects .mascot with a nested ignore file, creates the private profile once, reuses an available Sharp or installs sharp@0.35.6 under .mascot/tools and tests actual WebP encoding and decoding. Check for an existing tracked .mascot directory before saving private material. A broken native module requires diagnosis, not repeated installation. Stills-only previews and config-only validation need no Sharp.

## Stills

```sh
node "SKILL/scripts/preview.mjs" .mascot/poses.html .mascot/wave.png .mascot/sleep.png
```

Only pass artwork intended for review. The HTML embeds its inputs. Never include a private reference photo unless specifically requested.

## Pack

Let the packer create the output directory. If it already exists, retry with the suggested unused revision. Never overwrite a previous attempt. For machine-readable validation append `--json` to validate.mjs. Standard output contains one JSON object with `cells` and, when a sheet is supplied, the review fields and digest. Always check the exit status, including with `--final`.

Copy assets/templates/recipe.json beside the source sheet. Edit input to point to the transparent grid or an array of separate frame paths in reading order, relative to the recipe. Use PNG or WebP sources. Use a new directory per action and revision.

```sh
node "SKILL/scripts/pack.mjs" .mascot/recipe.json .mascot/wave-v1
node "SKILL/scripts/validate.mjs" .mascot/wave-v1/wave.json .mascot/wave-v1/wave.webp
```

- The output name comes from animation.src. Use a local public URL with a kebab-case basename. The tool writes a matching WebP and JSON, keeping source paths out of the exported data.
- Each cell is square. The packer divides a raw grid at equally spaced boundaries or centers separate frames on the same canvas. Use equally sized input canvases. Leave clear source margins. Grid rows times columns must match the number of drawings.
- Cell is the output edge in pixels. Padding is a transparent inset per side. Offsets such as `{"2":[-3,1]}` shift zero-based frame 2 left three pixels and down one after resizing. Use measured offsets only. Inspect contact points manually.
- Set quality from 1 to 100 or lossless to true. Alpha quality stays at 100. Prefer 224px for small loaders, 288px for most poses.
- Sequence uses zero-based row-major indices. Durations match sequence length. Scale is a display multiplier. Baseline and shadowWidth are percentages. Optional shadowScale has one multiplier per physical cell.

### Alignment and movement

For planted feet use top-level `"anchors": "soles"` to align the midpoint and bottom of the lowest opaque 4% band to the first drawing. Check the result. Skip this mode for motion off the ground, moving feet, low props, long tails touching the ground or stray marks below the shoes.

For fixed poses measure the same landmark in each resized drawing before offsets. Optional top-level `anchors` is an array of [x,y] pairs in output pixels. The packer translates each cell to match the first anchor and then adds manual offsets. Use a stable torso point or planted boot. Preserve intended bobbing and jumps by leaving the vertical coordinate constant in the anchor data. Never align by a moving tail.

For a conventional biped run, inspect the actual drawings and add a top-level field like this for an eight-step stride.

```json
{
	"motion": {
		"type": "run",
		"contacts": [
			{ "step": 0, "foot": "left", "arm": "right" },
			{ "step": 4, "foot": "right", "arm": "left" }
		]
	}
}
```

Step is the zero-based playback position. Record the character's leading limbs, not screen sides. Check every contact. Packing rejects repeated feet, identical contact drawings or an arm leading on the same side. These checks depend on accurate annotations. They do not infer anatomy. For other gaits check the intended contact order visually. The encoded scan flags unusually large silhouette changes, similar drawings and jumps in pixel differences, including the loop seam. Check eyes, proportions, outfit details and props against the saved character profile at half speed.

## Offline review

```sh
node "SKILL/scripts/preview.mjs" .mascot/review.html .mascot/wave.png .mascot/wave-v1/wave.json .mascot/wave-v2/wave.json
```

Pass JSON for animations and raw PNG or WebP for stills. Each JSON needs a sibling WebP with the same stem. No runtime server, external images or React are required. The preview uses the same sequence, duration, scale and baseline semantics as Chibit. Open the HTML in a browser and check the results before presenting it.

## Review and repair transparency

Inspect on dark, light and checkerboard backgrounds. The validator lists pale regions under `review`. White clothing and eyes can appear in that list. Copy only confirmed defects into an array in edits.json. See [interior transparency review](../SKILL.md#interior-transparency-review) for strict masks and glass.

```sh
node "SKILL/scripts/repair.mjs" .mascot/wave-v1/wave.json .mascot/wave-v1/wave.webp .mascot/edits.json .mascot/fixed.webp
node "SKILL/scripts/validate.mjs" .mascot/wave-v1/wave.json .mascot/fixed.webp
```

For offline playback, copy the original configuration beside the repaired sheet as fixed.json. Keep the source files until review is complete.

Open **Inspect** on each animation. Compare each drawing on white, black and checkerboard backgrounds. Expand similar crops within each issue and inspect every tile. Groups use nearby coordinates and comparable areas across different cells. They do not imply identical artwork. Each tile identifies the cell and coordinates. Use the full JSON report for exact counts.

## Final review gate

Run validate.mjs with the config and sheet first. Inspect every frame on light and dark backgrounds, then enlarge flagged regions against a contrasting color. Coordinates and cells are zero-based. In alphaReview, detached marks disconnected artwork, pinhole marks a small enclosed opening and row-step marks an abrupt horizontal shift in an outline. The scan uses alpha 48 for connectivity. Faint residue can escape this heuristic. Use transparentRuns for confirmed empty interiors. Check eyes and faces manually even on a clean report.

Compare with the original pose. Repack broken seams from the unmodified frame or redraw the damaged pose. Never erase all candidates automatically. Confirm intentional details such as confetti, loose curls and water droplets. If candidates remain, save a private review.json containing the reported digest and notes describing the frames and reasons for keeping those details. Never approve unresolved defects. Repeat after changing the artwork or config.

```sh
node "SKILL/scripts/validate.mjs" .mascot/wave-v1/wave.json .mascot/wave-v1/wave.webp --final .mascot/review.json
```

The final check fails on unreviewed candidates, motion warnings without notes or mismatched approval. No review file is needed for an empty report. Keep approvals outside shipped files. In one-pass mode the agent performs this review, records actual findings and proceeds without asking the user to inspect.

## React export and verification

For a React TypeScript app serving public assets at the root, put each action in its own directory with a matching JSON, WebP and any required review.json. Run from the app root.

```sh
node "SKILL/scripts/handoff.mjs" .mascot/wave-v1/wave.json .mascot/run-v1/run.json
```

This rechecks the sheets, skips identical files, refuses conflicting destinations and writes the player, MIT license and runtime configs under src/chibits plus images under public/mascots. Use the host's existing player and paths instead when present. For JS, base paths or other layouts adapt the handoff to the app. Import the named Chibit and action configs, mount the component, switch animation with a key and build the app. Do not stop at copying files.

Use the host browser tests if available. Otherwise for an installed Chrome or Windows Edge, run the following isolated smoke test against a local production preview. Set CHIBITS_BROWSER to a Playwright Chromium channel if necessary.

```sh
npm install --prefix .mascot/browser --cache .mascot/cache --no-save --no-package-lock playwright-core@1.66.1
node "SKILL/scripts/smoke.mjs" http://127.0.0.1:4173 wave "run=button.run"
```

Each argument names the sheet, optionally followed by = and a safe local selector that displays it. Use only non-destructive demo controls. The test reads each runtime JSON from src/chibits (override with CHIBITS_CONFIG_DIR), watches a full cycle plus slack at 1× and checks every distinct scheduled position, the reduced-motion initial frame, overflow and page errors. Inspect the layout visually too.

For a demo with playback controls, add `data-chibits="playback"` to the pause/resume toggle and `data-chibits="speed"` to a 1×/0.5× toggle. Pass `--controls` to smoke.mjs to exercise them on desktop. For other controls use the host tests.
