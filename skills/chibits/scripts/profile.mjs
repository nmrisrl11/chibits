import assert from "node:assert/strict";
import { lstatSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve, join, extname } from "node:path";
import { prepare } from "./private.mjs";

const [mode, ...args] = process.argv.slice(2);
const valid = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function folder(root) {
	const dir = resolve(root, ".mascot");
	const stat = lstatSync(dir, { throwIfNoEntry: false });

	if (!stat) return;

	assert(stat.isDirectory(), "Expected a local .mascot directory");

	return dir;
}

if (mode === "list") {
	for (const root of args.length ? args : ["."]) {
		const dir = folder(root);

		if (!dir) continue;

		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			if (entry.isFile() && entry.name.endsWith(".md") && valid.test(entry.name.slice(0, -3)))
				console.log(join(dir, entry.name));
		}
	}
} else {
	const [root, slug, still] = args;

	assert(
		mode === "import" && root && slug && valid.test(slug) && args.length <= 3,
		"Usage: profile.mjs list [projects...] | import project slug [still.png]",
	);

	const dir = folder(root);

	assert(dir, "No .mascot directory");
	assert(
		!still || /^[a-zA-Z0-9_-]+\.(png|webp)$/.test(still),
		"Expected a single PNG or WebP filename",
	);

	const inputs = [slug + ".md"];

	if (still) inputs.push(still);

	const files = inputs.map((name) => {
		const file = join(dir, name);

		assert(lstatSync(file).isFile(), "Expected a regular file");

		const data = readFileSync(file);
		const dest = join(".mascot", slug + extname(name));

		if (name === still) {
			const png = data.subarray(0, 8).toString("hex") === "89504e470d0a1a0a";
			const webp =
				data.toString("ascii", 0, 4) === "RIFF" && data.toString("ascii", 8, 12) === "WEBP";

			assert(name.endsWith(".png") ? png : webp, "Invalid image");
		}

		return { dest, data };
	});

	prepare();

	if (still)
		files[0].data = Buffer.concat([
			files[0].data,
			Buffer.from("\nImported concept: " + slug + extname(still) + "\n"),
		]);

	for (const { dest, data } of files) {
		const stat = lstatSync(dest, { throwIfNoEntry: false });

		assert(
			!stat || (stat.isFile() && readFileSync(dest).equals(data)),
			"Refusing to replace " + dest,
		);
	}

	for (const { dest, data } of files) {
		if (!lstatSync(dest, { throwIfNoEntry: false })) writeFileSync(dest, data, { flag: "wx" });

		console.log(dest);
	}
}
