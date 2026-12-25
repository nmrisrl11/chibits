import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { inspect, readJson } from "./animation.mjs";

export async function reviewSheet(bytes, animation) {
	const report = await inspect(bytes, animation);
	const hash = createHash("sha256").update(bytes).update(JSON.stringify(animation));

	if (report.warnings.length) hash.update(JSON.stringify(report.warnings));

	const digest = hash.digest("hex");

	return { ...report, digest };
}

export async function requireReview(report, path) {
	if (!report.alphaReview.length && !report.review.length && !report.warnings.length) return;

	assert(path, "Review flagged regions before handoff");

	const approval = await readJson(path);

	assert(
		approval.digest === report.digest &&
			typeof approval.notes === "string" &&
			approval.notes.trim(),
		"Missing review notes or stale approval",
	);
}
