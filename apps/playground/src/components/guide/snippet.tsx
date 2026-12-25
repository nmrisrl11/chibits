import { track } from "@/lib/analytics";
import { useCopy } from "@/hooks/use-copy";
import { Button } from "@/components/ui/button";

export function Snippet({
	text,
	label,
}: {
	text: string;
	label: "installation command" | "example prompt";
}) {
	const { status, copy } = useCopy();

	return (
		<div className="flex items-start gap-3 rounded-lg bg-muted p-3">
			<code className="min-w-0 flex-1 text-xs leading-5 wrap-anywhere whitespace-pre-wrap select-all">
				{text}
			</code>
			<Button
				size="xs"
				variant="outline"
				onClick={async () =>
					track(
						(await copy(text))
							? label === "installation command"
								? "install_command_copied"
								: "prompt_copied"
							: "manual_copy_offered",
					)
				}
				aria-live="polite"
			>
				{status === "copied" ? "Copied" : status === "manual" ? "Select text" : "Copy"}
				<span className="sr-only"> {label}</span>
			</Button>
		</div>
	);
}
