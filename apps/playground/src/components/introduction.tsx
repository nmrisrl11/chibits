import brand from "@/lib/brand.json";
import { ArrowDownIcon } from "lucide-react";
import { Button } from "./ui/button";
import { SkillGuide } from "./guide/skill-guide";

export function Introduction() {
	return (
		<section className="border-b pb-12 sm:pb-16">
			<h1 className="mt-12 text-4xl font-semibold tracking-tight text-balance sm:mt-16 sm:text-6xl">
				Tiny characters.
				<br />
				Big personality.
			</h1>
			<p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
				{brand.name} turns a sketch, photo or short description into an animated mascot. Let Codex
				build it into your React app in one pass, or review each design along the way.
			</p>
			<div className="mt-6 grid gap-2 min-[400px]:flex">
				<Button size="lg" asChild>
					<a href="#playground" title="Explore the animations">
						<ArrowDownIcon />
						Try the playground
					</a>
				</Button>
				<SkillGuide />
			</div>
		</section>
	);
}
