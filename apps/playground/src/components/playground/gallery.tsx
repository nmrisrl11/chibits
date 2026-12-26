"use client";

import { Toolbar } from "./controls/toolbar";
import { usePlayground } from "./use-playground";
import { MascotCard } from "./mascot-card";
import { assetsBase } from "@/lib/assets";

export default function Gallery() {
	const controls = usePlayground();
	const { collection, playing, speed, shadow, size, run } = controls;

	return (
		<>
			{collection[0].preview.src.startsWith(assetsBase) && (
				<link rel="preconnect" href={new URL(assetsBase).origin} />
			)}
			{/* Discover the first two CSS sprites before the visibility observer runs. */}
			<link rel="preload" as="image" href={collection[0].preview.src} fetchPriority="high" />
			<link
				rel="preload"
				as="image"
				href={collection[1].preview.src}
				media="(min-width: 380px) and (min-height: 640px)"
				fetchPriority="high"
			/>
			<Toolbar {...controls} />
			<ul key={run} className="grid gap-3 min-[380px]:grid-cols-2 sm:grid-cols-3">
				{collection.map((pose, index) => (
					<li key={pose.name}>
						<MascotCard
							eager={index === 0}
							preloadOnWideScreens={index === 1}
							{...pose}
							{...{ playing, speed, shadow, size }}
						/>
					</li>
				))}
			</ul>
		</>
	);
}
