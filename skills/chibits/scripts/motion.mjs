import assert from "node:assert/strict";

export function soles(data, size, channels) {
	let bottom = -1,
		left = size,
		right = -1;

	for (let y = size - 1; y >= 0; y--) {
		if (bottom >= 0 && bottom - y >= Math.max(2, Math.round(size * 0.04))) break;

		for (let x = 0; x < size; x++) {
			if (data[(y * size + x + 1) * channels - 1] < 128) continue;

			if (bottom < 0) bottom = y;

			left = Math.min(left, x);
			right = Math.max(right, x);
		}
	}

	assert(bottom >= 0, "Cannot locate opaque soles");

	return [Math.round((left + right) / 2), bottom];
}

export function alignment(points, count) {
	if (!points) return {};

	assert(
		Array.isArray(points) &&
			points.length === count &&
			points.every((p) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite)),
		"One measured [x,y] anchor per drawing",
	);

	return points.map(([x, y]) => [Math.round(points[0][0] - x), Math.round(points[0][1] - y)]);
}

export function checkContacts(motion, sequence) {
	if (!motion) return;

	assert(motion.type === "run", "Unknown motion type");

	const { contacts } = motion;

	assert(
		Array.isArray(contacts) && contacts.length >= 2 && contacts.length % 2 === 0,
		"Run needs paired contact steps",
	);

	for (const [i, { step, foot, arm }] of contacts.entries()) {
		assert(
			Number.isInteger(step) &&
				step >= 0 &&
				step < sequence.length &&
				(!i || step > contacts[i - 1].step),
			"Use ordered contact steps in playback order",
		);
		assert(
			["left", "right"].includes(foot) && ["left", "right"].includes(arm) && foot !== arm,
			"Opposite arm must lead at step " + step,
		);

		const next = contacts[(i + 1) % contacts.length];

		assert(
			next.foot !== foot && sequence[next.step] !== sequence[step],
			"Alternate feet and drawings between contacts",
		);
	}
}

// Coarse color proportions are independent of translation and limb placement.
function palette(rgba, start, width, size) {
	const bins = new Float64Array(64);
	let count = 0;

	for (let y = 0; y < size; y += 2)
		for (let x = 0; x < size; x += 2) {
			const i = start + 4 * (y * width + x);

			if (rgba[i + 3] < 128) continue;

			const bin = (rgba[i] >> 6) * 16 + (rgba[i + 1] >> 6) * 4 + (rgba[i + 2] >> 6);

			bins[bin]++;
			count++;
		}

	return bins.map((n) => n / Math.max(count, 1));
}

export function movement(rgba, width, size, a, bounds) {
	const warnings = [];
	const heights = bounds.map(([, top, , bottom]) => bottom - top + 1);

	const median = (values) => values.toSorted((x, y) => x - y)[Math.floor(values.length / 2)];

	const typical = median(heights);

	heights.forEach((h, i) => {
		if (Math.abs(h - typical) > typical * 0.15)
			warnings.push("Check silhouette height in cell " + i);
	});

	const origin = (i) => 4 * (Math.floor(i / a.columns) * size * width + (i % a.columns) * size);

	const reference = palette(rgba, origin(0), width, size);

	for (let i = 1; i < bounds.length; i++) {
		const colors = palette(rgba, origin(i), width, size);
		const difference = colors.reduce((sum, v, k) => sum + Math.abs(v - reference[k]), 0) / 2;

		if (difference > 0.35) warnings.push("Check palette against cell 0 in cell " + i);
	}

	const cache = new Map();
	const changes = [];

	for (const [step, from] of a.sequence.entries()) {
		const to = a.sequence[(step + 1) % a.sequence.length];

		if (from === to) continue;

		const key = [from, to].sort().join("-");

		if (!cache.has(key)) {
			let delta = 0,
				area = 0;
			const start = origin(from),
				end = origin(to);

			for (let y = 0; y < size; y += 2)
				for (let x = 0; x < size; x += 2) {
					const i = start + 4 * (y * width + x),
						j = end + i - start;
					const u = rgba[i + 3] / 255,
						v = rgba[j + 3] / 255;

					if (Math.max(u, v) < 0.1) continue;

					area++;
					delta += Math.abs(u - v);

					for (let c = 0; c < 3; c++) delta += Math.abs(u * rgba[i + c] - v * rgba[j + c]) / 765;
				}

			cache.set(key, delta / Math.max(1, area));
		}

		changes.push({ from, to, score: cache.get(key) });
	}

	const normal = median(changes.map((c) => c.score));

	for (const { from, to, score } of changes) {
		if (score < 0.006 || score > Math.max(0.18, normal * 2.5))
			warnings.push(
				(score < 0.006 ? "Nearly identical" : "Abrupt transition") + " " + from + " → " + to,
			);
	}

	if (a.sequence.length > 1 && !changes.length) warnings.push("No movement in sequence");

	return [...new Set(warnings)];
}
