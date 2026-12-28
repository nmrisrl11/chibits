---
name: chibits
description: Create or refine chibi mascots from photos, illustrations or text. Generate artwork and transparent WebP animations, validate movement and integrate into React in one pass or with staged approvals.
---

# Chibits

Use the built-in ChatGPT or Codex image generator for artwork. Use local scripts for packing, validation and preview. Keep the character independent of any specific person, outfit, pose or app state.

## Choose the workflow

For returning characters and existing apps follow [continuation and Next.js](references/existing-apps.md) before setup. Discover profiles in the target and explicitly identified source projects. Import a missing profile before creating a template. Snapshot existing code and assets before integration.

- **One pass** when the user asks for everything at once, requests creation through integration, or skips reviews. Make reasonable design choices, select and check the character, poses and animations yourself, and finish all requested work in this turn. Skip user inspection stops. Deliver the offline preview with the result. Integration still requires a request for integration. Never infer permission to publish or deploy.
- **Guided** when the user asks to review, requests a single stage or leaves the scope open. Pause at the requested checkpoints. Explicit review requests override one-pass defaults. Respect partial approvals.
- Both modes require visual checks and the final validation gate. Fix defects and retry only the affected stage. If a defect remains, keep that action out of the app and report it. Ask only for essential missing inputs or required permissions.
- After any profile import, for animation tasks run `node "SKILL/scripts/check-tools.mjs" --setup --character pip` from the target project. Replace SKILL with this installed directory and pip with the character slug. Read and maintain the private `.mascot/<slug>.md` profile across sessions. Follow [local tools](references/tools.md) for diagnostics, motion checks, preview, export and smoke tests.

## Establish the character

- Look for supplied references, approved stills and earlier decisions first. Ask only for missing essentials, such as which person to depict or what action they want. A written description is sufficient. If asked for ideas, propose actions before illustrating.
- Use a private working folder outside public and source-controlled paths. Keep original references private. Start a new revision for each attempt. Record approved choices using [the profile](assets/templates/character.md).
- Read [art direction](references/art-direction.md) and [continuity](references/character-consistency.md). Reuse an approved character without restyling it. Follow an explicit style request over the default.
- For a new human chibi in the default style, open [Nomer](assets/style/nomer.png) from this installed skill. Attach that image as the primary drawing reference alongside the user's identity input. Consult [Tala](assets/style/tala.png) only for supplementary detail. Do not ask the user for a playground sprite.
- Create one transparent full-body concept. Run the [concept review](references/art-direction.md#concept-review) before showing it or starting poses. In guided mode show the checked concept inline and wait for design approval.

## Approve the action

- Generate a separate still per action using the selected character image. Include clothing, facial landmarks and proportions in every prompt. Keep ground shadows out of the artwork. Use [the local preview](references/tools.md) to compare stills.
- In guided mode show the designs with a short movement plan and proposed frame counts and wait for pose approval. Only animate requested actions. If the user requests only stills, stop there.
- Match the requested scope. When resuming, use existing approvals and explicit instructions. Preserve the last approved version when a revision is rejected.

## Produce the animation

Before final review, compare new standing poses with the approved still or sheet using [continuity.mjs](references/existing-apps.md#compare-standing-poses). Inspect deviations and record intentional changes.

1. Read [motion recipes](references/animation-recipes.md). Plan key poses, stationary anchors, sequence and individual holds. Adapt the plan to custom actions.
2. Generate one transparent grid per action using the selected still. Check the actual drawings against the movement plan. For biped runs record observed arm and foot contacts in the recipe. Regenerate incorrect anatomy, cadence or spacing. Do not stretch or morph a still into a movement cycle.
3. Follow [packing and review](references/tools.md). Default to 288px, quality 92 and CSS shadows. Preserve original large frames and recipes.
4. Open the generated HTML locally. Apply [quality checks](references/quality-checks.md) at actual display size. Compare against the selected pose. Fix visible faults and recheck. Never present a passing file check as visual approval.
5. Run the [final review gate](references/tools.md#final-review-gate) on every encoded sheet. Resolve motion warnings, alphaReview and review candidates visually. Recheck after any edit. Provide preview, WebP and JSON paths, frame count, file size and remaining issues. In guided mode wait for animation approval before integration.
6. For requested integration use [React export and verification](references/tools.md#react-export-and-verification). Wire up the UI yourself, build and verify all scheduled frames, reduced motion and responsive sizing. Exercise playback and speed controls when present.

## React handoff

For Next.js follow the host's installed guides and [App Router checklist](references/existing-apps.md#nextjs-app-router). Run the saved preservation check after integration and build. Resolve unintended changes before reporting success.

Complete integration yourself when requested. Use the existing player when available. Otherwise bring [the bundled player](assets/templates/chibit.tsx) and the MIT notice from LICENSE into the app. Wire up the named export and approved animation config at the requested location. Do not require a playground checkout, manual downloads or clipboard steps. In the Chibits playground, **Copy component** produces a default `Chibit` export in `chibit.tsx`. Pair it with the WebP basename in `public/`. The generic named `Chibit` accepts an animation object. Keep the license notice. For custom sheets, use the approved timing and grid, omit validation-only `transparentRuns` from runtime props and test the copied code in the target project. Keep Sharp and authoring scripts out of the browser.

## Interior transparency review

Run `node scripts/validate.mjs animation.json sheet.webp` from the skill folder. Inspect the review list alongside every frame on black, white and checkerboard backgrounds. Check gaps between limbs, hair, props and glass. The list flags connected pale, near-neutral regions of at least ten pixels. It can miss colored or small defects and includes legitimate eyes, shoes and highlights. Never clear every candidate.

Copy only confirmed entries (zero-based cell, local x and y, count) into a JSON array in edits.json. Add `"glass": true` for exposed lens regions to retain reflections. Omit it for empty gaps. Run `node scripts/repair.mjs animation.json sheet.webp edits.json fixed.webp`. This creates a separate lossless file and checks decoded alpha. Revalidate the new file, compare all frames on contrasting backgrounds and check file size before replacing the original. If a patch includes artwork, regenerate or correct the source instead. Repeat after any re-encoding.

### Strict openings

For clear lens areas and other intended holes, default to full transparency. Use glass only for deliberately retained reflections. Inspect enlarged edges against dark, light and checkerboard backgrounds. Trace smooth boundaries in the original with subpixel coverage for the silhouette. Protect eyes and rims. Keep partially covered contour pixels outside the verified interior.

Record reviewed interiors in the animation JSON as `transparentRuns` with entries `[cell, y, left, right]` in zero-based local pixels, inclusive. For example `[[0, 20, 12, 15]]` checks four pixels. Validate the final decoded WebP. Any nonzero alpha inside a run fails, even alpha 1. To clear these exact spans with repair.mjs, pass an empty JSON array as the edit plan. Recheck after encoding and retrace runs whenever scale, alignment or artwork changes.
