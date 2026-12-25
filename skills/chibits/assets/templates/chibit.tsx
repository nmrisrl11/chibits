"use client";

import { useState, useEffect, useRef } from "react";

export type Animation = {
	src: string;
	columns: number;
	rows: number;
	sequence: number[];
	durations: number[];
	scale?: number;
	baseline?: number;
	shadowWidth?: number;
	shadowScale?: number[];
};

export function Chibit({
	animation: a,
	size = 160,
	playing = true,
	shadow = true,
	label,
	frameIndex,
	onFrame,
	respectReducedMotion = true,
	speed = 1,
}: {
	animation: Animation;
	size?: number;
	playing?: boolean;
	shadow?: boolean;
	label?: string;
	frameIndex?: number;
	onFrame?: (frame: number) => void;
	respectReducedMotion?: boolean;
	speed?: number;
}) {
	const [step, setStep] = useState(0);
	const cursor = useRef(0);

	useEffect(() => {
		if (frameIndex !== undefined) {
			if (a.sequence[cursor.current] !== frameIndex)
				cursor.current = Math.max(0, a.sequence.indexOf(frameIndex));

			return;
		}

		if (!playing || !Number.isFinite(speed) || speed <= 0 || a.sequence.length < 2) return;

		const media = respectReducedMotion ? matchMedia("(prefers-reduced-motion: reduce)") : null;
		let timer: number,
			index = cursor.current % a.sequence.length;

		function advance() {
			clearTimeout(timer);

			if (document.hidden) return;

			if (media?.matches) {
				setStep(0);
				index = cursor.current % a.sequence.length;

				return;
			}

			cursor.current = index;
			setStep(index);
			timer = window.setTimeout(() => {
				index = (index + 1) % a.sequence.length;
				advance();
			}, a.durations[index] / speed);
		}

		advance();
		media?.addEventListener("change", advance);
		document.addEventListener("visibilitychange", advance);

		return () => {
			clearTimeout(timer);
			media?.removeEventListener("change", advance);
			document.removeEventListener("visibilitychange", advance);
		};
	}, [a, playing, speed, respectReducedMotion, frameIndex]);

	const frame =
		frameIndex ?? (a.sequence.length === 1 ? a.sequence[0] : (a.sequence[step] ?? a.sequence[0]));

	useEffect(() => {
		onFrame?.(frame);
	}, [frame, onFrame]);

	const x = (100 * (frame % a.columns)) / Math.max(1, a.columns - 1);
	const y = (100 * Math.floor(frame / a.columns)) / Math.max(1, a.rows - 1);
	const base = a.baseline ?? 95;
	const s = a.shadowScale?.[frame] ?? 1;

	return (
		<span
			role={label ? "img" : undefined}
			aria-label={label}
			aria-hidden={!label}
			style={{
				position: "relative",
				display: "inline-block",
				width: size,
				maxWidth: "100%",
				aspectRatio: "1",
			}}
		>
			{shadow && (
				<span
					style={{
						position: "absolute",
						top: "90%",
						left: "50%",
						width: (a.shadowWidth ?? 48) + "%",
						height: "8%",
						transform: "translateX(-50%) scaleX(" + s + ")",
						background: "radial-gradient(ellipse,#00000040,transparent 70%)",
						opacity: s,
					}}
				/>
			)}
			<span
				style={{
					position: "absolute",
					inset: 0,
					backgroundImage: "url(" + JSON.stringify(a.src) + ")",
					backgroundRepeat: "no-repeat",
					backgroundSize: a.columns * 100 + "% " + a.rows * 100 + "%",
					backgroundPosition: x + "% " + y + "%",
					transformOrigin: "50% " + base + "%",
					transform: "translateY(" + (95 - base) + "%) scale(" + (a.scale ?? 1) + ")",
				}}
			/>
		</span>
	);
}
