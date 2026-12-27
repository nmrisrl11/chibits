import { posters, companionPath } from "../apps/playground/src/data/companion.ts";
import sharp from "sharp";
import { characters } from "../apps/playground/src/data/animations.ts";
import { previewCell } from "../apps/playground/src/lib/assets.ts";

for (const { poseKey, animation } of Object.values(characters)
	.flat()
	.filter((p) => posters.includes(p.poseKey))) {
	const sheet = sharp("examples/mascots/" + poseKey + ".webp");
	const { width, height } = await sheet.metadata();
	const cell = width / animation.columns;
	const frame = animation.sequence[0];

	if (cell !== height / animation.rows) throw Error("Expected square cells for " + poseKey);

	await sheet
		.extract({
			left: (frame % animation.columns) * cell,
			top: Math.floor(frame / animation.columns) * cell,
			width: cell,
			height: cell,
		})
		.resize(previewCell)
		.avif({ quality: 76, effort: 7 })
		.toFile("examples" + companionPath(poseKey));
}
