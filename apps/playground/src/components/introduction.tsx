import { ArrowDownIcon } from "lucide-react";
import { Button } from "./ui/button";
import { SkillGuide } from "./guide/skill-guide";
import { PhotoDemo } from "./guide/photo-demo";

export function Introduction() {
	return (
		<section className="grid items-center border-b py-12 md:grid-cols-[1.35fr_1fr] md:gap-7 lg:py-16">
			<div>
				<h1 className="mb-5 text-4xl font-semibold tracking-tight sm:text-5xl md:mb-4 lg:text-6xl">
					Tiny characters.
					<br />
					Big personality.
				</h1>
				<p className="max-w-lg text-base leading-relaxed text-muted-foreground lg:text-lg">
					Turn a photo, sketch or description into an animated mascot for React. Let Codex build it
					in one pass or review each step.
				</p>
				<div className="mt-6 grid gap-2 min-[400px]:flex min-[400px]:flex-wrap md:mt-5">
					<Button size="lg" asChild>
						<a href="#playground" title="Explore animated mascots in the playground">
							<ArrowDownIcon />
							Try the playground
						</a>
					</Button>
					<SkillGuide />
				</div>
			</div>
			<PhotoDemo />
		</section>
	);
}
