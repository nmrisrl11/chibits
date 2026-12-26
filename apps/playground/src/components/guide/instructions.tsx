import type { GuideContext } from "@/lib/analytics";
import {
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
	DialogFooter,
} from "@/components/ui/dialog";
import { BrandMark } from "@/components/brand/brand-mark";
import { Snippet } from "./snippet";
import { useState } from "react";
import { GuideChoice } from "./guide-choice";
import { ReferenceExample } from "./reference-example";
import { SetupHelp } from "./setup-help";
import { PoseExample } from "./pose-example";

export default function Instructions({ photo }: { photo: boolean }) {
	const source = process.env.NEXT_PUBLIC_CHIBITS_SKILL_SOURCE || "nmrisrl11/chibits";
	const [globalInstall, setGlobalInstall] = useState(false);
	const [guided, setGuided] = useState(false);
	const guide: GuideContext = {
		installationScope: globalInstall ? "global" : "project",
		workflow: guided ? "guided" : "one_pass",
	};
	const command =
		"npx skills add " + source + " --skill chibits -a codex" + (globalInstall ? " -g" : "") + " -y";
	const prompt =
		"$chibits Create a red panda in a green apron sipping tea. " +
		(guided
			? "Show me the character first. Wait for my approval at each stage: character, pose and animated preview. Then integrate it into my React app."
			: "Draw the character and pose, animate the sip and integrate it into my React app in one pass. Skip approval stops. Test playback and include an offline preview.");

	return (
		<DialogContent className="max-h-[92dvh] grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden p-0 md:max-w-lg">
			<DialogHeader className="flex-row items-center gap-3 border-b p-4 pr-10 sm:p-5 sm:pr-12">
				<BrandMark face="wink" className="size-10 shrink-0" />
				<div>
					<DialogTitle>{photo ? "From photo to Chibit" : "Create a Chibit"}</DialogTitle>
					<DialogDescription>Use Node.js 24 and Codex with image generation.</DialogDescription>
				</div>
			</DialogHeader>
			<div
				tabIndex={0}
				role="region"
				aria-label="Skill instructions"
				className="subtle-scrollbar overflow-y-auto overscroll-contain p-4 leading-relaxed sm:p-5"
			>
				<ol className="grid list-decimal gap-4 pl-5 marker:font-semibold">
					<li>
						<h3 className="font-semibold">Install the skill</h3>
						<GuideChoice
							label="Installation scope"
							options={["Project", "Global"]}
							second={globalInstall}
							onChange={setGlobalInstall}
						/>
						<p className="mb-3">
							{globalInstall
								? "Run once in your terminal to use Chibits in every project."
								: "Run this command in the project folder. The skill applies only to this project."}
							{source.startsWith(".") &&
								" For this local build, replace the relative source with the quoted full path to the skill."}
						</p>
						<Snippet guide={guide} key={command} label="installation command" text={command} />
						<SetupHelp globalInstall={globalInstall} />
					</li>
					<li>
						<h3 className="font-semibold">Start a new Codex chat</h3>
						<GuideChoice
							label="Workflow"
							options={["Automatic", "Guided"]}
							second={guided}
							onChange={setGuided}
						/>
						<p className="mb-3">
							{guided
								? "Approve the character, pose and animation one step at a time."
								: "Codex skips artwork approvals and adds the animation to your app."}
						</p>
						<p className="mb-3">
							Open your project in Codex. Adapt the prompt below or attach a photo.
						</p>
						{!photo && <Snippet guide={guide} key={prompt} label="example prompt" text={prompt} />}
						<ReferenceExample guide={guide} expanded={photo} />
						{!photo && <PoseExample guide={guide} />}
					</li>
					<li>
						<h3 className="mb-1 font-semibold">Try it in React</h3>
						<p>
							Open the offline preview or run your app. Ask for changes by action name. Codex sets
							up Sharp for artwork only and may request tool permissions.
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
