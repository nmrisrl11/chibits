import { track } from "@/lib/analytics";
import { RotateCcwIcon } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { characters } from "@/data/animations";
import { Chibit } from "chibits";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { PlaybackButton } from "./playback-button";
import { firstFrame } from "../opening-frames";
import type { usePlayground } from "../use-playground";

export function Toolbar({
	character,
	setCharacter,
	playing,
	setPlaying,
	shadow,
	setShadow,
	speed,
	setSpeed,
	size,
	resize,
	run,
	setRun,
}: ReturnType<typeof usePlayground>) {
	return (
		<div className="mt-5 mb-4 flex flex-wrap items-center justify-between gap-3 text-sm">
			<div className="flex flex-wrap items-center gap-2 max-[360px]:gap-1 max-md:w-full">
				<Select
					name="character"
					value={character}
					onValueChange={(value) => {
						if (Object.hasOwn(characters, value) && value !== character) {
							setCharacter(value as keyof typeof characters);
							track("character_selected", { character: value });
						}
					}}
				>
					<SelectTrigger
						aria-label="Character"
						className="border-foreground/25 font-medium shadow-xs hover:border-ring max-[360px]:px-1.5 max-md:grow data-open:border-ring"
					>
						<SelectValue>
							<Chibit
								animation={firstFrame(characters[character][0])}
								size={24}
								playing={false}
								shadow={false}
							/>
							{character}
						</SelectValue>
					</SelectTrigger>
					<SelectContent position="popper">
						<SelectGroup>
							{Object.entries(characters).map(([name, poses]) => (
								<SelectItem key={name} value={name} textValue={name}>
									<Chibit animation={poses[0].preview} size={36} playing={false} shadow={false} />
									{name}
								</SelectItem>
							))}
						</SelectGroup>
					</SelectContent>
				</Select>
				<PlaybackButton
					all
					playing={playing}
					onToggle={() => {
						track("control_used", { character, control: playing ? "pause" : "play" });
						setPlaying(!playing);
					}}
				/>
				<Button
					variant="outline"
					size="icon"
					aria-label="Replay all"
					title="Replay all"
					onClick={() => {
						track("control_used", { character, control: "replay" });
						setRun(run + 1);
						setPlaying(true);
					}}
				>
					<RotateCcwIcon />
				</Button>
				<Select
					name="playback-speed"
					value={String(speed)}
					onValueChange={(v) => {
						setSpeed(Number(v));
						track("control_used", { character, control: "speed" });
					}}
				>
					<SelectTrigger aria-label="Playback speed">
						<SelectValue />
					</SelectTrigger>
					<SelectContent position="popper">
						<SelectGroup>
							{[0.25, 0.5, 1, 1.5, 2].map((s) => (
								<SelectItem key={s} value={String(s)}>
									{s}×
								</SelectItem>
							))}
						</SelectGroup>
					</SelectContent>
				</Select>
			</div>
			<div className="flex flex-wrap items-center gap-3 max-md:w-full">
				<div className="flex items-center gap-2 max-md:flex-1">
					Size
					<Slider
						name="sprite-size"
						aria-label="Size"
						aria-valuetext={size + " pixels"}
						min={80}
						max={168}
						step={8}
						value={[size]}
						onValueChange={resize}
						onValueCommit={() => track("control_used", { character, control: "size" })}
						className="w-28 max-md:w-auto max-md:flex-1"
					/>
					<span className="w-11 font-mono text-xs text-muted-foreground">{size}px</span>
				</div>
				<label className="flex cursor-pointer items-center gap-2 border-l pl-3">
					Shadows
					<Switch
						name="shadows"
						checked={shadow}
						onCheckedChange={(checked) => {
							setShadow(checked);
							track("control_used", { character, control: "shadows" });
						}}
					/>
				</label>
			</div>
		</div>
	);
}
