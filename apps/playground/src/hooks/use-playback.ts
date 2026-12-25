import { useEffect, useState } from "react";

export function usePlayback() {
	const [playing, setPlaying] = useState(false);

	useEffect(() => {
		const media = matchMedia("(prefers-reduced-motion: reduce)");

		const sync = () => {
			if (media.matches) setPlaying(false);
		};

		const start = requestAnimationFrame(() => setPlaying(!media.matches));

		media.addEventListener("change", sync);

		return () => {
			cancelAnimationFrame(start);
			media.removeEventListener("change", sync);
		};
	}, []);

	return [playing, setPlaying] as const;
}
