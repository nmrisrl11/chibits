# Still concept

Keep an approved drawing as the visual reference for returning characters. Follow the user's chosen style when provided. For animals, objects and other nonhuman designs, preserve their anatomy and silhouette. Use the linework and color guidance below without imposing human proportions.

## Default human concept

Resolve [Nomer](../assets/style/nomer.png) relative to the installed SKILL.md. Inspect the drawing and photo. When both have local paths, pass their absolute paths in that order to the generator's image inputs. When the photo exists only in chat, open Nomer immediately after the photo and include both recent images in the generator call. Name their actual roles and order in the prompt. Viewing the drawing or mentioning its filename alone does not attach it. Disclose any unavailable input.

Use Nomer as the single model for anatomy and rendering. Consult [Tala](../assets/style/tala.png) separately if you need another example of curls, warm shading or accessories. Keep the originals out of exported previews and app assets. Never reuse their pixels in the new artwork.

Adapt this brief to the actual input order and subject. For a text-only idea, replace the photo instructions with the requested features.

> Draw one full-body character for the same sprite collection as image 1. Use its drawing style and anatomy. At equal standing height, match the head width and positions of chin, waist, knees and soles. Give the figure a relaxed stance with both hands down, distinct fingers, visible legs and grounded shoes. Image 2 supplies the person's likeness, skin tone, hair silhouette, brows, clothes and accessories. Keep those distinctive details. Leave out the example's gesture and wardrobe.
>
> Match the fine tapered ink contours, flowing hair locks, restrained cel shadows, oval blush, illustrated eyes with dark upper lids and catchlights, tiny nose and cheerful open smile. Avoid a bobblehead, mitten hands, realistic facial planes and sticker outlines. Center the figure with padding on a transparent square. No ground shadow, scenery, labels or extra poses.

## Concept review

Compare the generated still with the identity input and the chosen style references at full size and at 128px. Check before either workflow proceeds.

1. Can you recognize the person from their features, hair and outfit? Check for borrowed props, gestures, clothing or facial features from the examples.
2. For the default human, view the result beside Nomer with soles aligned and figures at equal visible height. Compare head width, chin, waist, leg length and shoe size. Ignore hats and raised props. Use proportions as observations, never a universal percentage cutoff.
3. Compare expression, eyelids, highlights, hair, contours, hands, shading and transparency. If the result already reads well beside Nomer at 128px, accept natural variation in build and hairstyle.

For automatic revisions of a default human concept, attach Nomer, the closest candidate and the original identity input. Preserve the subject's hair silhouette, brows, expression, clothing and other identifying cues. Keep knees and fingers distinct. Never stretch the drawing.

- Identify the largest visible mismatch at equal standing height. Measure the gap between corresponding landmarks at 128px. Check face width separately from hair volume.
- Correct one proportion at a time. Aim to close roughly half the observed gap first. For example, if the chin sits 6px higher than Nomer's, ask for a slightly taller face with the chin about 3px lower at preview scale. Keep the crown, waist and soles aligned with the candidate. Avoid blanket percentage changes and simultaneous head enlargement, torso compression and leg shortening.
- Recheck the actual result at both sizes. If the edit overshoots or loses likeness, keep the closer version and use a smaller correction from that version if needed. Stop once the difference no longer affects the silhouette or expression at display size.

Record the references, observed proportions and review outcome in the private profile. Fix visible defects before presenting the concept. Once selected, use the new drawing alone as the character reference for poses and animation.

## Pose and sheet direction

Example direction for a pose edit

> Use the approved image as the identity and style reference. Preserve the face, hair silhouette, clothes, hand anatomy and shoe design. Draw one full-body character doing [action] with [expression]. Keep the whole silhouette and props inside a square with clear padding. Transparent alpha including beneath the shoes. Keep internal shading. Omit the ground, oval shadow, glow, stickers, labels and scenery.

For a sheet specify exact columns by rows, one drawing per cell, reading order, boundaries, margins and a numbered movement description. Explicitly forbid drawn numbers and grid lines. Request the canvas ratio columns to rows. Inspect the real alpha channel on dark and light surfaces.
