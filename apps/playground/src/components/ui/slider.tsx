"use client";

import { useEffect, useRef, type ComponentProps, type CSSProperties } from "react";

type Props = Pick<
	ComponentProps<"input">,
	"aria-label" | "aria-valuetext" | "name" | "step" | "className"
> & {
	min: number;
	max: number;
	value: number;
	onValueChange: (value: number) => void;
	onValueCommit: () => void;
};

export function Slider({
	min,
	max,
	value,
	onValueChange,
	onValueCommit,
	className,
	...props
}: Props) {
	const input = useRef<HTMLInputElement>(null);

	// Native change fires when a drag commits. React onChange fires for each movement.
	useEffect(() => {
		const node = input.current;

		node?.addEventListener("change", onValueCommit);

		return () => node?.removeEventListener("change", onValueCommit);
	}, [onValueCommit]);

	const progress = (value - min) / Math.max(1, max - min);

	return (
		<input
			{...props}
			ref={input}
			type="range"
			min={min}
			max={max}
			value={value}
			onChange={(event) => onValueChange(event.currentTarget.valueAsNumber)}
			style={{ "--progress": progress } as CSSProperties}
			className={
				"sprite-range h-6 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground " +
				(className ?? "w-full")
			}
		/>
	);
}
