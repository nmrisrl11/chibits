import brand from "@/lib/brand.json";
import { characters } from "@/data/animations";

export const dynamic = "force-static";

export function GET() {
	const collections = Object.entries(characters).map(
		([name, items]) => "- " + name + ": " + items.map((item) => item.name).join(", "),
	);

	return new Response(
		[
			"# " + brand.name,
			"",
			"> " + brand.description,
			"",
			"## Playground",
			"",
			"- [Open the playground](" + brand.url + "/)",
			...collections,
			"",
			"## Usage",
			"",
			"Copy the React component and supply your own matching transparent WebP sheet. The code is MIT licensed. Character artwork and branding are reserved.",
			"",
		].join("\n"),
		{ headers: { "Content-Type": "text/plain; charset=utf-8" } },
	);
}
