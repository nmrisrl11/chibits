import { companionPaths } from "../apps/playground/src/data/companion.ts";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import {
	S3Client,
	HeadObjectCommand,
	PutObjectCommand,
	GetObjectCommand,
} from "@aws-sdk/client-s3";
import { inspect } from "../skills/chibits/scripts/animation.mjs";
import { characters } from "../apps/playground/src/data/animations.ts";
import { reference, wave } from "../apps/playground/src/data/reference.ts";
import sharp from "sharp";
import { resizePreview } from "./resize-preview.mjs";
import { assetsBase, previewCell, previewPath } from "../apps/playground/src/lib/assets.ts";

const { values, positionals } = parseArgs({
	allowPositionals: true,
	options: {
		sync: { type: "boolean" },
		previews: { type: "boolean" },
		companion: { type: "boolean" },
		reference: { type: "boolean" },
		"dry-run": { type: "boolean" },
		verify: { type: "boolean" },
	},
});

assert(
	positionals.length === (values.sync ? 0 : 1),
	"Pass one gallery file to assets:upload or no files to assets:sync",
);
assert(!(values.verify && values["dry-run"]), "Choose one read-only mode");
assert(!values.reference || (values.sync && !values.previews), "Use --reference with sync only");

assert(
	!values.companion || (values.sync && !values.reference && !values.previews),
	"Use --companion with sync only",
);

const cache = "public, max-age=31536000, immutable";
const bucket = "assets";
const prefix = new URL(assetsBase).pathname.slice(1);

assert(/^chibits\/v[1-9]\d*$/.test(prefix), "Invalid versioned prefix");

const gallery = Object.values(characters)
	.flat()
	.map(({ animation }) => {
		const path = animation.src.slice(animation.src.lastIndexOf("/mascots/")).split("?")[0];

		assert(/^\/mascots\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(path));

		const keyPath = values.previews ? previewPath(path) : path;

		return {
			animation,
			file: resolve("examples" + path),
			Key: prefix + keyPath,
			url: assetsBase + keyPath,
		};
	});

const extras = values.companion
	? companionPaths
	: values.reference
		? Object.values(reference)
		: null;
const entries = extras
	? extras.map((path) => ({
			animation: path === wave.src ? wave : null,
			file: resolve("examples" + path),
			Key: prefix + path,
			url: assetsBase + path,
		}))
	: gallery;

assert.equal(new Set(entries.map((e) => e.Key)).size, entries.length, "Duplicate object key");

const plan = values.sync ? entries : entries.filter((e) => e.file === resolve(positionals[0]));

assert(plan.length, "Expected an active gallery sheet under examples/mascots");

const files = [];

for (const entry of plan) {
	let Body = await readFile(entry.file);

	if (!entry.animation) {
		const meta = await sharp(Body).metadata();

		if (values.companion)
			assert(
				meta.format === "heif" && (meta.hasAlpha || entry.Key.endsWith("/display-lina-photo.avif")),
				entry.file,
			);
		else assert(meta.format === "webp" && meta.width === 512 && meta.height === 512);

		files.push({ ...entry, Body });
		continue;
	}

	const { size } = await inspect(Body, entry.animation);

	if (values.previews) {
		assert(size > previewCell, "Preview must be smaller than its source");

		const originalBytes = Body.length;

		const resized = await resizePreview(
			Body,
			entry.animation.columns * previewCell,
			entry.animation.rows * previewCell,
			entry.Key,
		);

		Body = await resized.webp({ quality: 84, alphaQuality: 100, effort: 5 }).toBuffer();

		const preview = await inspect(Body, entry.animation);

		assert.equal(preview.size, previewCell);
		assert(Body.length < originalBytes, "Preview did not reduce bytes: " + entry.file);
	}

	files.push({ ...entry, Body });
}

function contentType(path) {
	return path.endsWith(".avif") ? "image/avif" : "image/webp";
}

function disposition(path) {
	if (values.previews || extras) return "inline";

	return 'attachment; filename="' + path.split("/").pop() + '"';
}

async function verify({ url, Body }) {
	const response = await fetch(url, { signal: AbortSignal.timeout(15000) });

	assert.equal(response.status, 200, url);
	assert.equal(response.headers.get("content-disposition"), disposition(url));
	assert.equal(response.headers.get("content-type"), contentType(url));
	assert.match(response.headers.get("cache-control") ?? "", /max-age=31536000/);
	assert.match(response.headers.get("cache-control") ?? "", /immutable/);
	assert(Body.equals(Buffer.from(await response.arrayBuffer())), "Public file mismatch " + url);
	console.log("VERIFIED", url);
}

function client() {
	const {
		R2_ACCOUNT_ID: id,
		R2_ACCESS_KEY_ID: accessKeyId,
		R2_SECRET_ACCESS_KEY: secretAccessKey,
		R2_BUCKET_NAME,
	} = process.env;

	assert(!R2_BUCKET_NAME || R2_BUCKET_NAME === bucket, "Expected assets bucket");
	assert(
		id && /^[a-f0-9]{32}$/i.test(id) && accessKeyId && secretAccessKey,
		"Missing or invalid R2 credentials",
	);

	return new S3Client({
		region: "auto",
		endpoint: "https://" + id + ".r2.cloudflarestorage.com",
		credentials: { accessKeyId, secretAccessKey },
		requestChecksumCalculation: "WHEN_REQUIRED",
	});
}

async function exists(r2, item) {
	const target = { Bucket: bucket, Key: item.Key };
	let info;

	try {
		info = await r2.send(new HeadObjectCommand(target));
	} catch (error) {
		if (error.name === "NotFound" && error.$metadata?.httpStatusCode === 404) return false;

		throw error;
	}
	assert(
		info.ContentDisposition === disposition(item.Key) &&
			info.ContentType === contentType(item.Key) &&
			info.CacheControl === cache &&
			info.ContentLength === item.Body.length,
		"Immutable metadata conflict " + item.Key,
	);

	const result = await r2.send(new GetObjectCommand(target));

	assert(
		item.Body.equals(await result.Body.transformToByteArray()),
		"Immutable content conflict " + item.Key,
	);

	return true;
}

async function sync() {
	const r2 = client();
	const pending = [];

	for (const item of files) {
		const skip = await exists(r2, item);

		console.log(skip ? "SKIP" : "NEW", bucket + "/" + item.Key, item.Body.length);

		if (!skip) pending.push(item);
	}

	console.log(
		values["dry-run"] ? "DRY RUN" : "SYNC",
		files.length,
		"checked",
		pending.length,
		"new",
		pending.reduce((n, item) => n + item.Body.length, 0),
		"bytes",
		cache,
	);

	if (values["dry-run"]) return;

	for (const { Key, Body } of pending) {
		await r2.send(
			new PutObjectCommand({
				Bucket: bucket,
				Key,
				Body,
				IfNoneMatch: "*",
				ContentType: contentType(Key),
				CacheControl: cache,
				ContentDisposition: disposition(Key),
			}),
		);
		console.log("UPLOADED", Key);
	}
}

if (values.verify) {
	for (const item of files) await verify(item);
} else await sync();
