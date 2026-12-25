import { inspect, readJson, validate } from "./animation.mjs";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const [, , config, sheet, mode, approval] = process.argv;
const animation = await readJson(config);

console.log(validate(animation), "cells");
assert(!mode || mode === "--final", "Expected --final");

if (sheet) {
	const bytes = await readFile(sheet);
	const report = await inspect(bytes, animation);
	const digest = createHash("sha256").update(bytes).update(JSON.stringify(animation)).digest("hex");

	console.log(JSON.stringify({ ...report, digest }, null, 2));

	if (mode && (report.alphaReview.length || report.review.length)) {
		assert(approval, "Review flagged regions before handoff");

		const reviewed = await readJson(approval);

		assert(
			reviewed.digest === digest && typeof reviewed.notes === "string" && reviewed.notes.trim(),
			"Missing review notes or stale approval",
		);
	}
}
