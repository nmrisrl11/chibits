import assert from "node:assert/strict";

// Connected light, low-chroma islands are review candidates, including genuine white details.
export function findPatches(data, width, size, cell) {
	const origin = Math.floor(cell / (width / size)) * size * width + (cell % (width / size)) * size;
	const mask = new Uint8Array(size * size);

	const offset = (i) => 4 * (origin + Math.floor(i / size) * width + (i % size));

	for (let i = 0; i < mask.length; i++) {
		const j = offset(i);
		const r = data[j],
			g = data[j + 1],
			b = data[j + 2];
		const min = Math.min(r, g, b);

		if (data[j + 3] >= 160 && min >= 115 && Math.max(r, g, b) - min <= 43) mask[i] = 1;
	}

	const patches = [];

	for (let i = 0; i < mask.length; i++) {
		if (!mask[i]) continue;

		const pixels = [i];

		mask[i] = 0;

		for (const p of pixels) {
			for (const next of [
				p - size,
				p + size,
				p % size ? p - 1 : -1,
				p % size < size - 1 ? p + 1 : -1,
			]) {
				if (mask[next]) {
					mask[next] = 0;
					pixels.push(next);
				}
			}
		}

		if (pixels.length < 10) continue;

		const mid = pixels[Math.floor(pixels.length / 2)];

		patches.push({
			cell,
			x: mid % size,
			y: Math.floor(mid / size),
			count: pixels.length,
			pixels: pixels.map(offset),
		});
	}

	return patches;
}

export function repair(data, patches, edits) {
	for (const { cell, x, y, count, glass = false } of edits) {
		const patch = patches.find(
			(p) => p.cell === cell && p.x === x && p.y === y && p.count === count,
		);

		assert(patch, "Patch changed or missing in cell " + cell);

		for (const j of patch.pixels) {
			const light = Math.min(data[j], data[j + 1], data[j + 2]);

			data[j + 3] = glass
				? Math.min(data[j + 3], Math.round(38 + Math.max(0, light - 218) * 5))
				: 0;
		}
	}
}

export function checkClear(rgba, width, size, cells, runs, clear = false) {
	for (const [cell, y, left, right] of runs) {
		assert(
			[cell, y, left, right].every(Number.isInteger) &&
				cell >= 0 &&
				cell < cells &&
				y >= 0 &&
				y < size &&
				left >= 0 &&
				left <= right &&
				right < size,
			"Invalid transparent run",
		);

		const start =
			(Math.floor(cell / (width / size)) * size + y) * width + (cell % (width / size)) * size;

		for (let x = left; x <= right; x++) {
			const j = (start + x) * 4 + 3;

			if (clear) rgba[j] = 0;

			assert.equal(rgba[j], 0, "Residual alpha in cell " + cell + " at " + x + "," + y);
		}
	}
}
