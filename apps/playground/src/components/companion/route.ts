import { assetUrl } from "@/lib/assets";
import { companionPath } from "@/data/companion";
import type { Animation } from "chibits";
import clips from "./clips.json";

export type Action = keyof typeof clips;

export function sheet(action: Action): Animation {
	return { ...clips[action], src: assetUrl(companionPath(action)) };
}

type Cue = { action: Action; to?: number; repeats?: number; reverse?: boolean };

export const home = 0.15;

export const route: Cue[] = [
	{ action: "peek" },
	{ action: "climb" },
	{ action: "hello" },
	{ action: "walk", to: 0.46 },
	{ action: "jump", to: 0.51 },
	{ action: "thinking" },
	{ action: "story" },
	{ action: "run", to: 0.86 },
	{ action: "look-up" },
	{ action: "sit-down" },
	{ action: "sit", repeats: 4 },
	{ action: "sleep", repeats: 3 },
	{ action: "stand-up" },
	{ action: "turn" },
	{ action: "return", to: home },
	{ action: "turn", reverse: true },
	{ action: "idle", repeats: 2 },
	{ action: "oops" },
	{ action: "sit-down" },
	{ action: "sit", repeats: 5 },
	{ action: "stand-up" },
];

export function plan(index: number, width: number, size: number) {
	const cue = route[index];
	const from = route.slice(0, index).findLast((item) => item.to !== undefined)?.to ?? home;
	const to = cue.to ?? from;
	const animation = sheet(cue.action);
	let sequence = animation.sequence;
	let durations = animation.durations;

	if (cue.action === "turn") {
		sequence = sequence.slice(0, 6);

		if (cue.reverse) sequence.reverse();

		durations = [120, 100, 95, 95, 120, 160];
	}

	const stride = size * (cue.action === "run" ? 1.45 : 0.92);
	const cycles =
		cue.repeats ??
		(to === from || cue.action === "jump"
			? 1
			: Math.max(1, Math.round((Math.abs(to - from) * width) / stride)));
	const duration = durations.reduce((sum, v) => sum + v, 0);

	return { from, to, sequence, durations, duration, total: cycles * duration, action: cue.action };
}
