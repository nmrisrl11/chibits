import { sheetFilename } from "./assets.ts";
import type { Animation } from "chibits";

export function createChibitSource(source: string, animation: Animation, name: string): string {
	const filename = sheetFilename(animation.src);
	const config = JSON.stringify({ ...animation, src: "/" + filename }, null, 2);

	return (
		source.trim() +
		"\n\n// Place " +
		filename +
		" in public/ and render <Chibit />.\nconst preset: Animation = " +
		config +
		";\n\nexport default function Chibit(props: Omit<Parameters<typeof ChibitPlayer>[0], 'animation'>) {\n  return <ChibitPlayer animation={preset} label=" +
		JSON.stringify(name) +
		" {...props} />;\n}\n"
	);
}
