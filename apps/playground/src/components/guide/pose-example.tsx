import type { GuideContext } from "@/lib/analytics";
import { Snippet } from "./snippet";

export function PoseExample({ guide }: { guide: GuideContext }) {
	const prompt =
		"$chibits Use my mascot’s approved design in this app. Keep the existing wave and components intact. Add Offline: raise a phone to look for a signal. Add Empty: peek into an empty box and blink. " +
		(guide.workflow === "guided"
			? "Show me each new pose and animated preview for approval before integrating."
			: "Animate and integrate both in one pass. Include an offline preview.") +
		" Verify the original wave still plays unchanged.";

	return (
		<details className="mt-3 rounded-lg border px-3">
			<summary className="cursor-pointer py-3 font-medium">
				Add poses to an existing character
			</summary>
			<div className="grid gap-3 pb-3">
				<p>
					Select Nomer in the playground to compare Wave, Offline and Empty. Try the same idea with
					your own mascot. Replace the wave with an action you want to keep.
				</p>
				<Snippet guide={guide} key={prompt} label="additional poses prompt" text={prompt} />
			</div>
		</details>
	);
}
