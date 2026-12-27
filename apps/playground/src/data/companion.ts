import clips from "../components/companion/clips.json" with { type: "json" };

export const posters = ["chibi/hello", "chibi/idle", "nomer/wave", "nomer/celebrate"];

export function companionPath(key: string) {
	return "/mascots/companion/" + key.replace("/", "-") + ".avif";
}

export const companionPaths = [...Object.keys(clips), ...posters].map(companionPath);
