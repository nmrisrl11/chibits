import { PauseIcon, PlayIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PlaybackButton({
	playing,
	onToggle,
	all = false,
}: {
	playing: boolean;
	onToggle: () => void;
	all?: boolean;
}) {
	const Icon = playing ? PauseIcon : PlayIcon;

	return (
		<Button onClick={onToggle} className={all ? "max-[440px]:size-8 max-[440px]:p-0" : undefined}>
			<Icon className="fill-current" />
			<span className={all ? "max-[440px]:sr-only" : undefined}>
				{playing ? "Pause" : "Play"}
				{all ? " all" : ""}
			</span>
		</Button>
	);
}
