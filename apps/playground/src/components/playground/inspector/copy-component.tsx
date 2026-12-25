import { track } from "@/lib/analytics";
import { createChibitSource } from "@/lib/create-chibit-source";
import { useCopy } from "@/hooks/use-copy";
import { memo, useState, useEffect } from "react";
import { CopyIcon } from "lucide-react";
import type { Animation } from "chibits";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/brand/brand-mark";
import { Textarea } from "@/components/ui/textarea";

// Share the base player across cards. Each card still generates its own preset.
let playerRequest: Promise<string> | undefined;

function loadPlayer() {
	playerRequest ??= fetch("/chibit.txt")
		.then((response) => {
			if (!response.ok) throw Error("Source unavailable");

			return response.text();
		})
		.catch((error) => {
			playerRequest = undefined;
			throw error;
		});

	return playerRequest;
}

export const CopyComponent = memo(function CopyComponent({
	animation,
	name,
}: {
	animation: Animation;
	name: string;
}) {
	const [source, setSource] = useState<string>();
	const [failed, setFailed] = useState(false);

	useEffect(() => {
		let active = true;

		loadPlayer().then(
			(text) => {
				if (active) setSource(text);
			},
			() => {
				if (active) setFailed(true);
			},
		);

		return () => {
			active = false;
		};
	}, []);

	const { status, copy } = useCopy();

	if (failed) return <p role="alert">Could not load the component. Reopen this card to retry.</p>;

	if (!source) return <Button disabled>Loading component…</Button>;

	const code = createChibitSource(source, animation, name);

	return (
		<>
			<Button
				onClick={async () =>
					track((await copy(code)) ? "component_copied" : "manual_copy_offered", {
						sheet: animation.src,
						copyType: "component",
					})
				}
				aria-live="polite"
			>
				{status === "copied" ? (
					<>
						<BrandMark face="happy" className="size-5" />
						Copied
					</>
				) : (
					<>
						<CopyIcon />
						Copy component
					</>
				)}
			</Button>
			{status === "manual" && (
				<Textarea
					name="component-source"
					aria-label="Select and copy the component"
					readOnly
					value={code}
					onFocus={(e) => e.target.select()}
					className="max-h-44 font-mono"
				/>
			)}
		</>
	);
});
