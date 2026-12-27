import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { characters } from "../apps/playground/src/data/animations.ts";
import { assetsBase, previewPath, requestPath } from "../apps/playground/src/lib/assets.ts";

const app = "apps/playground";
const next = join(app, ".next");
const html = await readFile(join(next, "server/app/index.html"), "utf8");

assert(
	html.includes(assetsBase + previewPath("/mascots/")) &&
		html.includes(assetsBase + "/mascots/companion/chibi-hello.avif") &&
		!html.includes("url(&quot;" + assetsBase + "/mascots/chibi/"),
	"The production gallery must reference R2 previews",
);

const initial = new Set(
	Array.from(html.matchAll(/(?:src|href)="\/_next\/(static\/[^"?]+\.js)/g), (m) => m[1]),
);

assert(initial.size > 0, "No initial JS found");

let raw = 0;
let gzip = 0;

for (const file of initial) {
	const bytes = await readFile(join(next, file));

	raw += bytes.length;
	gzip += gzipSync(bytes).length;
}

console.log("Homepage JS including legacy fallback", raw, "bytes,", gzip, "gzip bytes");

const legacy = Array.from(html.matchAll(/<script[^>]*noModule[^>]*>/gi), (m) => m[0]);

for (const file of initial) {
	if (!legacy.some((tag) => tag.includes(file))) continue;

	const bytes = await readFile(join(next, file));

	raw -= bytes.length;
	gzip -= gzipSync(bytes).length;
}

console.log("Modern homepage JS", raw, "bytes,", gzip, "gzip bytes");

async function audit(root) {
	let total = 0;

	for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
		if (!entry.isFile()) continue;

		const file = join(entry.parentPath, entry.name);
		const bytes = await readFile(file);

		total += bytes.length;
		assert(
			!/\.(?:webp|avif)(?:\.body)?$/i.test(file) &&
				!bytes.includes("ftypavif") &&
				!bytes.includes("data:image/avif;base64,") &&
				!bytes.includes("WEBPVP8") &&
				!bytes.includes("data:image/webp;base64,"),
			"Unexpected bundled mascot asset: " + file,
		);

		if (file.endsWith(".nft.json"))
			assert(!bytes.includes("examples/mascots/"), "Sample trace: " + file);
	}

	console.log(root, total, "bytes, zero WebPs or AVIFs");
}

for (const root of [
	join(next, "static"),
	join(next, "server"),
	join(app, "public"),
	join(app, "out"),
])
	await audit(root);

if (process.argv.includes("--vercel")) {
	const root = ".vercel/output";

	assert(
		!(await readdir(root)).includes("functions"),
		"Unexpected server functions in static build",
	);

	const manifest = JSON.parse(await readFile(join(root, "static/mascots/manifest.json"), "utf8"));
	const expected = Object.values(characters)
		.flat()
		.map(
			({ animation }) =>
				assetsBase +
				requestPath(animation.src.slice(animation.src.lastIndexOf("/mascots/")).split("?")[0]),
		);

	assert.deepEqual(
		manifest.sheets,
		expected,
		"The deployed catalog must match the versioned gallery",
	);
	await audit(join(root, "static"));
	await audit(root);
}
