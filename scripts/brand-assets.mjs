import facePaths from "../apps/playground/src/lib/face.json" with { type: "json" };
import site from "../apps/playground/src/lib/brand.json" with { type: "json" };
import { mkdir, writeFile, readFile } from "node:fs/promises";
import sharp from "sharp";
import opentype from "opentype.js";

const app = "apps/playground/src/app/";
const pub = "apps/playground/public/";
const brand = "docs/brand/chibits";

await mkdir("docs/brand", { recursive: true });

const font = async (weight, mono = false) =>
	opentype.parse(
		Uint8Array.from(
			await readFile(
				(mono
					? "node_modules/geist/dist/fonts/geist-mono/GeistMono-"
					: "node_modules/geist/dist/fonts/geist-sans/Geist-") +
					weight +
					".ttf",
			),
		).buffer,
	);

const bold = await font("Bold"),
	regular = await font("Regular"),
	mono = await font("Medium", true);

const svg = (body, w = 24, h = w) =>
	'<svg xmlns="http://www.w3.org/2000/svg" width="' +
	w +
	'" height="' +
	h +
	'" viewBox="0 0 ' +
	w +
	" " +
	h +
	'">' +
	body +
	"</svg>";

const c = '<path d="' + facePaths.outline + '"/>';

const eye = (x) => '<rect x="' + x + '" y="10" width="2.5" height="4.5" rx="1.25"/>';

const stroke = (d) =>
	'<path d="' +
	d +
	'" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>';

const faces = {
	logo: eye(10) + eye(15),
	wink: eye(10) + stroke(facePaths.wink),
	happy: stroke(facePaths.happy),
};

const mark = (face = "logo", color = "#171717") =>
	'<g color="' + color + '" fill="currentColor">' + c + faces[face] + "</g>";

for (const face of Object.keys(faces))
	await writeFile(brand + "-" + face + ".svg", svg(mark(face)));

await writeFile(
	app + "icon.svg",
	svg("<style>@media(prefers-color-scheme:dark){g{color:white}}</style>" + mark()),
);

const word = bold.getPath(site.name, 119, 83, 88, { letterSpacing: -0.052 }).toPathData(2);
const lockup =
	'<g transform="scale(4.5)">' +
	mark("logo", "inherit") +
	'</g><path fill="currentColor" d="' +
	word +
	'"/>';

for (const [suffix, color] of [
	["", "#171717"],
	["-inverse", "#fff"],
])
	await writeFile(
		brand + "-wordmark" + suffix + ".svg",
		svg('<g color="' + color + '">' + lockup + "</g>", 406, 108),
	);

const render = (src, size) =>
	sharp(Buffer.from(src), { density: Math.ceil((size * 144) / 24) })
		.resize(size, size)
		.png({ palette: true, compressionLevel: 9 })
		.toBuffer();

const tile = (scale) =>
	svg(
		'<rect width="24" height="24" fill="#171717"/><g transform="translate(' +
			(12 - 12 * scale) +
			" " +
			(12 - 12 * scale) +
			") scale(" +
			scale +
			')">' +
			mark("logo", "white") +
			"</g>",
	);

for (const size of [192, 512])
	await writeFile(pub + "icons/chibits-" + size + ".png", await render(tile(0.8), size));

await writeFile(pub + "icons/chibits-maskable-512.png", await render(tile(0.72), 512));
await writeFile(app + "apple-icon.png", await render(tile(0.8), 180));

const sizes = [16, 32, 48];
const header = Buffer.alloc(6 + 16 * sizes.length);

header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);

const parts = [header];

for (const [i, size] of sizes.entries()) {
	const png = await render(svg(mark()), size);
	const pos = 6 + 16 * i;

	header[pos] = header[pos + 1] = size;
	header.writeUInt16LE(1, pos + 4);
	header.writeUInt16LE(32, pos + 6);
	header.writeUInt32LE(png.length, pos + 8);
	header.writeUInt32LE(
		parts.reduce((n, p) => n + p.length, 0),
		pos + 12,
	);
	parts.push(png);
}

await writeFile(app + "favicon.ico", Buffer.concat(parts));

