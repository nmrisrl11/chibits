"use client";

import { track } from "@/lib/analytics";
import brand from "@/lib/brand.json";
import { Wordmark } from "./brand/wordmark";
import { ThemePicker } from "./theme-picker";
import { StarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

import { ExternalLink } from "./external-link";

export function SiteHeader() {
	return (
		<header id="top" className="pt-6">
			<a
				className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-2"
				href="#main"
				title="Skip navigation"
			>
				Skip to content
			</a>
			<nav aria-label="Main" className="flex items-center justify-between">
				<Wordmark />
				<div className="flex items-center gap-1">
					<Button variant="ghost" size="default" asChild>
						<ExternalLink
							onClick={() => track("github_clicked")}
							href={brand.repository}
							title="Star Chibits on GitHub"
						>
							<StarIcon />
							<span className="hidden sm:inline">Star on GitHub</span>
							<span className="sm:hidden">GitHub</span>
						</ExternalLink>
					</Button>
					<ThemePicker />
				</div>
			</nav>
		</header>
	);
}
