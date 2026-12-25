import assert from "node:assert/strict";
import { readFile, writeFile, mkdir, lstat } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { readJson } from "./animation.mjs";
import { requireReview, reviewSheet } from "./review.mjs";

const inputs = process.argv.slice(2);

assert(inputs.length, "Usage: node handoff.mjs path/to/action.json ...");

const app = await readJson("package.json");

assert(app.dependencies?.react || app.devDependencies?.react, "Run from a React project");

const files = new Map();
const skill = dirname(import.meta.dirname);
const source = "src/chibits";
const assets = "public/mascots";

async function stat(path) {
	try {
		return await lstat(path);
	} catch (e) {
		if (e.code !== "ENOENT") throw e;
	}
}

for (const dir of ["src", source, "public", assets]) {
	const info = await stat(dir);

	assert(!info || info.isDirectory(), "Expected a local directory at " + dir);
}

files.set(source + "/chibit.tsx", await readFile(join(skill, "assets/templates/chibit.tsx")));
files.set(source + "/LICENSE", await readFile(join(skill, "LICENSE")));

for (const input of inputs) {
	const name = basename(input, ".json");

	assert(
		input.endsWith(".json") && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(name),
		"Expected kebab-case action.json",
	);

	const config = await readJson(input);
	const dir = dirname(input);
	const bytes = await readFile(join(dir, name + ".webp"));
	const report = await reviewSheet(bytes, config);

	await requireReview(report, join(dir, "review.json"));

	const asset = assets + "/" + name + ".webp";

	assert(!files.has(asset), "Duplicate action " + name);
	files.set(asset, bytes);

	const runtime = { src: "/mascots/" + name + ".webp" };

	for (const field of [
		"columns",
		"rows",
		"sequence",
		"durations",
		"scale",
		"baseline",
		"shadowWidth",
		"shadowScale",
	])
		runtime[field] = config[field];

	files.set(source + "/" + name + ".json", Buffer.from(JSON.stringify(runtime, null, 2) + "\n"));
}

for (const [path, bytes] of files) {
	const info = await stat(path);

	if (!info) continue;

	assert(info.isFile() && (await readFile(path)).equals(bytes), "Destination conflict at " + path);
	files.delete(path);
}

for (const [path, bytes] of files) {
	await mkdir(dirname(path), { recursive: true });
	await writeFile(path, bytes, { flag: "wx" });
	console.log(path);
}

console.log(
	"Import Chibit and the action JSON from src/chibits. Mount in the requested UI and test the built app.",
);
