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
		<Button onClick={onToggle}>
			<Icon className="fill-current" />
			{playing ? "Pause" : "Play"}
			{all ? " all" : ""}
		</Button>
	);
}
