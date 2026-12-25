import paths from "@/lib/face.json";

export type Face = "logo" | "wink" | "happy";

function Eye({ x }: { x: number }) {
	return <rect x={x} y="10" width="2.5" height="4.5" rx="1.25" />;
}

export function BrandMark({ face, className }: { face: Face; className: string }) {
	return (
		<svg
			aria-hidden="true"
			data-face={face}
			className={className}
			viewBox="0 0 24 24"
			fill="currentColor"
		>
			<path d={paths.outline} />
			<g data-eyes="">
				{face !== "happy" && <Eye x={10} />}
				{face === "logo" ? (
					<Eye x={15} />
				) : (
					<path
						d={paths[face]}
						fill="none"
						stroke="currentColor"
						strokeWidth="1.55"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				)}
			</g>
		</svg>
	);
}
