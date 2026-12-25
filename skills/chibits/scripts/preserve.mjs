import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { lstatSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, resolve, isAbsolute, sep } from "node:path";
import { prepare } from "./private.mjs";

const [mode, name, ...roots] = process.argv.slice(2);

assert(
	["save", "check"].includes(mode) && name && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(name),
	"Usage: preserve.mjs save name paths... | check name",
);
prepare(".mascot/baselines");

const file = join(".mascot/baselines", name + ".json");
const entries = new Map();

function local(input) {
	const key = relative(process.cwd(), resolve(input));

	assert(
		key &&
			!isAbsolute(key) &&
			!key
				.split(sep)
				.some((part) => ["..", ".mascot", ".git", "node_modules", ".next"].includes(part)),
		"Use project source or asset paths",
	);

	let current = ".";

	for (const part of key.split(sep)) {
		current = join(current, part);
		assert(!lstatSync(current).isSymbolicLink(), "Unexpected link: " + key);
	}

	return key;
}

function digest(key) {
	assert(lstatSync(key).isFile(), "Expected file");

	return createHash("sha256").update(readFileSync(key)).digest("hex");
}

function collect(path) {
	const key = local(path);

	if (lstatSync(key).isDirectory()) {
		for (const child of readdirSync(key)) collect(join(key, child));
	} else entries.set(key, digest(key));
}

if (mode === "save") {
	for (const path of roots) collect(path);

	assert(entries.size, "No files selected");
	writeFileSync(file, JSON.stringify([...entries], null, 2), { flag: "wx" });
	console.log("Protected", entries.size, "files");
} else {
	assert(!roots.length && lstatSync(file).isFile(), "Expected a saved baseline");

	const saved = JSON.parse(readFileSync(file, "utf8"));

	assert(Array.isArray(saved) && saved.length, "Empty baseline");

	const failures = [];

	for (const [key, hash] of saved) {
		try {
			if (digest(local(key)) !== hash) failures.push(key);
		} catch {
			failures.push(key);
		}
	}

	assert(!failures.length, "Changed or missing: " + failures.join(", "));
	console.log("Unchanged", saved.length, "files");
}
