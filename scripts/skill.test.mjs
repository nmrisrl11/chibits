import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import sharp from "sharp";
import { inspect, validate, readJson } from "../skills/chibits/scripts/animation.mjs";

const root = "skills/chibits/";
const recipe = await readJson(root + "assets/templates/recipe.json");
const source = "examples/mascots/nomer/wave.webp";

function run(command, args, ok = true) {
	const result = spawnSync(process.execPath, [root + "scripts/" + command + ".mjs", ...args], {
		encoding: "utf8",
	});

	assert.equal(result.status === 0, ok, result.stderr);

	return result.stderr;
}

test("Reject invalid playback data", () => {
	for (const patch of [
		{ sequence: [80], durations: [10] },
		{ durations: [100] },
		{ columns: 0 },
		{ shadowScale: [1] },
		{ scale: -1 },
	]) {
		assert.throws(() => validate({ ...recipe.animation, ...patch }));
	}
});

test("Raw grid and individual frames produce valid versioned exports", async (t) => {
	const temp = await mkdtemp(join(tmpdir(), "chibits-test-"));

	t.after(() => rm(temp, { recursive: true, force: true, maxRetries: 5 }));

	const config = join(temp, "recipe.json");
	const input = join(temp, "wave.png");

	await sharp(source).png().toFile(input);
	await writeFile(config, JSON.stringify(recipe));

	const v1 = join(temp, "v1");

	run("pack", [config, v1]);
	assert.match(run("pack", [config, v1], false), /EEXIST/);

	const first = join(v1, "wave.json");

	run("validate", [first, join(v1, "wave.webp")]);

	const files = [];

	for (let i = 0; i < 6; i++) {
		const frame = join(temp, i + ".png");

		await sharp(source)
			.extract({ width: 288, height: 288, left: (i % 3) * 288, top: Math.floor(i / 3) * 288 })
			.png()
			.toFile(frame);
		files.push(frame);
	}

	const v2 = join(temp, "v2");

	await writeFile(
		config,
		JSON.stringify({ ...recipe, input: files, cell: 224, offsets: { 1: [2, 0] } }),
	);
	run("pack", [config, v2]);

	const report = await inspect(await readFile(join(v2, "wave.webp")), recipe.animation);

	assert.equal(report.size, 224);

	const review = join(temp, "review.html");

	run("preview", [review, files[0], first, join(v2, "wave.json")]);

	const html = await readFile(review, "utf8");

	assert.match(html, /data:image\/webp;base64,/);
	assert(!html.includes("/*player*/") && !html.includes("/*data*/"));
	assert.match(run("preview", [review, first], false), /EEXIST/);
	await writeFile(config, JSON.stringify({ ...recipe, offsets: { 0: [200, 0] } }));
	assert.match(run("pack", [config, join(temp, "invalid")], false), /Offset clips/);
});

test("Celebrate interior gaps retain the intended alpha", async () => {
	for (const [name, columns, edits] of [
		[
			"celebrate",
			4,
			[
				{ cell: 5, x: 103, y: 92, count: 86, glass: false },
				{ cell: 5, x: 126, y: 106, count: 53, glass: false },
				{ cell: 5, x: 155, y: 192, count: 34, glass: false },
				{ cell: 6, x: 103, y: 87, count: 86, glass: false },
				{ cell: 6, x: 132, y: 101, count: 54, glass: false },
				{ cell: 6, x: 155, y: 187, count: 34, glass: false },
				{ cell: 7, x: 124, y: 97, count: 57, glass: false },
				{ cell: 8, x: 124, y: 96, count: 57, glass: false },
				{ cell: 9, x: 124, y: 97, count: 57, glass: false },
			],
		],
	]) {
		const data = await sharp("examples/mascots/nomer/" + name + ".webp")
			.raw()
			.toBuffer();

		for (const { cell, x, y } of edits) {
			const alpha =
				data[
					4 *
						((Math.floor(cell / columns) * 288 + y) * columns * 288 + (cell % columns) * 288 + x) +
						3
				];

			assert.equal(alpha, 0);
		}
	}
});

test("Reviewed patches only, with stale selection protection", async () => {
	const { findPatches, repair } = await import("../skills/chibits/scripts/patches.mjs");
	const data = Buffer.alloc(8 * 8 * 4, 255);
	const patches = findPatches(data, 8, 4, 0);
	const { cell, x, y, count } = patches[0];

	assert.equal(count, 16);
	assert.throws(() => repair(data, patches, [{ cell, x, y, count: 17 }]));
	repair(data, patches, [{ cell, x, y, count }]);
	assert.equal(data[3], 0);
	assert.equal(data[19], 255);
});

