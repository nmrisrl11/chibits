import brand from "@/lib/brand.json";
import { BrandMark } from "@/components/brand/brand-mark";

export default function Loading() {
	return (
		<div role="status" className="flex flex-1 flex-col">
			<main aria-busy="true" id="main" tabIndex={-1} className="grid flex-1 place-items-center">
				<div className="loading-status flex flex-col items-center gap-3 text-sm text-muted-foreground">
					<BrandMark face="logo" className="size-12" />

					<h1>{brand.status.loading}</h1>
				</div>
			</main>
		</div>
	);
}
