"use client";

import { track } from "@/lib/analytics";
import dynamic from "next/dynamic";
import { usePlaygroundDialog } from "@/components/dialog-provider";
import { BookOpenIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const Instructions = dynamic(() => import("./instructions"));

export function SkillGuide({ photo = false }: { photo?: boolean }) {
	const { open, triggerProps } = usePlaygroundDialog(() => {
		track("guide_opened");

		if (photo) track("reference_example_opened");
	});

	return (
		<>
			{photo ? (
				<Button
					{...triggerProps}
					variant="link"
					size="sm"
					className="px-1 text-inherit underline underline-offset-4 hover:text-foreground"
				>
					From photo to Chibit
				</Button>
			) : (
				<Button {...triggerProps} variant="outline" size="lg">
					<BookOpenIcon />
					Use the Codex skill
				</Button>
			)}

			{open && <Instructions photo={photo} />}
		</>
	);
}
