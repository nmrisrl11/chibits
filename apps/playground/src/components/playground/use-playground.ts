import { useState, useEffect, useRef } from "react";
import { characters } from "@/data/animations";

export function usePlayground() {
	const [character, setCharacter] = useState<keyof typeof characters>("Nomer");
	const collection = characters[character];
	const [playing, setPlaying] = useState(false);
	const [shadow, setShadow] = useState(true);
	const [speed, setSpeed] = useState(1);
	const [size, setSize] = useState(144);
	const pending = useRef<number | undefined>(undefined);

	function resize([value]: number[]) {
		if (pending.current !== undefined) cancelAnimationFrame(pending.current);

		pending.current = requestAnimationFrame(() => {
			pending.current = undefined;
			setSize(value);
		});
	}

	useEffect(
		() => () => {
			if (pending.current !== undefined) cancelAnimationFrame(pending.current);
		},
		[],
	);

	const [run, setRun] = useState(0);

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
		resize,
		run,
		setRun,
	};
}
