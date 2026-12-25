import { DialogProvider } from "@/components/dialog-provider";
import { StatusPreview } from "@/components/status-preview";
import { title, isPublic, schema } from "@/lib/site";
import { VercelAnalytics } from "@/components/vercel-analytics";
import brand from "@/lib/brand.json";
import Gallery from "@/components/playground/gallery";
import { Introduction } from "@/components/introduction";
import { ExternalLink } from "@/components/external-link";
import { ArrowUpIcon, ArrowUpRightIcon, CoffeeIcon } from "lucide-react";

export const metadata = {
	verification: isPublic ? { google: brand.googleVerification } : undefined,
	alternates: { canonical: "/" },
	openGraph: {
		type: "website",
		siteName: brand.name,
		url: "/",
		title,
		description: brand.description,
	},
};

export default function Home() {
	if (process.env.NODE_ENV === "development")
		return (
			<StatusPreview>
				<Playground />
			</StatusPreview>
		);

	return <Playground />;
}

function Playground() {
	return (
		<>
			<main id="main" tabIndex={-1} data-playground="">
				<DialogProvider>
					<Introduction />
					<section className="py-9 sm:py-12">
						<h2
							id="playground"
							tabIndex={-1}
							className="scroll-mt-8 text-2xl font-semibold tracking-tight sm:text-3xl"
						>
							{brand.heading}
						</h2>
						<p className="mt-2 text-sm text-muted-foreground sm:text-base">{brand.intro}</p>
						<Gallery />
					</section>
				</DialogProvider>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }}
				/>
				{isPublic && <VercelAnalytics />}
			</main>
			<footer className="mt-auto flex flex-wrap items-start justify-between gap-x-4 border-t py-5 text-xs text-muted-foreground sm:text-sm">
				<div className="flex flex-col items-start sm:flex-row sm:items-center sm:gap-5">
					<span>
						Made by{" "}
						<ExternalLink
							className="inline-flex items-center gap-0.5 py-2 font-medium text-foreground underline-offset-4 hover:underline"
							href={brand.portfolio}
							title={brand.author + " portfolio"}
						>
							{brand.author}
							<ArrowUpRightIcon aria-hidden className="size-3.5" />
						</ExternalLink>
					</span>
					<ExternalLink
						href="https://buymeacoffee.com/nmrisrl11"
						className="inline-flex items-center gap-1.5 py-2 underline-offset-4 hover:text-foreground hover:underline"
					>
						<CoffeeIcon aria-hidden className="size-3.5" />
						Buy me a coffee
					</ExternalLink>
				</div>
				<a
					href="#top"
					title="Back to top"
					className="inline-flex items-center gap-1 py-2 hover:text-foreground"
				>
					Back to top
					<ArrowUpIcon aria-hidden className="size-3.5" />
				</a>
			</footer>
		</>
	);
}
