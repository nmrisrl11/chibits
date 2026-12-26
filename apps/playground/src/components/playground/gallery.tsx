"use client";

import { Toolbar } from "./controls/toolbar";
import { usePlayground } from "./use-playground";
import { MascotCard } from "./mascot-card";
import { assetsBase } from "@/lib/assets";
import { openingFrame } from "./opening-frames";
import { Fragment } from "react";

export default function Gallery() {
	const controls = usePlayground();
	const { collection, playing, speed, shadow, size, run } = controls;

	return (
		<>
			{collection[0].preview.src.startsWith(assetsBase) && (
				<link rel="preconnect" href={new URL(assetsBase).origin} />
			)}
			{collection.slice(0, 2).map(({ poseKey, preview }, index) => {
				const poster = openingFrame(poseKey);
				const media = index ? "(min-width: 380px) and (min-height: 640px)" : undefined;

				return (
					<Fragment key={poseKey}>
						{poster && (
							<link rel="preload" as="image" href={poster} media={media} fetchPriority="high" />
						)}
						<link
							rel="preload"
							as="image"
							href={preview.src}
							media={media}
							fetchPriority={poster ? "auto" : "high"}
						/>
					</Fragment>
				);
			})}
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
