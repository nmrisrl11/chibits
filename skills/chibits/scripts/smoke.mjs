import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { resolve } from "node:path";

const [url, ...steps] = process.argv.slice(2);
const target = new URL(url);

assert(
	["localhost", "127.0.0.1", "[::1]"].includes(target.hostname) &&
		["http:", "https:"].includes(target.protocol) &&
		steps.length,
	"Use a local URL followed by sheet names",
);

const load = createRequire(resolve(".mascot/browser/package.json"));
const { chromium } = load("playwright-core");
const browser = await chromium.launch({
	channel: process.env.CHIBITS_BROWSER || (process.platform === "win32" ? "msedge" : "chrome"),
});

async function exercise(width, reducedMotion) {
	const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion });
	const errors = [];

	page.on("pageerror", (error) => errors.push(error.message));
	await page.goto(url);

	for (const step of steps) {
		const split = step.indexOf("=");
		const name = split < 0 ? step : step.slice(0, split);

		assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name), "Expected a sheet basename");

		if (split >= 0) await page.locator(step.slice(split + 1)).click({ timeout: 5000 });

		const sprite = page.locator('span[style*="/' + name + '.webp"]:visible').first();

		await sprite.waitFor({ timeout: 5000 });

		const positions = await sprite.evaluate(async (el) => {
			const image = new Image();

			image.src = getComputedStyle(el).backgroundImage.slice(5, -2);
			await image.decode();

			const seen = new Set();
			const until = performance.now() + 2500;

			while (performance.now() < until) {
				seen.add(getComputedStyle(el).backgroundPosition);
				await new Promise((done) => setTimeout(done, 40));
			}

			return seen.size;
		});

		assert(
			reducedMotion === "reduce" ? positions === 1 : positions > 1,
			name + " unexpected playback at " + width,
		);
		assert(
			await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
			"Horizontal overflow",
		);
		console.log(width, reducedMotion, name, positions, "positions");
	}

	assert.deepEqual(errors, []);
	await page.close();
}

try {
	await Promise.all([exercise(1280, "no-preference"), exercise(390, "reduce")]);
} finally {
	await browser.close();
}
