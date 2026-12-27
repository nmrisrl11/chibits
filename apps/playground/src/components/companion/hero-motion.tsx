"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Chibit } from "chibits";
import { PhotoDemo } from "../guide/photo-demo";
import { usePlaygroundDialog } from "../dialog-provider";
import { useCardVisibility } from "../playground/use-card-visibility";

import { home, sheet } from "./route";
import { useJourney } from "./use-journey";

function useMediaQuery(query: string) {
	const subscribe = useCallback(
		(change: () => void) => {
			const media = matchMedia(query);

			media.addEventListener("change", change);

			return () => media.removeEventListener("change", change);
		},
		[query],
	);

	return useSyncExternalStore(
		subscribe,
		() => matchMedia(query).matches,
		() => false,
	);
}

export function HeroMotion() {
	const wide = useMediaQuery("(min-width: 48rem)");
	const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
	const { covered } = usePlaygroundDialog();
	const playing = !reduceMotion && !covered;

	return (
		<>
			<PhotoDemo visible={wide} playing={playing} />
			<Companion playing={playing} wide={wide} reduceMotion={reduceMotion} />
		</>
	);
}

function Companion({
	playing,
	wide,
	reduceMotion,
}: {
	playing: boolean;
	wide: boolean;
	reduceMotion: boolean;
}) {
	const { stage, visible } = useCardVisibility();
	const size = wide ? 64 : 52;
	const { track, pose } = useJourney(playing && visible, size);

	const { action, frame } = reduceMotion
		? { action: "sit" as const, frame: 0 }
		: (pose ?? { action: null, frame: 0 });
	const offset = action === "peek" ? [86, 49, 14, 0][frame] : 0;
	const masked = action === "peek" || action === "climb";

	return (
		<span
			aria-hidden="true"
			ref={stage}
			className="pointer-events-none absolute inset-x-0 bottom-0 h-16 overflow-x-clip select-none"
		>
			<span
				ref={track}
				className="absolute inset-0"
				style={{ right: size, transform: "translateX(" + home * 100 + "%)" }}
			>
				{action && (
					<span
						className="absolute left-0 leading-none"
						style={{ bottom: -size * 0.05, clipPath: masked ? "inset(0 0 5%)" : undefined }}
					>
						<span className="block" style={{ transform: "translateY(" + offset / 2.88 + "%)" }}>
							<Chibit animation={sheet(action)} size={size} frameIndex={frame} shadow={false} />
						</span>
					</span>
				)}
			</span>
		</span>
	);
}
