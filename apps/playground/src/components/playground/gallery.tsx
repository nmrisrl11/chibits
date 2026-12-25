"use client";

import { Toolbar } from "./controls/toolbar";
import { usePlayground } from "./use-playground";
import { MascotCard } from "./mascot-card";

export default function Gallery() {
	const controls = usePlayground();
	const { collection, playing, speed, shadow, size, run } = controls;

	return (
		<>
			<Toolbar {...controls} />
			<ul key={run} className="grid gap-3 min-[380px]:grid-cols-2 sm:grid-cols-3">
				{collection.map((pose, index) => (
					<li key={pose.name}>
						<MascotCard eager={index === 0} {...pose} {...{ playing, speed, shadow, size }} />
					</li>
				))}
			</ul>
		</>
	);
}
