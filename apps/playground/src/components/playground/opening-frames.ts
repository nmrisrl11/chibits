import { useEffect, useState } from "react";
import type { Animation } from "chibits";

const frames = new Map([
	["nomer/wave", "/nomer-wave.avif"],
	["nomer/celebrate", "/nomer-celebrate.avif"],
]);

export function openingFrame(key: string) {
	return frames.get(key);
}

export function firstFrame({ poseKey, preview }: { poseKey: string; preview: Animation }) {
	const poster = openingFrame(poseKey);

	if (!poster) return preview;

	return {
		...preview,
		src: poster,
		columns: 1,
		rows: 1,
		sequence: [0],
		durations: [preview.durations[0]],
	};
}

export function usePreview(key: string, preview: Animation, visible: boolean) {
	const poster = openingFrame(key);
	const [ready, setReady] = useState("");

	useEffect(() => {
		if (!poster || !visible || ready === preview.src) return;

		const sheet = new Image();

		sheet.onload = () => setReady(preview.src);
		sheet.src = preview.src;

		return () => {
			sheet.onload = null;
		};
	}, [poster, preview.src, ready, visible]);

	if (!poster || ready === preview.src) return preview;

	return firstFrame({ poseKey: key, preview });
}
