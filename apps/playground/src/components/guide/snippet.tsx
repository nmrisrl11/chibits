import { track, type GuideContext } from "@/lib/analytics";
import { useCopy } from "@/hooks/use-copy";
import { Button } from "@/components/ui/button";
import { useRef } from "react";

export function Snippet({
	text,
	label,
	sheet,
	guide,
}: {
	text: string;
	label: "installation command" | "example prompt" | "additional poses prompt" | "reference prompt";
	sheet?: string;
	guide?: GuideContext;
}) {
	const { status, copy } = useCopy();
	const snippet = useRef<HTMLElement>(null);

	async function copySnippet() {
		const copied = status !== "manual" && (await copy(text));

		if (!copied && snippet.current) window.getSelection()?.selectAllChildren(snippet.current);

		if (status === "manual") return;

		track(
			copied
				? label === "installation command"
					? "install_command_copied"
					: "prompt_copied"
				: "manual_copy_offered",
			{
				sheet,
				guide,
				copyType: label === "installation command" ? "install" : "prompt",
				promptSource:
					label === "installation command"
						? undefined
						: sheet
							? "inspector"
							: label === "reference prompt"
								? "reference"
								: "guide",
			},
		);
	}

	return (
		<div className="flow-root rounded-lg bg-muted p-3">
			<Button
				className="float-right ml-3"
				size="xs"
				variant="outline"
				onClick={copySnippet}
				aria-live="polite"
			>
				{status === "copied" ? "Copied" : status === "manual" ? "Select text" : "Copy"}
				<span className="sr-only"> {label}</span>
			</Button>
			<code
				ref={snippet}
				className="block text-xs leading-5 wrap-anywhere whitespace-pre-wrap select-all"
			>
				{text}
			</code>
		</div>
	);
}
