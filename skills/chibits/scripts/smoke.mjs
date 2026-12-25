import { readJson, validate } from "./animation.mjs";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { resolve } from "node:path";

const args = process.argv.slice(2);
const controls = args.includes("--controls");
const [url, ...steps] = args.filter((arg) => arg !== "--controls");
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

		const config = await readJson(
			resolve(process.env.CHIBITS_CONFIG_DIR || "src/chibits", name + ".json"),
		);

		validate(config);
		assert(config.src.endsWith("/" + name + ".webp"), "Mismatched config");

		const duration = config.durations.reduce((a, b) => a + b, 0);
		const expected = [...new Set(config.sequence)].sort((a, b) => a - b);

		async function observe(ms) {
			return sprite.evaluate(
				async (el, { ms, columns, rows }) => {
					const image = new Image();

					image.src = getComputedStyle(el).backgroundImage.slice(5, -2);
					await image.decode();

					const seen = new Set();
					let previous,
						changes = 0;

					function sample() {
						const style = getComputedStyle(el);
						const x = Math.round((parseFloat(style.backgroundPositionX) * (columns - 1)) / 100);
						const y = Math.round((parseFloat(style.backgroundPositionY) * (rows - 1)) / 100);
						const pos = y * columns + x;

						if (previous !== undefined && previous !== pos) changes++;

						previous = pos;
						seen.add(pos);
					}

					const observer = new MutationObserver(sample);

					observer.observe(el, { attributes: true, attributeFilter: ["style"] });
					sample();
					await new Promise((done) => setTimeout(done, ms));
					observer.disconnect();

					if (!el.isConnected) throw Error("Sprite unmounted during playback");

					return { positions: [...seen].sort((a, b) => a - b), changes };
				},
				{ ms, columns: config.columns, rows: config.rows },
			);
		}

		const windowMs = Math.ceil(duration * 1.2 + 150);
		const normal = await observe(windowMs);

		assert.deepEqual(
			normal.positions,
			reducedMotion === "reduce" ? [config.sequence[0]] : expected,
			name + " unexpected playback at " + width,
		);

		if (controls && reducedMotion !== "reduce") {
			assert(expected.length > 1, "Controls require animation");

			const toggle = page.locator('[data-chibits="playback"]');
			const speed = page.locator('[data-chibits="speed"]');

			await toggle.click({ timeout: 4000 });
			assert.equal((await observe(windowMs)).changes, 0, "Pause failed");
			await toggle.click({ timeout: 4000 });

			const resumed = await observe(2 * windowMs);

			assert.deepEqual(resumed.positions, expected, "Resume failed");
			await speed.click({ timeout: 4000 });

			const slow = await observe(2 * windowMs);

			assert.deepEqual(slow.positions, expected, "Half speed missed frames");
			assert(
				slow.changes < resumed.changes && slow.changes > 0,
				"Half speed did not slow playback",
			);
			await speed.click({ timeout: 4000 });
			console.log(name, "pause, resume and half speed passed");
		}

		assert(
			await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
			"Horizontal overflow",
		);
		console.log(width, reducedMotion, name, normal.positions.length, "positions");
	}

	assert.deepEqual(errors, []);
	await page.close();
}

try {
	await Promise.all([exercise(1280, "no-preference"), exercise(390, "reduce")]);
} finally {
	await browser.close();
}
