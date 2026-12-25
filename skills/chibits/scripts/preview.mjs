import { readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import assert from "node:assert/strict";
import { inspect, readJson } from "./animation.mjs";

const [output, ...inputs] = process.argv.slice(2);

assert(
	output?.endsWith(".html") && inputs.length,
	"Usage: node preview.mjs review.html config.json ...",
);

const items = [];

for (const input of inputs) {
	const name = basename(input);
	const bytes = await readFile(
		input.endsWith(".json") ? join(dirname(input), basename(input, ".json") + ".webp") : input,
	);
	let a;
	let report;

	if (input.endsWith(".json")) {
		a = await readJson(input);
		report = await inspect(bytes, a);
	} else {
		assert(/\.(png|webp)$/i.test(input), "Expected a PNG or WebP pose or JSON configuration");
		a = { columns: 1, rows: 1, sequence: [0], durations: [1000] };
	}

	const type = input.toLowerCase().endsWith(".png") ? "png" : "webp";

	items.push({
		...a,
		report,
		name: basename(dirname(input)) + " / " + name,
		bytes: bytes.length,
		url: "data:image/" + type + ";base64," + bytes.toString("base64"),
	});
}

const template = await readFile(
	new URL("../assets/templates/review.html", import.meta.url),
	"utf8",
);
const player = await readFile(new URL("../assets/templates/player.js", import.meta.url), "utf8");
const data = JSON.stringify(items).replaceAll("<", "\\u003c");

await writeFile(
	output,
	template.replace("/*player*/", () => player).replace("/*data*/", () => data),
	{ flag: "wx" },
);
console.log(output, items.length, "items");
