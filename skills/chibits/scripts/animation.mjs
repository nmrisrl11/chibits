import { scanAlpha } from "./alpha-review.mjs";
import { movement } from "./motion.mjs";
import { findPatches, checkClear } from "./patches.mjs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve } from "node:path";

export const readJson = async (file) =>
	JSON.parse((await readFile(file, "utf8")).replace(/^\uFEFF/, ""));

export function encoderPath() {
	const load = createRequire(import.meta.url);

	return load.resolve("sharp", {
		paths: [resolve(".mascot/tools"), process.cwd(), import.meta.dirname],
	});
}

export function encoder() {
	return createRequire(import.meta.url)(encoderPath());
}

export function validate(a) {
	assert(typeof a.src === "string" && a.src.endsWith(".webp"), "Expected a .webp source");

	const n = a.columns * a.rows;

	assert(
		[a.columns, a.rows].every((i) => Number.isInteger(i) && i > 0) && n <= 256,
		"Expected a positive grid of up to 256 cells",
	);
	assert(
		Array.isArray(a.sequence) &&
			a.sequence.length &&
			Array.isArray(a.durations) &&
			a.durations.length === a.sequence.length,
		"One duration per sequence step",
	);
	assert(
		a.sequence.every((i) => Number.isInteger(i) && i >= 0 && i < n),
		"Frame index outside grid",
	);
	assert(
		a.durations.every((t) => Number.isFinite(t) && t >= 1),
		"Durations must be positive milliseconds",
	);

	for (const [key, min, max] of [
		["scale", 0.01, 4],
		["baseline", 0, 100],
		["shadowWidth", 0, 100],
	]) {
		if (a[key] !== undefined)
			assert(Number.isFinite(a[key]) && a[key] >= min && a[key] <= max, "Invalid " + key);
	}

	if (a.shadowScale !== undefined)
		assert(
			Array.isArray(a.shadowScale) &&
				a.shadowScale.length === n &&
				a.shadowScale.every((s) => Number.isFinite(s) && s >= 0 && s <= 2),
			"Invalid per-frame shadow scale",
		);

	return n;
}

export async function inspect(file, a) {
	const n = validate(a);
	const sharp = encoder();
	const { format, width, height, hasAlpha, pages } = await sharp(file).metadata();
	const size = width / a.columns;

	assert(
		format === "webp" && hasAlpha && (!pages || pages === 1),
		"Expected a transparent static WebP",
	);
	assert(Number.isInteger(size) && size === height / a.rows, "Expected square cells");

	const rgba = await sharp(file).toColourspace("srgb").ensureAlpha().raw().toBuffer();

	checkClear(rgba, width, size, n, a.transparentRuns ?? []);

	const review = [];
	const alphaReview = [];
	const bounds = [];

	for (let i = 0; i < n; i++) {
		let l = size,
			t = size,
			r = -1,
			b = -1;
		const start = Math.floor(i / a.columns) * size * width + (i % a.columns) * size;

		for (let y = 0; y < size; y++)
			for (let x = 0; x < size; x++) {
				if (rgba[4 * (start + y * width + x) + 3] < 24) continue;

				l = Math.min(l, x);
				r = Math.max(r, x);
				t = Math.min(t, y);
				b = Math.max(b, y);
			}

		assert(r >= 0, "Empty cell " + i);
		assert(
			l > 0 && t > 0 && r < size - 1 && b < size - 1,
			"Artwork touches the edge in cell " + i + " — inspect cropping and padding",
		);

		for (const { cell, x, y, count } of findPatches(rgba, width, size, i))
			review.push({ cell, x, y, count });

		alphaReview.push(...scanAlpha(rgba, width, size, i));
		bounds.push([l, t, r, b]);
	}

	return {
		width,
		height,
		size,
		bounds,
		review,
		alphaReview,
		warnings: movement(rgba, width, size, a, bounds),
	};
}
