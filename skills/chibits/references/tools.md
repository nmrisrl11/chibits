# Local tools

Use Node 22.12+ or 24. Run from the target project. Replace SKILL with the absolute folder containing SKILL.md. Quote paths with spaces. Use new output names. Examples assume a private ignored .mascot directory.

Sharp is an authoring tool only. Chibits already provides it. If check-tools reports missing Sharp, run `npm install --prefix .mascot/tools --no-save --no-package-lock sharp@0.35.6`. Verify by rerunning check-tools.mjs. Keep .mascot ignored and leave application dependencies unchanged. The scripts also resolve an existing installation in the working project or skill folder. Stills-only previews and config-only validation need no Sharp.

## Stills

```sh
node "SKILL/scripts/preview.mjs" .mascot/poses.html .mascot/wave.png .mascot/sleep.png
```

Only pass artwork intended for review. The HTML embeds its inputs. Never include a private reference photo unless specifically requested.

## Pack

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

## Final review gate

Run validate.mjs with the config and sheet first. Inspect every frame on light and dark backgrounds, then enlarge flagged regions against a contrasting color. Coordinates and cells are zero-based. In alphaReview, detached marks disconnected artwork, pinhole marks a small enclosed opening and row-step marks an abrupt horizontal shift in an outline. The scan uses alpha 48 for connectivity. Faint residue can escape this heuristic. Use transparentRuns for confirmed empty interiors. Check eyes and faces manually even on a clean report.

Compare with the original pose. Repack broken seams from the unmodified frame or redraw the damaged pose. Never erase all candidates automatically. Confirm intentional details such as confetti, loose curls and water droplets. If candidates remain, save a private review.json containing the reported digest and notes describing the frames and reasons for keeping those details. Never approve unresolved defects. Repeat after changing the artwork or config.

```sh
node "SKILL/scripts/validate.mjs" .mascot/wave-v1/wave.json .mascot/wave-v1/wave.webp --final .mascot/review.json
```

The final check fails on unreviewed candidates or mismatched approval. No review file is needed for an empty report. Keep approvals outside shipped files.
