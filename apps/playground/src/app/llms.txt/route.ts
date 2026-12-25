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
			"## Documentation",
			"",
			"- [Install the Codex skill](" + brand.repository + "/blob/main/docs/creating-mascots.md)",
			"- [React component API](" + brand.repository + "/blob/main/docs/component-api.md)",
			"",
			"## Usage",
			"",
			"Run npx skills add nmrisrl11/chibits --skill chibits -a codex -y in your React app for project scope. Add -g for a user-wide install.",
			"Start a new Codex chat in the app. Ask $chibits to create, animate and integrate your mascot in one pass, or request guided review of the design, poses and preview. Both workflows include validation.",
			"",
			"Copy the React component and supply your own matching transparent WebP sheet. The code is MIT licensed. Character artwork and branding are reserved.",
			"",
		].join("\n"),
		{ headers: { "Content-Type": "text/plain; charset=utf-8" } },
	);
}
