import test from "node:test";
import assert from "node:assert/strict";
import { track } from "../apps/playground/src/lib/analytics.ts";

test("Production actions omit URLs and use independent identities", async (t) => {
	const requests = [];
	const location = { origin: "https://chibits.vercel.app", pathname: "/" };
	const browser = { onLine: true };
	let gallery = true;
	const mocks = {
		location,
		navigator: browser,
		document: { querySelector: () => gallery },
		fetch: async (url, options) => {
			requests.push({ url, options });
			throw Error("blocked");
		},
	};

	for (const [key, value] of Object.entries(mocks)) {
		const old = Object.getOwnPropertyDescriptor(globalThis, key);

		Object.defineProperty(globalThis, key, { value, configurable: true });
		t.after(() => {
			if (old) Object.defineProperty(globalThis, key, old);
			else delete globalThis[key];
		});
	}

	const env = process.env;

	t.after(() => {
		process.env = env;
	});
	process.env = {
		...env,
		NODE_ENV: "production",
		NEXT_PUBLIC_CHIBITS_PRODUCTION: "true",
		NEXT_PUBLIC_POSTHOG_KEY: "phc_mock",
	};

	const sheet = "https://cdn.example/mascots/dog/fetch.webp?secret=hidden";

	track("download_requested", { sheet });
	track("component_copied", { sheet });
	assert.equal(requests.length, 2);

	const [a, b] = requests.map(({ url, options }) => {
		assert.equal(url, "https://us.i.posthog.com/i/v0/e/");
		assert.equal(options.credentials, "omit");
		assert.equal(options.referrerPolicy, "no-referrer");

		return JSON.parse(options.body);
	});

	assert.notEqual(a.distinct_id, b.distinct_id);
	assert.equal(a.event, "chibits_download_requested");
	assert.equal(b.event, "chibits_component_copied");
	assert.deepEqual(a.properties, {
		app: "chibits",
		reporting_period: "launch_v1",
		character: "dog",
		pose: "fetch",
		$process_person_profile: false,
		$geoip_disable: true,
	});
	track("inspector_opened", { sheet: "unknown" });
	location.search = "?chibits_qa=1";
	track("coffee_clicked");
	location.search = "";
	gallery = false;
	track("github_clicked");
	gallery = true;

	for (const [object, key, value] of [
		[location, "origin", "https://preview.example"],
		[location, "pathname", "/404"],
		[browser, "globalPrivacyControl", true],
		[browser, "webdriver", true],
		[browser, "onLine", false],
		[browser, "doNotTrack", "1"],
		[process.env, "NODE_ENV", "development"],
		[process.env, "NEXT_PUBLIC_CHIBITS_PRODUCTION", "false"],
		[process.env, "NEXT_PUBLIC_POSTHOG_KEY", ""],
	]) {
		const previous = object[key];

		object[key] = value;
		track("guide_opened");

		if (previous === undefined) delete object[key];
		else object[key] = previous;
	}

	assert.equal(requests.length, 2);

	const guide = { installationScope: "global", workflow: "guided" };

	track("prompt_copied", { guide, promptSource: "reference", copyType: "prompt" });
	track("reference_example_opened", { guide });
	track("coffee_clicked");
	track("manual_copy_offered", { copyType: "component", sheet });

	const events = requests.slice(2).map((r) => JSON.parse(r.options.body));

	assert.deepEqual(
		events.map((e) => e.event),
		[
			"chibits_prompt_copied",
			"chibits_reference_example_opened",
			"chibits_coffee_clicked",
			"chibits_manual_copy_offered",
		],
	);
	assert.equal(events[0].properties.installation_scope, "global");
	assert.equal(events[0].properties.workflow, "guided");
	assert.equal(events[0].properties.prompt_source, "reference");
	assert.equal(events[3].properties.copy_type, "component");
	assert.equal(events[3].properties.pose, "fetch");
});
