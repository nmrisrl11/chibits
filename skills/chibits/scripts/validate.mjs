import { readJson, validate } from "./animation.mjs";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { reviewSheet, requireReview } from "./review.mjs";

const args = process.argv.slice(2);
const json = args.includes("--json");
const [config, sheet, mode, approval, extra] = args.filter((arg) => arg !== "--json");

assert(
	config && sheet !== "--final" && !extra && (!mode || mode === "--final"),
	"Usage: validate.mjs config.json [sheet.webp [--final [review.json]]] [--json]",
);

const animation = await readJson(config);

const cells = validate(animation);

if (!json) console.log(cells, "cells");
else if (!sheet) console.log(JSON.stringify({ cells }));

if (sheet) {
	const report = await reviewSheet(await readFile(sheet), animation);

	console.log(JSON.stringify(json ? { cells, ...report } : report, null, 2));

	if (mode) await requireReview(report, approval);
}
