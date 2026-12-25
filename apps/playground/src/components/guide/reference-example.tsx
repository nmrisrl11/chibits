import { track, type GuideContext } from "@/lib/analytics";
import Image from "next/image";
import { useState } from "react";
import { Snippet } from "./snippet";
import { Chibit } from "chibits";
import { reference, wave } from "@/data/reference";
import { assetUrl } from "@/lib/assets";
import { usePlayback } from "@/hooks/use-playback";
import { PlayIcon, PauseIcon } from "lucide-react";

const animation = { ...wave, src: assetUrl(wave.src) };

const stages = [
	{ label: "Photo", file: "photo", alt: "Lina in a yellow beanie, red jacket and cuffed jeans" },
	{
		label: "Chibit",
		file: "character",
		alt: "Illustrated Lina with a larger head, freckles and the same outfit",
	},
] as const;

function WaveExample() {
	const [playing, setPlaying] = usePlayback();
	const Icon = playing ? PauseIcon : PlayIcon;

	return (
		<figure>
			<div className="mb-1 grid aspect-square min-w-0 grid-cols-1 place-items-center rounded-md bg-muted">
				<Chibit
					animation={animation}
					size={160}
					label="Lina waving hello"
					playing={playing}
					respectReducedMotion={false}
				/>
			</div>
			<figcaption>
				<button
					type="button"
					className="inline-flex min-h-6 items-center gap-1 rounded-sm text-foreground hover:underline"
					onClick={() => setPlaying(!playing)}
				>
					<Icon aria-hidden className="size-3" />
					{playing ? "Pause" : "Play"}
					<span className="sr-only"> Lina’s wave</span>
				</button>
			</figcaption>
		</figure>
	);
}

export function ReferenceExample({ guide, expanded }: { guide: GuideContext; expanded: boolean }) {
	const [open, setOpen] = useState(expanded);
	const guided = guide.workflow === "guided";
	const prompt =
		"$chibits Turn my attached image into a full-body chibi. Keep the face, hairstyle, outfit and colors recognizable. Animate a friendly wave with both feet planted. " +
		(guided
			? "Wait for my approval after the character, wave pose and animated preview before integrating into React."
			: "Create the artwork, validate the loop and integrate it into my React app in one pass. Include the offline preview.");

	return (
		<details
			className="mt-3 rounded-lg border px-3"
			open={open}
			onToggle={(event) => {
				if (event.currentTarget.open && !open) track("reference_example_opened", { guide });

				setOpen(event.currentTarget.open);
			}}
		>
			<summary className="cursor-pointer py-3 font-medium">From photo to Chibit</summary>
			{open && (
				<div className="grid grid-cols-1 gap-3 pb-3">
					<div className="grid grid-cols-3 gap-2 text-center text-xs text-muted-foreground">
						{stages.map((stage) => (
							<figure key={stage.file}>
								<Image
									draggable={false}
									unoptimized
									src={assetUrl(reference[stage.file])}
									width={512}
									height={512}
									alt={stage.alt}
									className="mb-1 aspect-square w-full rounded-md bg-muted object-contain"
								/>
								<figcaption className="leading-6">{stage.label}</figcaption>
							</figure>
						))}
						<WaveExample />
					</div>
					<p>
						Lina’s photo is AI-generated. Attach your own photo, sketch or illustration in Codex and
						describe what to keep.
					</p>
					<Snippet
						guide={guide}
						referencePrompt
						key={prompt}
						label="example prompt"
						text={prompt}
					/>
				</div>
			)}
		</details>
	);
}
