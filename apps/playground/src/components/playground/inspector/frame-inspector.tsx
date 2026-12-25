import { track } from "@/lib/analytics";
import { sheetFilename } from "@/lib/assets";
import { Slider } from "@/components/ui/slider";
import { DownloadSheet } from "./download-sheet";
import { CopyComponent } from "./copy-component";
import { useState, useEffect, useEffectEvent, useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Chibit, type Animation } from "chibits";
import { Button } from "@/components/ui/button";
import {
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { PlaybackButton } from "../controls/playback-button";

type Props = {
	name: string;
	animation: Animation;
	playing: boolean;
	shadow: boolean;
	speed: number;
};

export function FrameInspector({ name, animation, playing, shadow, speed }: Props) {
	const [frame, setFrame] = useState<number | undefined>(playing ? undefined : 0);
	const [current, setCurrent] = useState(0);
	const count = animation.rows * animation.columns;

	const title = useRef<HTMLHeadingElement>(null);
	const pauseForMotion = useEffectEvent(() => setFrame((value) => value ?? current));

	useEffect(() => {
		const media = matchMedia("(prefers-reduced-motion: reduce)");

		function change() {
			if (media.matches) pauseForMotion();
		}

		media.addEventListener("change", change);

		return () => media.removeEventListener("change", change);
	}, []);

	function move(delta: number) {
		track("control_used", { sheet: animation.src, control: "step" });
		setFrame(((frame ?? current) + delta + count) % count);
	}

	return (
		<DialogContent
			onOpenAutoFocus={(event) => {
				if (title.current) {
					event.preventDefault();
					title.current.focus();
				}
			}}
			className="subtle-scrollbar max-h-[95dvh] grid-cols-1 overflow-y-auto"
		>
			<DialogHeader>
				<DialogTitle ref={title} tabIndex={-1} className="mr-8">
					{name}
				</DialogTitle>
				<DialogDescription>
					{animation.columns} × {animation.rows} sprite sheet · {count} frames
				</DialogDescription>
			</DialogHeader>
			<div className="flex justify-center rounded-xl border sprite-stage px-3 pt-10 pb-4">
				<Chibit
					respectReducedMotion={false}
					animation={animation}
					size={256}
					playing={frame === undefined}
					frameIndex={frame}
					shadow={shadow}
					speed={speed}
					onFrame={setCurrent}
				/>
			</div>
			<div className="flex flex-wrap items-center justify-between gap-2">
				<PlaybackButton
					playing={frame === undefined}
					onToggle={() => {
						track("control_used", {
							sheet: animation.src,
							control: frame === undefined ? "pause" : "play",
						});
						setFrame(frame === undefined ? current : undefined);
					}}
				/>
				<div className="flex items-center gap-2">
					<Button
						variant="outline"
						size="icon"
						aria-label="Previous frame"
						onClick={() => move(-1)}
					>
						<ChevronLeftIcon />
					</Button>
					<span className="min-w-14 text-center font-mono text-xs">
						{(frame ?? current) + 1} / {count}
					</span>
					<Button variant="outline" size="icon" aria-label="Next frame" onClick={() => move(1)}>
						<ChevronRightIcon />
					</Button>
				</div>
			</div>
			<Slider
				min={0}
				max={count - 1}
				name="frame"
				aria-label="Frame"
				aria-valuetext={(frame ?? current) + 1 + " of " + count}
				value={[frame ?? current]}
				onValueChange={([v]) => setFrame(v)}
				onValueCommit={() => track("control_used", { sheet: animation.src, control: "scrub" })}
			/>
			<div className="grid gap-2 sm:grid-cols-2">
				<DownloadSheet src={animation.src} name={name} />
				<CopyComponent animation={animation} name={name} />
			</div>
			<p className="text-xs text-muted-foreground">
				Save the code as <code>chibit.tsx</code> and put <code>{sheetFilename(animation.src)}</code>{" "}
				in <code>public/</code>. Render the default export as <code>&lt;Chibit /&gt;</code>.
			</p>
			<p className="text-xs text-muted-foreground">
				The code is MIT licensed. Mascot artwork is reserved. Use your own sheet for public
				projects.
			</p>
		</DialogContent>
	);
}