const text = (s, x, y, size, width, f = bold, fill = "#171717") =>
	'<path transform="translate(' +
	x +
	" " +
	y +
	") scale(" +
	width / f.getAdvanceWidth(s, size) +
	' 1)" fill="' +
	fill +
	'" d="' +
	f.getPath(s, 0, 0, size).toPathData(2) +
	'"/>';

const face = (expression, x, y, z, a = 0, color = "#171717") =>
	'<g transform="translate(' +
	x +
	" " +
	y +
	") rotate(" +
	a +
	") scale(" +
	z +
	') translate(-12 -12)">' +
	mark(expression, color) +
	"</g>";

let art =
	'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><pattern id="p" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="1.15" fill="#dcdcdc"/></pattern></defs><rect width="1200" height="630" fill="#fafafa"/><rect width="1200" height="630" fill="url(#p)"/>';

art +=
	face("logo", 104, 118, 2.3) +
	text(site.name, 142, 132, 40, 130) +
	text("Tiny characters.", 76, 292, 80, 549) +
	text("Big personality.", 76, 376, 80, 537) +
	text(site.tagline, 80, 449, 32, 416, regular, "#535353");

const command = "npx skills add " + new URL(site.repository).pathname.slice(1);

art +=
	'<rect x="80" y="482" width="514" height="62" rx="12" fill="#202020"/><path d="M101 504l10 9-10 9m14 0h10" stroke="#bbb" fill="none" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>' +
	text(command, 142, 521, 22, 430, mono, "#fff");
art += '<g transform="translate(905 315) rotate(-7)">';

// Feather the paper shadow with nested low-opacity rectangles.
for (let i = 22; i > 0; i--)
	art +=
		'<rect x="' +
		(-201 - i) +
		'" y="' +
		(-188 - i) +
		'" width="' +
		(402 + 2 * i) +
		'" height="' +
		(402 + 2 * i) +
		'" rx="' +
		(27 + i) +
		'" fill="black" opacity=".004"/>';

art +=
	'<rect x="-201" y="-201" width="402" height="402" rx="27" fill="white" stroke="#bcbcbc" stroke-width="2"/><path d="M-67 -201V201 M67 -201V201 M-201 -67H201 M-201 67H201" stroke="#ddd" stroke-width="2" stroke-dasharray="6 5"/>';

// Draw the selected frame last so its edges overlap the grid.
const expressions = ["logo", "wink", "happy", "wink", "happy", "logo", "happy", "logo", "wink"];
const tilts = [0, -9, 8, 8, 0, -6, -8, 4, 10];

for (const i of [0, 1, 2, 3, 5, 6, 7, 8, 4]) {
	if (i === 4)
		art +=
			'<rect x="-73" y="-69" width="146" height="146" rx="21" opacity=".13"/><rect x="-73" y="-73" width="146" height="146" rx="21" fill="#171717"/>';

	art += face(
		expressions[i],
		((i % 3) - 1) * 134,
		(Math.floor(i / 3) - 1) * 134,
		i === 4 ? 4 : 3.28,
		tilts[i],
		i === 4 ? "white" : "#171717",
	);
}

art +=
	'</g><g stroke="#171717" stroke-linecap="round" stroke-width="6" fill="none"><path d="M609 154l-27 -12 M625 135l-16 -27 M648 126l-1 -21 M1162 464l17 9 M1150 485l12 17"/></g><path fill="#171717" d="M1077 52q2 23 23 25 -21 2 -23 25 -3 -23 -23 -25 20 -2 23 -25 M699 493q3 30 29 32 -26 3 -29 32 -3 -29 -29 -32 26 -2 29 -32 M665 471q1 13 13 15 -12 2 -13 15 -2 -13 -14 -15 12 -2 14 -15"/></svg>';
await sharp(Buffer.from(art), { density: 216 })
	.resize(1200, 630)
	.removeAlpha()
	.greyscale()
	.png({ compressionLevel: 9, palette: true, colours: 128, dither: 0 })
	.toFile(app + "opengraph-image.png");

await writeFile(
	app + "opengraph-image.alt.txt",
	site.name +
		" — Tiny characters. Big personality. " +
		site.tagline +
		". A nine-frame sheet shows the logo winking and smiling. Install with " +
		command +
		".\n",
);
