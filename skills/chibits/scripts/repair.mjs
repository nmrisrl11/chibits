import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { encoder, inspect, readJson } from "./animation.mjs";
import { findPatches, repair, checkClear } from "./patches.mjs";

const [config, file, plan, target] = process.argv.slice(2);
const animation = await readJson(config);
const { width, size, bounds } = await inspect(file, { ...animation, transparentRuns: [] });
const sharp = encoder();
const { data, info } = await sharp(file)
	.toColourspace("srgb")
	.ensureAlpha()
	.raw()
	.toBuffer({ resolveWithObject: true });
const patches = bounds.flatMap((_, i) => findPatches(data, width, size, i));
const edits = await readJson(plan);

assert(
	Array.isArray(edits) &&
		(edits.length || animation.transparentRuns?.length) &&
		target.endsWith(".webp"),
);
repair(data, patches, edits);
checkClear(data, width, size, bounds.length, animation.transparentRuns ?? [], true);

const bytes = await sharp(data, { raw: info }).webp({ lossless: true, effort: 5 }).toBuffer();

await inspect(bytes, animation);

const decoded = await sharp(bytes).raw().toBuffer();

for (let j = 3; j < data.length; j += 4) assert.equal(decoded[j], data[j], "Alpha mismatch");

await writeFile(target, bytes, { flag: "wx" });
