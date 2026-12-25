// Report candidates only. Confetti, isolated props and small gaps can be intentional.
export function scanAlpha(rgba, width, size, cell) {
	const start = Math.floor(cell / (width / size)) * size * width + (cell % (width / size)) * size;
	const mask = new Uint8Array(size * size);
	const queue = new Uint32Array(mask.length);
	const findings = [];
	let largest = 0;
	const parts = [];

	for (let i = 0; i < mask.length; i++) {
		const alpha = rgba[4 * (start + Math.floor(i / size) * width + (i % size)) + 3];

		mask[i] = alpha >= 48 ? 1 : 0;
	}

	// Flag abrupt horizontal steps between otherwise steady vertical outlines.
	const solid = (x, y) => mask[y * size + x];

	for (let y = 3; y < size - 2; y++) {
		for (let x = 1; x < size - 1; x++) {
			const above = solid(x, y - 1);

			if (above === solid(x, y)) continue;

			const left = x;

			while (x < size - 1 && solid(x, y - 1) === above && solid(x, y) !== above) x++;

			if (x - left < Math.max(4, Math.ceil(size / 80))) continue;

			const middle = Math.floor((x + left) / 2);

			if (solid(middle, y - 3) !== above || solid(middle, y + 2) === above) continue;

			if (solid(left - 1, y) === solid(x, y)) continue;

			const outline = (row) => solid(left - 1, row) !== solid(x, row);

			if (outline(y - 3) && outline(y + 2) && solid(left - 1, y - 3) === solid(left - 1, y + 2))
				findings.push({ cell, x: left, y, count: x - left, issue: "row-step" });
		}
	}

	for (let i = 0; i < mask.length; i++) {
		const kind = mask[i];

		if (kind === 2) continue;

		let count = 1;
		let edge = false;

		queue[0] = i;
		mask[i] = 2;

		for (let j = 0; j < count; j++) {
			const p = queue[j],
				x = p % size,
				y = Math.floor(p / size);

			if (!x || !y || x === size - 1 || y === size - 1) edge = true;

			for (let dy = -1; dy <= 1; dy++)
				for (let dx = -1; dx <= 1; dx++) {
					if (x + dx < 0 || x + dx >= size || y + dy < 0 || y + dy >= size) continue;

					const next = p + dy * size + dx;

					if (mask[next] !== kind) continue;

					mask[next] = 2;
					queue[count++] = next;
				}
		}

		const point = { cell, x: i % size, y: Math.floor(i / size), count };

		if (kind) {
			if (!parts.length || count > parts[largest].count) largest = parts.length;

			parts.push(point);
		} else if (!edge && count <= Math.max(4, Math.round((size * size) / 5000)))
			findings.push({ ...point, issue: "pinhole" });
	}

	for (const [i, part] of parts.entries())
		if (i !== largest) findings.push({ ...part, issue: "detached" });

	return findings;
}
