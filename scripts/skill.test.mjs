import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { alignment, checkContacts, movement } from "../skills/chibits/scripts/motion.mjs";
import { spawnSync } from "node:child_process";
import sharp from "sharp";
import { resizePreview } from "./resize-preview.mjs";
import { inspect, validate, readJson } from "../skills/chibits/scripts/animation.mjs";

const root = "skills/chibits/";
const recipe = await readJson(root + "assets/templates/recipe.json");
const source = "examples/mascots/nomer/wave.webp";

function run(command, args, ok = true, cwd = process.cwd()) {
	const result = spawnSync(
		process.execPath,
		[resolve(root + "scripts/" + command + ".mjs"), ...args],
		{
			cwd,
			encoding: "utf8",
		},
	);

	assert.equal(result.status === 0, ok, result.stderr);

	return result.stderr;
}

test("The installed skill points to faithful single-frame playground references", async () => {
	const instructions = await readFile(root + "SKILL.md", "utf8");
	const guide = await readFile(root + "references/art-direction.md", "utf8");

	for (const [name, pose] of [
		["nomer", "wave"],
		["tala", "water"],
	]) {
		const file = "assets/style/" + name + ".png";

		assert(instructions.includes("](" + file + ")"));
		assert(guide.includes("](../" + file + ")"));

		const still = await sharp(root + file)
			.raw()
			.toBuffer({ resolveWithObject: true });
		const frame = await sharp("examples/mascots/" + name + "/" + pose + ".webp")
			.extract({ left: 0, top: 0, width: 288, height: 288 })
			.raw()
			.toBuffer();

		assert.equal(still.info.width, 288);
		assert.equal(still.info.height, 288);
		assert.equal(still.info.channels, 4);
		assert(still.data.equals(frame), name + " differs from its playground sprite");
	}
});

test("The documented wave configuration matches the packing recipe", async () => {
	assert.deepEqual(await readJson(root + "assets/templates/wave.json"), recipe.animation);
});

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
	assert.match(run("pack", [join(temp, "missing.json"), v1], false), /EEXIST.*v2/);

	const first = join(v1, "wave.json");

	run("validate", [first, join(v1, "wave.webp")]);

	for (const withSheet of [false, true]) {
		const result = spawnSync(
			process.execPath,
			[
				root + "scripts/validate.mjs",
				first,
				...(withSheet ? [join(v1, "wave.webp")] : []),
				"--json",
			],
			{ encoding: "utf8" },
		);

		assert.equal(result.status, 0, result.stderr);

		const report = JSON.parse(result.stdout);

		assert.equal(report.cells, 6);

		if (withSheet) assert.match(report.digest, /^[a-f0-9]{64}$/);
	}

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
	assert.match(run("pack", [config, v1], false), /EEXIST.*v3/);

	const report = await inspect(await readFile(join(v2, "wave.webp")), recipe.animation);

	assert.equal(report.size, 224);

	const aligned = join(temp, "planted");

	await writeFile(config, JSON.stringify({ ...recipe, input: files, anchors: "soles" }));
	run("pack", [config, aligned]);

	const planted = await inspect(await readFile(join(aligned, "wave.webp")), recipe.animation);
	const floor = planted.bounds.map((b) => b[3]);

	assert(Math.max(...floor) - Math.min(...floor) <= 2);

	const review = join(temp, "review.html");

	run("preview", [review, files[0], first, join(v2, "wave.json")]);

	const html = await readFile(review, "utf8");

	assert.match(html, /data:image\/webp;base64,/);
	assert.match(html, /Inspect ·/);
	assert.match(html, /similar crops near/);
	assert.match(html, /"alphaReview":/);
	assert(!html.includes("/*player*/") && !html.includes("/*data*/"));
	assert.match(run("preview", [review, first], false), /EEXIST/);
	await writeFile(config, JSON.stringify({ ...recipe, offsets: { 0: [200, 0] } }));
	assert.match(run("pack", [config, join(temp, "invalid")], false), /Offset clips/);
});

test("Measured anchors, alternating strides and the playback seam", () => {
	assert.deepEqual(
		alignment(
			[
				[8, 10],
				[11, 9],
			],
			2,
		),
		[
			[0, 0],
			[-3, 1],
		],
	);
	assert.throws(() => alignment([[0, 1]], 2), /anchor/);

	const runPlan = {
		type: "run",
		contacts: [
			{ step: 0, foot: "left", arm: "right" },
			{ step: 2, foot: "right", arm: "left" },
		],
	};

	checkContacts(runPlan, [0, 1, 2, 3]);
	assert.throws(() => checkContacts(runPlan, [0, 1, 0, 2]), /Alternate/);
	runPlan.contacts[1].arm = "right";
	assert.throws(() => checkContacts(runPlan, [0, 1, 2, 3]), /Opposite/);

	const data = Buffer.alloc(4 * 4 * 5 * 4, 255);

	for (let y = 0; y < 4; y++)
		for (let x = 0; x < 20; x++)
			data.fill(Math.floor(x / 4) * 60, (20 * y + x) * 4, (20 * y + x) * 4 + 3);

	const scan = () =>
		movement(data, 20, 4, { columns: 5, sequence: [0, 1, 2, 3, 4] }, Array(5).fill([0, 0, 3, 3]));

	assert(scan().includes("Abrupt transition 4 → 0"));
	assert(scan().includes("Check palette against cell 0 in cell 4"));
	data.fill(255);
	assert.match(scan()[0], /Nearly identical/);
});