test("Clear regions reject even one residual alpha unit", async () => {
	const { checkClear } = await import("../skills/chibits/scripts/patches.mjs");
	const data = Buffer.alloc(64);

	data[7] = 1;

	const runs = [[0, 0, 1, 2]];

	assert.throws(() => checkClear(data, 4, 4, 1, runs), /Residual alpha/);
	checkClear(data, 4, 4, 1, runs, true);
	assert.equal(data[7], 0);
});

test("Every gallery preset matches a unique transparent sheet", async () => {
	const { characters } = await import("../apps/playground/src/data/animations.ts");
	const seen = new Set();

	assert.deepEqual(Object.keys(characters), ["Nomer", "Tala", "Tibo", "Dog", "Cat"]);

	for (const items of Object.values(characters)) assert.equal(items.length, 6);

	for (const { animation } of Object.values(characters).flat()) {
		assert(!seen.has(animation.src), animation.src);
		seen.add(animation.src);

		const path = animation.src.slice(animation.src.lastIndexOf("/mascots/"));

		assert(path.startsWith("/mascots/"));
		await inspect("examples" + path, animation);
	}
});

test("Only production gallery previews use the smaller R2 variant", () => {
	const check = spawnSync(
		process.execPath,
		[
			"--input-type=module",
			"-e",
			'import {characters} from "./apps/playground/src/data/animations.ts";console.log(JSON.stringify(Object.values(characters).flat()))',
		],
		{
			encoding: "utf8",
			env: {
				...process.env,
				NODE_ENV: "production",
				NEXT_PUBLIC_CHIBITS_PRODUCTION: "true",
				NEXT_PUBLIC_ASSETS_URL: "https://example.org/v1",
			},
		},
	);

	assert.equal(check.status, 0, check.stderr);

	for (const { animation, preview } of JSON.parse(check.stdout)) {
		assert(animation.src.startsWith("https://example.org/v1/mascots/"));
		assert.deepEqual(preview, {
			...animation,
			src: animation.src.replace("/mascots/", "/previews-192/"),
		});
	}
});

test("Nomer frames have clear space beside the Lookout shoes and Offline knee", async () => {
	for (const [name, frame, x, y, width] of [
		["lookout", 3, 195, 250, 23],
		["offline", 4, 180, 209, 4],
	]) {
		const alpha = await sharp("examples/mascots/nomer/" + name + ".webp")
			.extract({
				left: ((frame - 1) % 3) * 288 + x,
				top: Math.floor((frame - 1) / 3) * 288 + y,
				width,
				height: 6,
			})
			.extractChannel("alpha")
			.raw()
			.toBuffer();

		assert(
			alpha.every((value) => value === 0),
			name + " frame " + frame,
		);
	}
});

test("Alpha review flags detached artwork, pinholes and a cut across a limb", async () => {
	const { scanAlpha } = await import("../skills/chibits/scripts/alpha-review.mjs");
	const size = 40;
	const data = Buffer.alloc(size * size * 4);

	for (let y = 3; y < 35; y++)
		for (let x = 4; x < (y < 20 ? 20 : 25); x++) data[(y * size + x) * 4 + 3] = 255;

	data[(10 * size + 10) * 4 + 3] = 0;
	data[(12 * size + 30) * 4 + 3] = 255;

	const issues = scanAlpha(data, size, size, 0);

	assert(issues.some((p) => p.issue === "row-step" && p.y === 20));
	assert(issues.some((p) => p.issue === "pinhole" && p.x === 10));
	assert(issues.some((p) => p.issue === "detached" && p.x === 30));

	const dir = await mkdtemp(join(tmpdir(), "alpha-review-"));

	try {
		const config = join(dir, "config.json"),
			sheet = join(dir, "sprite.webp"),
			approval = join(dir, "review.json");

		await writeFile(
			config,
			JSON.stringify({ src: "sprite.webp", columns: 1, rows: 1, sequence: [0], durations: [100] }),
		);
		await sharp(data, { raw: { width: size, height: size, channels: 4 } })
			.webp({ lossless: true })
			.toFile(sheet);
		assert.match(run("validate", [config, sheet, "--final"], false), /Review flagged/);

		const result = spawnSync(process.execPath, [root + "scripts/validate.mjs", config, sheet], {
			encoding: "utf8",
		});
		const { digest } = JSON.parse(result.stdout.slice(result.stdout.indexOf("{")));

		await writeFile(approval, JSON.stringify({ digest, notes: "Synthetic test fixture" }));
		run("validate", [config, sheet, "--final", approval]);
		await writeFile(approval, JSON.stringify({ digest: "old", notes: "Previously approved" }));
		assert.match(run("validate", [config, sheet, "--final", approval], false), /stale approval/);
	} finally {
		await rm(dir, { recursive: true, force: true });
	}
});
