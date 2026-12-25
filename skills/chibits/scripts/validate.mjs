import { readJson, validate } from "./animation.mjs";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { reviewSheet, requireReview } from "./review.mjs";

const [, , config, sheet, mode, approval] = process.argv;
const animation = await readJson(config);

console.log(validate(animation), "cells");
assert(!mode || mode === "--final", "Expected --final");

if (sheet) {
	const report = await reviewSheet(await readFile(sheet), animation);

	console.log(JSON.stringify(report, null, 2));

	if (mode) await requireReview(report, approval);
}
