"use client";

import { CoffeeIcon } from "lucide-react";
import { track } from "@/lib/analytics";
import { ExternalLink } from "./external-link";

export function CoffeeLink() {
	return (
		<ExternalLink
			href="https://buymeacoffee.com/nmrisrl11"
			title="Support Nomer Israel on Buy Me a Coffee"
			onClick={() => track("coffee_clicked")}
			className="inline-flex items-center gap-1.5 py-2 underline-offset-4 hover:text-foreground hover:underline"
		>
			<CoffeeIcon aria-hidden className="size-3.5" />
			Buy me a coffee
		</ExternalLink>
	);
}
