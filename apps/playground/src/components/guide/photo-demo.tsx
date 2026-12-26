"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";
import { Chibit } from "chibits";
import { reference, wave } from "@/data/reference";
import { assetUrl } from "@/lib/assets";
import { usePlayback } from "@/hooks/use-playback";
import { usePlaygroundDialog } from "../dialog-provider";
import { Button } from "../ui/button";
import { SkillGuide } from "./skill-guide";

const animation = { ...wave, src: assetUrl(wave.src) };
const desktop = "(min-width: 48rem)";

function subscribe(onChange: () => void) {
	const media = matchMedia(desktop);

	media.addEventListener("change", onChange);

	return () => media.removeEventListener("change", onChange);
}

export function PhotoDemo() {
	const visible = useSyncExternalStore(
		subscribe,
		() => matchMedia(desktop).matches,
		() => false,
	);
	const [playing, setPlaying] = usePlayback();
	const { covered } = usePlaygroundDialog();
	const Icon = playing ? PauseIcon : PlayIcon;

	return (
		<figure className="hidden flex-col items-center gap-2 justify-self-center md:flex">
			<div className="relative flex items-center">
				<div className="aspect-3/4 w-24 -rotate-9 rounded-md bg-white p-1 shadow-md ring-1 ring-black/10 lg:w-28">
					<Image
						draggable={false}
						unoptimized
						src={assetUrl(reference.photo)}
						width={512}
						height={512}
						alt="AI-generated photo of Lina wearing a yellow beanie and red jacket"
						title="Reference photo for Lina’s waving Chibit"
						className="size-full rounded-xs object-cover"
					/>
				</div>
				<svg
					aria-hidden="true"
					viewBox="0 0 72 40"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
					className="absolute top-0 left-[36%] w-[23%] text-muted-foreground"
				>
					<path d="M3 30Q29 -8 66 22M52 24L67 23L62 9" />
				</svg>
				<svg
					aria-hidden="true"
					viewBox="0 0 40 40"
					fill="none"
					stroke="currentColor"
					strokeWidth="3.5"
					strokeLinecap="round"
					className="absolute top-[13%] right-[6%] w-[11%] text-highlight"
				>
					<path d="M6 17 12 3M15 24Q23 16 32 13M19 33 33 32" />
				</svg>
				<div className="grid aspect-square w-44 grid-cols-1 place-items-center lg:w-56">
					{visible && (
						<Chibit
							animation={animation}
							size={224}
							label="Lina as a waving Chibit"
							playing={playing && !covered}
							respectReducedMotion={false}
						/>
					)}
				</div>
			</div>
			<figcaption className="flex items-center text-muted-foreground">
				<SkillGuide photo />
				<Button
					variant="ghost"
					size="icon"
					aria-label={playing ? "Pause Lina’s wave" : "Play Lina’s wave"}
					onClick={() => setPlaying(!playing)}
				>
					<Icon />
				</Button>
			</figcaption>
		</figure>
	);
}
