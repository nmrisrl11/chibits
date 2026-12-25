"use client";

import { track } from "@/lib/analytics";
import dynamic from "next/dynamic";
import { usePlaygroundDialog } from "@/components/dialog-provider";
import { BookOpenIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";

const Instructions = dynamic(() => import("./instructions"));

export function SkillGuide({ photo = false }: { photo?: boolean }) {
	const { open, setOpen } = usePlaygroundDialog();

	return (
		<Dialog
			open={open}
			onOpenChange={(next) => {
				setOpen(next);

				if (next) {
					track("guide_opened");

					if (photo) track("reference_example_opened");
				}
			}}
		>
			<DialogTrigger asChild>
				{photo ? (
					<Button
						variant="link"
						size="sm"
						className="px-1 text-inherit underline underline-offset-4 hover:text-foreground"
					>
						From photo to Chibit
					</Button>
				) : (
					<Button variant="outline" size="lg">
						<BookOpenIcon />
						Use the Codex skill
					</Button>
				)}
			</DialogTrigger>
			{open && <Instructions photo={photo} />}
		</Dialog>
	);
}
