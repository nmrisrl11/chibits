import {
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
	DialogFooter,
} from "@/components/ui/dialog";
import { BrandMark } from "@/components/brand/brand-mark";
import { Snippet } from "./snippet";
import brand from "@/lib/brand.json";

export default function Instructions() {
	const source = process.env.NEXT_PUBLIC_CHIBITS_SKILL_SOURCE || "./skills/chibits";

	return (
		<DialogContent className="max-h-[92dvh] grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden p-0 sm:max-w-lg">
			<DialogHeader className="flex-row items-center gap-3 border-b p-4 pr-10 sm:p-5 sm:pr-12">
				<BrandMark face="wink" className="size-10 shrink-0" />
				<div>
					<DialogTitle>Create a Chibit</DialogTitle>
					<DialogDescription>From a character idea to a React animation.</DialogDescription>
				</div>
			</DialogHeader>
			<div
				tabIndex={0}
				role="region"
				aria-label="Skill instructions"
				className="subtle-scrollbar overflow-y-auto overscroll-contain p-4 leading-relaxed sm:p-5"
			>
				<ol className="grid list-decimal gap-6 pl-5 marker:font-semibold">
					<li>
						<h3 className="mb-1 font-semibold">Install once</h3>
						<p className="mb-3">
							{source.startsWith(".")
								? "Run this from the " + brand.name + " checkout while the repository is private."
								: "Run this in your terminal."}{" "}
							Use Node.js 24 and Codex with image generation.
						</p>
						<Snippet
							label="installation command"
							text={"npx skills add " + source + " --skill chibits -a codex -g -y"}
						/>
					</li>
					<li>
						<h3 className="mb-1 font-semibold">Ask Codex</h3>
						<p className="mb-3">
							Start a new session in your app. Attach a reference or describe your character.
						</p>
						<Snippet
							label="example prompt"
							text="$chibits Make a sleepy raccoon in a raincoat. Show me the design, then a wave and a puddle jump. After I approve the animations, add them to my React app."
						/>
					</li>
					<li>
						<h3 className="mb-1 font-semibold">Review and approve</h3>
						<p>
							Check the character, poses and offline preview. Codex sets up Sharp on first use if
							needed, then adds the approved sheets and React player to your project.
						</p>
					</li>
				</ol>
			</div>
			<DialogFooter
				className="mx-0 mb-0 flex-row items-center justify-between sm:justify-between"
				showCloseButton
			>
				<p className="text-xs text-muted-foreground">
					MIT code and skill. Artwork and branding reserved.
				</p>
			</DialogFooter>
		</DialogContent>
	);
}
