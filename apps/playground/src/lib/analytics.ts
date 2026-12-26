import brand from "./brand.json" with { type: "json" };

type Action =
	| "coffee_clicked"
	| "reference_example_opened"
	| "character_selected"
	| "inspector_opened"
	| "download_requested"
	| "component_copied"
	| "manual_copy_offered"
	| "guide_opened"
	| "install_command_copied"
	| "prompt_copied"
	| "github_clicked"
	| "control_used";

type Control = "play" | "pause" | "replay" | "speed" | "size" | "shadows" | "step" | "scrub";

export type GuideContext = {
	installationScope: "project" | "global";
	workflow: "one_pass" | "guided";
};

export function track(
	action: Action,
	context?: {
		sheet?: string;
		character?: string;
		control?: Control;
		guide?: GuideContext;
		promptSource?: "guide" | "reference" | "inspector";
		copyType?: "install" | "prompt" | "component";
	},
) {
	try {
		const key = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim();
		const browser = navigator as Navigator & { globalPrivacyControl?: boolean };

		if (
			process.env.NODE_ENV !== "production" ||
			process.env.NEXT_PUBLIC_CHIBITS_PRODUCTION !== "true" ||
			!key?.startsWith("phc_") ||
			location.origin !== brand.url ||
			location.pathname !== "/" ||
			!document.querySelector("[data-playground]") ||
			new URLSearchParams(location.search).get("chibits_qa") === "1" ||
			!browser.onLine ||
			browser.webdriver ||
			browser.globalPrivacyControl ||
			browser.doNotTrack === "1"
		)
			return;

		const match = context?.sheet?.match(/\/mascots\/([a-z-]+)\/([a-z0-9-]+)\.webp(?:\?|$)/);
		const character = match?.[1] ?? context?.character?.toLowerCase();

		if (context?.sheet && !match) return;

		if (character && !/^[a-z-]+$/.test(character)) return;

		void fetch("https://us.i.posthog.com/i/v0/e/", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			credentials: "omit",
			redirect: "error",
			referrerPolicy: "no-referrer",
			keepalive: true,
			body: JSON.stringify({
				api_key: key,
				event: "chibits_" + action,
				distinct_id: crypto.randomUUID(),
				properties: {
					app: "chibits",
					reporting_period: "launch_v1",
					installation_scope: context?.guide?.installationScope,
					workflow: context?.guide?.workflow,
					prompt_source: context?.promptSource,
					copy_type: context?.copyType,
					character,
					pose: match?.[2],
					control: context?.control,
					$process_person_profile: false,
					$geoip_disable: true,
				},
			}),
		}).catch(() => {});
	} catch {
		// Blocked analytics must never interrupt the playground.
	}
}