test("Setup preserves profiles and handoff checks reviews, conflicts and runtime data", async (t) => {
	const dir = await mkdtemp(join(tmpdir(), "chibits-flow-"));

	t.after(() => rm(dir, { recursive: true, force: true, maxRetries: 5 }));

	const setup = () => run("check-tools", ["--setup", "--character", "pip"], true, dir);

	setup();

	const profile = join(dir, ".mascot/pip.md");

	await writeFile(profile, "Pip");
	setup();
	assert.equal(await readFile(profile, "utf8"), "Pip");
	assert.match(run("check-tools", ["--setup", "--character", "../test"], false, dir), /kebab-case/);
	await writeFile(join(dir, "package.json"), JSON.stringify({ dependencies: { react: "19" } }));

	const config = join(dir, "wave.json");
	const sheet = join(dir, "wave.webp");
	const a = { ...recipe.animation, transparentRuns: [], privateNotes: "draft" };

	await writeFile(config, JSON.stringify(a));
	await writeFile(sheet, await readFile(source));

	const { reviewSheet } = await import("../skills/chibits/scripts/review.mjs");
	const { digest } = await reviewSheet(await readFile(sheet), a);

	const exportFiles = (ok = true) => run("handoff", [config], ok, dir);

	assert.match(exportFiles(false), /review.json/);
	await writeFile(join(dir, "review.json"), JSON.stringify({ digest, notes: "Fixture" }));
	exportFiles();
	exportFiles();
	assert.deepEqual(await readJson(join(dir, "src/chibits/wave.json")), recipe.animation);
	assert.deepEqual(await readFile(join(dir, "public/mascots/wave.webp")), await readFile(source));

	const player = join(dir, "src/chibits/chibit.tsx");

	await writeFile(player, "existing");
	assert.match(exportFiles(false), /Destination conflict/);
	assert.equal(await readFile(player, "utf8"), "existing");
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

test("Every gallery pose has a distinct copyable Codex prompt", async () => {
	const { characters } = await import("../apps/playground/src/data/animations.ts");
	const { posePrompt } = await import("../apps/playground/src/data/pose-prompts.ts");
	const prompts = new Set();

	for (const { poseKey, animation } of Object.values(characters).flat()) {
		const prompt = posePrompt(poseKey);

		assert.match(prompt, /^\$chibits /);
		assert.doesNotMatch(prompt, /undefined/);
		assert(animation.src.includes("/mascots/" + poseKey + ".webp"));
		assert(!prompts.has(prompt));
		prompts.add(prompt);
	}
});

test("Opening stills are transparent and preserve the gallery playback settings", async () => {
	const { characters } = await import("../apps/playground/src/data/animations.ts");
	const { firstFrame } =
		await import("../apps/playground/src/components/playground/opening-frames.ts");
	const { previewCell } = await import("../apps/playground/src/lib/assets.ts");

	for (const pose of [characters.Nomer, characters["Chibi & Bit"]].flatMap((group) =>
		group.slice(0, 2),
	)) {
		const still = firstFrame(pose);
		const metadata = await sharp("examples" + still.src).metadata();

		assert.equal(metadata.width, previewCell);
		assert.equal(metadata.height, previewCell);
		assert(metadata.hasAlpha);
		assert.deepEqual(still, {
			...pose.preview,
			src: "/mascots/companion/" + pose.poseKey.replace("/", "-") + ".avif",
			columns: 1,
			rows: 1,
			sequence: [0],
			durations: [pose.preview.durations[0]],
		});
	}

	assert.equal(firstFrame(characters.Nomer[2]), characters.Nomer[2].preview);
});

test("Every gallery preset matches a unique transparent sheet", async () => {
	const { characters } = await import("../apps/playground/src/data/animations.ts");
	const seen = new Set();

	assert.deepEqual(Object.keys(characters), [
		"Chibi & Bit",
		"Nomer",
		"Tala",
		"Tibo",
		"Dog",
		"Cat",
		"Byte",
		"Mochi",
		"Sprout",
		"Codi",
		"Claudie",
	]);

	for (const items of Object.values(characters)) assert.equal(items.length, 6);

	for (const { animation } of Object.values(characters).flat()) {
		assert(!seen.has(animation.src), animation.src);
		seen.add(animation.src);

		const path = animation.src.slice(animation.src.lastIndexOf("/mascots/"));

		assert(path.startsWith("/mascots/"));
		await inspect("examples" + path, animation);
	}
});

test("Linear previews and original sheets keep clear margins and no isolated haze at both sizes", async () => {
	const { characters } = await import("../apps/playground/src/data/animations.ts");

	for (const { animation } of [
		...characters["Chibi & Bit"],
		...characters.Byte,
		...characters.Mochi,
		...characters.Sprout,
		...characters.Codi,
		...characters.Claudie,
	]) {
		const path = animation.src.slice(animation.src.lastIndexOf("/mascots/"));
		const bytes = await readFile("examples" + path);
		const preview = await resizePreview(
			bytes,
			animation.columns * 192,
			animation.rows * 192,
			"chibits/v1" + path.replace("/mascots/", "/previews-192/"),
		);
		const small = await preview.webp({ quality: 84, alphaQuality: 100, effort: 5 }).toBuffer();

		assert(small.length < bytes.length, path);

		for (const sheet of [bytes, small]) {
			const { data, info } = await sharp(sheet)
				.extractChannel("alpha")
				.raw()
				.toBuffer({ resolveWithObject: true });
			const size = info.width / animation.columns;

			for (let pixel = 0; pixel < data.length; pixel++) {
				if (!data[pixel]) continue;

				const x = pixel % size;
				const y = Math.floor(pixel / info.width) % size;

				if (x < 2 || y < 2 || x >= size - 2 || y >= size - 2)
					assert.fail(path + " crossed the cell margin");

				if (data[pixel] >= 100) continue;

				let supported = false;

				for (let dy = -2; dy <= 2 && !supported; dy++) {
					for (let dx = -2; dx <= 2; dx++) {
						if (data[pixel + dy * info.width + dx] > 140) {
							supported = true;
							break;
						}
					}
				}

				if (!supported) assert.fail(path + " isolated alpha at pixel " + pixel);
			}
		}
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
			src: animation.src.includes("/mascots/chibi/")
				? animation.src
						.replace("/mascots/chibi/", "/mascots/companion/display-")
						.replace(".webp", ".avif")
				: animation.src.replace("/mascots/", "/previews-192/"),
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

		const result = spawnSync(
			process.execPath,
			[root + "scripts/validate.mjs", config, sheet, "--json"],
			{
				encoding: "utf8",
			},
		);

		assert.equal(result.status, 0, result.stderr);

		const { digest } = JSON.parse(result.stdout);

		await writeFile(approval, JSON.stringify({ digest, notes: "Synthetic test fixture" }));
		run("validate", [config, sheet, "--final", approval, "--json"]);
		await writeFile(approval, JSON.stringify({ digest: "old", notes: "Previously approved" }));
		assert.match(
			run("validate", [config, sheet, "--final", approval, "--json"], false),
			/stale approval/,
		);
	} finally {
		await rm(dir, { recursive: true, force: true });
	}
});
test("Project profiles are explicit, private, repeatable and never replaced", async (t) => {
	const sourceDir = await mkdtemp(join(tmpdir(), "profile-source-"));
	const target = await mkdtemp(join(tmpdir(), "profile-target-"));

	t.after(async () => {
		for (const dir of [sourceDir, target])
			await rm(dir, { recursive: true, force: true, maxRetries: 5 });
	});
	run("check-tools", ["--setup", "--character", "mika"], true, sourceDir);
	await writeFile(join(sourceDir, ".mascot/mika.md"), "Mika");
	await sharp(source).png().toFile(join(sourceDir, ".mascot/concept.png"));

	const list = spawnSync(
		process.execPath,
		[resolve(root + "scripts/profile.mjs"), "list", sourceDir],
		{ encoding: "utf8", cwd: target },
	);

	assert.equal(list.status, 0);
	assert.equal(list.stdout.trim(), join(sourceDir, ".mascot/mika.md"));

	const args = ["import", sourceDir, "mika", "concept.png"];

	run("profile", args, true, target);
	run("profile", args, true, target);
	assert.equal(await readFile(join(target, ".mascot/.gitignore"), "utf8"), "*\n");
	assert.deepEqual(
		await readFile(join(target, ".mascot/mika.png")),
		await readFile(join(sourceDir, ".mascot/concept.png")),
	);
	assert.match(
		run("profile", ["import", sourceDir, "mika", "../concept.png"], false, target),
		/single PNG/,
	);
	await writeFile(join(target, ".mascot/mika.md"), "Existing");
	assert.match(run("profile", args, false, target), /Refusing/);
	assert.equal(await readFile(join(target, ".mascot/mika.md"), "utf8"), "Existing");
});

test("Preservation permits additions but detects changed and missing originals", async (t) => {
	const dir = await mkdtemp(join(tmpdir(), "preserve-"));

	t.after(() => rm(dir, { recursive: true, force: true, maxRetries: 5 }));
	await writeFile(join(dir, "page.tsx"), "original");
	await writeFile(join(dir, "wave.webp"), "sprite");

	const save = ["save", "p1", "page.tsx", "wave.webp"];

	run("preserve", save, true, dir);
	await writeFile(join(dir, "think.webp"), "new");
	run("preserve", ["check", "p1"], true, dir);
	await writeFile(join(dir, "page.tsx"), "changed");
	await rm(join(dir, "wave.webp"));
	assert.match(run("preserve", ["check", "p1"], false, dir), /page.tsx, wave.webp/);
	assert.match(run("preserve", ["save", "p1", "page.tsx"], false, dir), /EEXIST/);
	assert.match(run("preserve", ["save", "other", "../"], false, dir), /project source/);
});

test("Continuity normalizes stills and detects upper silhouette drift per cell", async (t) => {
	const dir = await mkdtemp(join(tmpdir(), "continuity-"));

	t.after(() => rm(dir, { recursive: true, force: true, maxRetries: 5 }));

	const block = async (width, height) =>
		sharp({ create: { width, height, channels: 4, background: "red" } })
			.png()
			.toBuffer();

	await writeFile(join(dir, "ref.png"), await block(40, 80));

	const a = { src: "/pair.webp", columns: 2, rows: 1, sequence: [0, 1], durations: [100, 100] };

	await writeFile(join(dir, "pair.json"), JSON.stringify(a));
	await sharp({ create: { width: 200, height: 100, channels: 4, background: "#0000" } })
		.composite([
			{ input: await block(40, 80), top: 10, left: 30 },
			{ input: await block(40, 80), top: 10, left: 130 },
			{ input: await block(80, 30), top: 10, left: 110 },
		])
		.webp({ lossless: true })
		.toFile(join(dir, "pair.webp"));

	const result = spawnSync(
		process.execPath,
		[resolve(root + "scripts/continuity.mjs"), "ref.png", "pair.json"],
		{ cwd: dir, encoding: "utf8" },
	);

	assert.equal(result.status, 2, result.stderr);
	assert.deepEqual(
		JSON.parse(result.stdout).results.map((r) => r.warnings),
		[[], ["upper"]],
	);
});

test("Hero sheets have matching grids and valid frame timings", async () => {
	const clips = await readJson("apps/playground/src/components/companion/clips.json");
	const { companionPaths, companionPath } =
		await import("../apps/playground/src/data/companion.ts");
	const files = await readdir("examples/mascots/companion");

	assert.deepEqual(files.sort(), companionPaths.map((path) => path.split("/").pop()).sort());

	for (const [action, clip] of Object.entries(clips)) {
		const { width, height, hasAlpha } = await sharp("examples" + companionPath(action)).metadata();

		assert.equal(width, 128 * clip.columns, action);
		assert.equal(height, 128 * clip.rows, action);
		assert.ok(hasAlpha, action);
		assert.equal(clip.durations.length, clip.sequence.length, action);
		assert.ok(
			clip.durations.every((ms) => ms > 0),
			action,
		);
		assert.ok(
			clip.sequence.every((i) => Number.isInteger(i) && i >= 0 && i < clip.columns * clip.rows),
			action,
		);
	}
});

test("Compact previews preserve the exact alpha channel and grid of each source", async () => {
	const { characters } = await import("../apps/playground/src/data/animations.ts");
	const { wave } = await import("../apps/playground/src/data/reference.ts");
	const { displayPath, previewCell, previewPath } =
		await import("../apps/playground/src/lib/assets.ts");

	for (const { animation } of [...characters["Chibi & Bit"], { animation: wave }]) {
		const name = animation.src.split("/").pop().replace(".webp", "");
		const original = await readFile("examples" + animation.src);
		const source =
			animation === wave
				? sharp(original)
				: await resizePreview(
						original,
						animation.columns * previewCell,
						animation.rows * previewCell,
						"chibits/v1" + previewPath(animation.src),
					);
		const bytes = await readFile("examples" + displayPath(name));
		const expected = await source
			.extractChannel("alpha")
			.raw()
			.toBuffer({ resolveWithObject: true });
		const actual = await sharp(bytes)
			.extractChannel("alpha")
			.raw()
			.toBuffer({ resolveWithObject: true });

		assert.equal(actual.info.width, expected.info.width, name);
		assert.equal(actual.info.height, expected.info.height, name);
		assert.ok(actual.data.equals(expected.data), name + " changed transparency");
		assert.ok(bytes.length < original.length, name);
	}
});
