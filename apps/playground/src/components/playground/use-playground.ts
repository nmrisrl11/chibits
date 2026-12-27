import { useState } from "react";
import { characters } from "@/data/animations";
import { usePlayback } from "@/hooks/use-playback";

export function usePlayground() {
	const [character, setCharacter] = useState<keyof typeof characters>("Chibi & Bit");
	const collection = characters[character];
	const [playing, setPlaying] = usePlayback();
	const [shadow, setShadow] = useState(true);
	const [speed, setSpeed] = useState(1);
	const [size, setSize] = useState(144);
	const [run, setRun] = useState(0);

	return {
		character,
		setCharacter,
		collection,
		playing,
		setPlaying,
		shadow,
		setShadow,
		speed,
		setSpeed,
		size,
		resize: setSize,
		run,
		setRun,
	};
}
