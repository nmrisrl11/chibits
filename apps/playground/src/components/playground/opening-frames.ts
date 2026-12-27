import { useEffect, useState } from "react";
import type { Animation } from "chibits";

import { companionPath, posters } from "../../data/companion.ts";
import { assetUrl } from "../../lib/assets.ts";

export function openingFrame(key: string) {
	return posters.includes(key) ? assetUrl(companionPath(key)) : undefined;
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
