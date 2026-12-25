"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { BookOpenIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";

const Instructions = dynamic(() => import("./instructions"));

export function SkillGuide() {
	const [open, setOpen] = useState(false);

	return (
		<Dialog open={open} onOpenChange={setOpen}>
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
