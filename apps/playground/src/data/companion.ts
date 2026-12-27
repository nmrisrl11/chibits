import { displayPath } from "../lib/assets.ts";
import clips from "../components/companion/clips.json" with { type: "json" };

export const posters = ["chibi/hello", "chibi/idle", "nomer/wave", "nomer/celebrate"];

export function companionPath(key: string) {
	return "/mascots/companion/" + key.replace("/", "-") + ".avif";
}

const displayNames = [
	"hello",
	"idle",
	"thinking",
	"creating",
	"alive",
	"oops",
	"lina-wave",
	"lina-photo",
];

export const companionPaths = [
	...[...Object.keys(clips), ...posters].map(companionPath),
	...displayNames.map(displayPath),
];
