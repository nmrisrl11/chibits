import assert from "node:assert/strict";
import { alignment, checkContacts, soles } from "./motion.mjs";
import { lstat, mkdir, writeFile } from "node:fs/promises";
import { resolve, dirname, basename, join } from "node:path";
import { encoder, inspect, readJson, validate } from "./animation.mjs";

const [spec, target] = process.argv.slice(2);

assert(spec && target, "Usage: node pack.mjs recipe.json new-directory");

async function occupied(path) {
	try {
		await lstat(path);

		return true;
	} catch (error) {
		if (error.code === "ENOENT") return false;

		throw error;
	}
}

if (await occupied(target)) {
	const name = basename(target);
	const match = /(^|-)v(\d+)$/.exec(name);
	const prefix = match ? name.slice(0, -match[2].length) : name + "-v";
	let revision = BigInt(match?.[2] ?? 0);
	let next;

	do {
		next = join(dirname(target), prefix + ++revision);
	} while (await occupied(next));

	throw new Error(`EEXIST: ${target} already exists. Try "${next}" without creating it first.`);
}

const {
	input,
	animation: a,
	cell = 288,
	quality = 92,
	padding = 4,
	offsets = {},
	anchors,
	motion,
	lossless = false,
} = await readJson(spec);
const n = validate(a);

checkContacts(motion, a.sequence);

const shifts = anchors === "soles" ? [] : alignment(anchors, n);
let planted;
const name = basename(a.src, ".webp");

assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name), "Use a kebab-case file name");
assert(
	Number.isInteger(cell) &&
		cell >= 32 &&
		cell <= 2048 &&
		cell * cell * n <= 64000000 &&
		Math.max(a.columns, a.rows) * cell <= 16383,
	"Invalid output size",
);
assert(Number.isInteger(padding) && padding >= 0 && padding * 2 < cell, "Invalid padding");
assert(
	Number.isInteger(quality) && quality >= 1 && quality <= 100 && typeof lossless === "boolean",
	"Invalid WebP settings",
);

const grid = typeof input === "string";

assert(
	grid || (Array.isArray(input) && input.length === n),
	"Provide one raw grid or one image per cell",
);

const sharp = encoder();
const layers = [];

for (let i = 0; i < n; i++) {
	const img = sharp(resolve(dirname(spec), grid ? input : input[i]));
	const { width, height, hasAlpha } = await img.metadata();

	assert(hasAlpha, "Missing alpha in source " + i);

	const col = i % a.columns,
		row = Math.floor(i / a.columns);

	const x = (j) => Math.round((j * width) / a.columns);

	const y = (j) => Math.round((j * height) / a.rows);

	if (grid)
		img.extract({
			left: x(col),
			top: y(row),
			width: x(col + 1) - x(col),
			height: y(row + 1) - y(row),
		});

	const inner = cell - 2 * padding;
	const offset = offsets[i] ?? [0, 0];

	assert(
		Array.isArray(offset) && offset.length === 2 && offset.every(Number.isInteger),
		"Invalid offset for " + i,
	);

	const frame = await img
		.resize(inner, inner, { fit: "contain", background: "#0000" })
		.png()
		.toBuffer();
	const { data, info } = await sharp(frame)
		.ensureAlpha()
		.raw()
		.toBuffer({ resolveWithObject: true });

	if (anchors === "soles") {
		const point = soles(data, inner, info.channels);

		planted ??= point;
		shifts.push([planted[0] - point[0], planted[1] - point[1]]);
	}

	const dx = offset[0] + (shifts[i]?.[0] ?? 0);
	const dy = offset[1] + (shifts[i]?.[1] ?? 0);

	for (let j = 0; j < inner * inner; j++) {
		if (data[(j + 1) * info.channels - 1] < 24) continue;

		const px = j % inner,
			py = Math.floor(j / inner);

		assert(
			px && py && px < inner - 1 && py < inner - 1,
			"Source touches cell boundary at " + i + " — fix source margins",
		);
		assert(
			px + padding + dx > 0 &&
				py + padding + dy > 0 &&
				px + padding + dx < cell - 1 &&
				py + padding + dy < cell - 1,
			"Offset clips cell " + i,
		);
	}

	const canvas = sharp({ create: { width: cell, height: cell, channels: 4, background: "#0000" } });
	const tile = await canvas
		.composite([{ input: frame, left: padding + dx, top: padding + dy }])
		.png()
		.toBuffer();

	layers.push({ input: tile, left: col * cell, top: row * cell });
}

const bytes = await sharp({
	create: { width: a.columns * cell, height: a.rows * cell, channels: 4, background: "#0000" },
})
	.composite(layers)
	.webp({ quality, lossless, alphaQuality: 100, effort: 5 })
	.toBuffer();
const report = await inspect(bytes, a);

await mkdir(dirname(resolve(target)), { recursive: true });
await mkdir(target);
await writeFile(join(target, name + ".webp"), bytes, { flag: "wx" });
await writeFile(join(target, name + ".json"), JSON.stringify(a, null, 2) + "\n", { flag: "wx" });
console.log(name, bytes.length, "bytes", report);
