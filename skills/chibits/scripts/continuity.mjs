import { encoder, readJson, validate } from "./animation.mjs";
import assert from "node:assert/strict";
import { extname } from "node:path";

const [reference, ...targets] = process.argv.slice(2);

assert(reference && targets.length, "Usage: continuity.mjs approved.png|wave.json pose.json ...");

const sharp = encoder();

async function measure(file) {
	const sheet = extname(file) === ".json";
	const config = sheet ? await readJson(file) : { columns: 1, rows: 1 };
	const count = sheet ? validate(config) : 1;
	const image = sharp(sheet ? file.slice(0, -5) + ".webp" : file);
	const meta = await image.metadata();

	assert(meta.hasAlpha && !((meta.pages ?? 1) > 1), "Expected transparent still or sheet");

	const { data, info } = await image
		.extractChannel("alpha")
		.raw()
		.toBuffer({ resolveWithObject: true });
	const width = info.width / config.columns,
		height = info.height / config.rows;

	assert(
		Number.isInteger(width) && Number.isInteger(height) && (!sheet || width === height),
		"Invalid grid",
	);

	return Array.from({ length: count }, (_, cell) => {
		const start =
			Math.floor(cell / config.columns) * height * info.width + (cell % config.columns) * width;
		const rows = [];

		for (let y = 0; y < height; y++) {
			let pixels = 0;

			for (let x = 0; x < width; x++) if (data[start + y * info.width + x] >= 128) pixels++;

			rows.push(pixels);
		}

		const top = rows.findIndex((n) => n > 0);
		const h = rows.findLastIndex((n) => n > 0) - top + 1;

		assert(top >= 0 && h >= 16, "Missing or tiny silhouette");

		function band(from, to) {
			const values = rows
				.slice(top + Math.floor(h * from), top + Math.ceil(h * to))
				.sort((a, b) => a - b);

			return values[Math.floor(values.length / 2)] / h;
		}

		return { height: h / height, upper: band(0.16, 0.31), legs: band(0.76, 0.85) };
	});
}

const source = await measure(reference);
const baseline = source[0];
const results = [];
let flagged = false;

for (const file of targets) {
	const cells = await measure(file);

	for (const [cell, metrics] of cells.entries()) {
		const warnings = [];
		const changePercent = {};

		for (const key of Object.keys(baseline)) {
			if (key === "height" && !reference.endsWith(".json")) continue;

			assert(baseline[key] > 0, "Use a standing reference with visible head and legs");

			const delta = 100 * (metrics[key] / baseline[key] - 1);

			changePercent[key] = Math.round(delta * 10) / 10;

			if (Math.abs(delta) > { height: 10, upper: 15, legs: 25 }[key]) warnings.push(key);
		}

		if (warnings.length) flagged = true;

		results.push({ file, cell, changePercent, warnings });
	}
}

console.log(JSON.stringify({ reference, baseline, results }, null, 2));

if (flagged) process.exitCode = 2;
