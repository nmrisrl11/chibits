"use client";

import Link from "next/link";
import brand from "@/lib/brand.json";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { BrandMark, type Face } from "./brand-mark";

function lookAt(event: PointerEvent<HTMLAnchorElement>) {
	if (event.pointerType !== "mouse") return;

	const link = event.currentTarget;
	const { left, top, height } = link.getBoundingClientRect();
	const x = event.clientX - left - height / 2;
	const y = event.clientY - top - height / 2;
	const distance = Math.max(16, Math.hypot(x, y));

	link.style.setProperty(
		"--gaze",
		"translate(" + (x / distance) * 1.5 + "px," + (y / distance) * 1.5 + "px)",
	);
}

export function Wordmark() {
	const [face, setFace] = useState<Face>("logo");
	const timer = useRef<number | undefined>(undefined);

	function express(next: Face) {
		clearTimeout(timer.current);
		setFace(next);
		timer.current = window.setTimeout(() => setFace("logo"), next === "happy" ? 1800 : 720);
	}

	useEffect(() => {
		function celebrate() {
			express("happy");
		}

		window.addEventListener(brand.copiedEvent, celebrate);

		return () => {
			clearTimeout(timer.current);
			window.removeEventListener(brand.copiedEvent, celebrate);
		};
	}, []);

	return (
		<Link
			href="/#top"
			prefetch={false}
			title={brand.name + " home"}
			aria-label={brand.name + " home"}
			className="wordmark inline-flex items-center gap-2 rounded-sm"
			data-expression={face}
			onPointerMove={lookAt}
			onPointerLeave={(event) => event.currentTarget.style.removeProperty("--gaze")}
			onClick={(event) => {
				if (
					document.querySelector("[data-playground]") &&
					!event.metaKey &&
					!event.ctrlKey &&
					!event.shiftKey &&
					!event.altKey
				) {
					event.preventDefault();
					window.scrollTo({ top: 0 });
					express("wink");
				}
			}}
		>
			<BrandMark face={face} className="size-8" />
			<span aria-hidden className="text-xl font-bold tracking-tight">
				{Array.from(brand.name, (letter, i) => (
					<span className="inline-block" key={i} style={{ animationDelay: i * 42 + "ms" }}>
						{letter}
					</span>
				))}
			</span>
		</Link>
	);
}
