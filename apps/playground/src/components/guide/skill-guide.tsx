"use client";

import { track } from "@/lib/analytics";
import dynamic from "next/dynamic";
import { usePlaygroundDialog } from "@/components/dialog-provider";
import { BookOpenIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";

const Instructions = dynamic(() => import("./instructions"));

export function SkillGuide() {
	const { open, setOpen } = usePlaygroundDialog();

	return (
		<Dialog
			open={open}
			onOpenChange={(next) => {
				setOpen(next);

				if (next) track("guide_opened");
			}}
		>
			<DialogTrigger asChild>
				<Button variant="outline" size="lg">
					<BookOpenIcon />
					Use the Codex skill
				</Button>
			</DialogTrigger>
			{open && <Instructions />}
		</Dialog>
	);
}
