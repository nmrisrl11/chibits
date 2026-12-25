import Link from "next/link";
import { ArrowLeftIcon, RotateCcwIcon } from "lucide-react";
import brand from "@/lib/brand.json";
import { Button } from "./ui/button";
import { BrandMark } from "@/components/brand/brand-mark";

export function StatusPage({
	code,
	retry,
	digest,
}: {
	code: 404 | 500;
	retry?: () => void;
	digest?: string;
}) {
	const copy = brand.status[code];

	return (
		<main
			id="main"
			tabIndex={-1}
			className="flex flex-1 flex-col items-center justify-center pb-16 text-center"
		>
			<BrandMark face={code === 404 ? "wink" : "logo"} className="size-16" />
			<p className="mt-6 font-mono text-xs text-muted-foreground">{code}</p>
			<h1 className="mt-2 text-2xl font-semibold tracking-tight">{copy.title}</h1>
			<p
				role={code === 500 ? "alert" : undefined}
				className="mt-2 max-w-sm text-sm text-muted-foreground"
			>
				{copy.description}
			</p>
			{digest && <p className="mt-2 font-mono text-xs text-muted-foreground">Reference {digest}</p>}
			<div className="mt-6 flex flex-wrap justify-center gap-2">
				{retry && (
					<Button onClick={retry}>
						<RotateCcwIcon />
						{brand.status.retry}
					</Button>
				)}
				<Button asChild variant={retry ? "outline" : "default"}>
					<Link href="/" title={brand.status.back}>
						<ArrowLeftIcon />
						{brand.status.back}
					</Link>
				</Button>
			</div>
		</main>
	);
}
