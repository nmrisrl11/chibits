import { useEffect, useRef, useState } from "react";
import { plan, route, sheet } from "./route";
import type { Action } from "./route";

type Pose = { action: Action; frame: number };

export function useJourney(active: boolean, size: number) {
	const track = useRef<HTMLSpanElement>(null);
	const progress = useRef({ index: 0, elapsed: 0 });
	const [pose, setPose] = useState<Pose | null>(null);

	useEffect(() => {
		if (!track.current || !active) return;

		const node = track.current;

		const cursor = progress.current;
		let generation = 0;
		let lastFrame = -1;
		let timer = 0;
		let raf = 0;
		let last = 0;
		let cue: ReturnType<typeof plan>;

		function advance() {
			cursor.index = (cursor.index + 1) % route.length;

			if (cursor.index === 0) cursor.index = 2;

			cursor.elapsed = 0;
			start();
		}

		function tick() {
			const now = performance.now();

			cursor.elapsed += now - last;
			last = now;

			const { action, from, to, total, duration, sequence, durations } = cue;
			// Keep both feet planted during the jump anticipation and landing.
			const travel =
				action === "jump"
					? (cursor.elapsed - durations[0]) /
						(total - durations[0] - durations[durations.length - 1])
					: cursor.elapsed / total;
			const fraction = Math.min(1, Math.max(0, travel));

			node.style.transform = "translateX(" + (from + (to - from) * fraction) * 100 + "%)";

			if (cursor.elapsed >= total) {
				advance();

				return;
			}

			let remaining = cursor.elapsed % duration;
			let step = 0;

			while (step < sequence.length - 1 && remaining >= durations[step]) {
				remaining -= durations[step++];
			}

			const frame = sequence[step];

			if (frame !== lastFrame) {
				lastFrame = frame;
				setPose({ action, frame });
			}

			if (from !== to) raf = requestAnimationFrame(tick);
			else timer = window.setTimeout(tick, Math.ceil(durations[step] - remaining));
		}

		function start() {
			cue = plan(cursor.index, node.clientWidth, size);

			lastFrame = -1;

			const request = ++generation;
			const image = new Image();

			image.src = sheet(cue.action).src;
			image.decode().then(
				() => {
					if (generation !== request) return;

					last = performance.now();
					tick();
				},
				() => {
					if (generation === request) timer = window.setTimeout(advance, 1000);
				},
			);
		}

		function visibility() {
			generation++;
			cancelAnimationFrame(raf);
			clearTimeout(timer);

			if (!document.hidden) start();
		}

		if (!document.hidden) start();

		document.addEventListener("visibilitychange", visibility);

		return () => {
			generation++;
			cancelAnimationFrame(raf);
			clearTimeout(timer);
			document.removeEventListener("visibilitychange", visibility);
		};
	}, [active, size]);

	return { track, pose };
}
