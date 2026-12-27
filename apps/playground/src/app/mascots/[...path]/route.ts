import { companionPaths } from "@/data/companion";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { characters } from "@/data/animations";
import { reference } from "@/data/reference";
import { isPublic } from "@/lib/site";

export const dynamic = "force-static";

export const dynamicParams = false;

const paths = new Set(
	isPublic
		? []
		: [
				...companionPaths,
				...Object.values(reference),
				...Object.values(characters)
					.flat()
					.map(({ animation }) => animation.src),
			],
);

export function generateStaticParams() {
	if (isPublic) return [{ path: ["manifest.json"] }];

	return Array.from(paths, (src) => ({ path: src.split("/").slice(2) }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
	const pathname = "/mascots/" + (await params).path.join("/");

	if (isPublic && pathname === "/mascots/manifest.json")
		return Response.json({
			sheets: Object.values(characters)
				.flat()
				.map(({ animation }) => animation.src),
		});

	if (!paths.has(pathname)) return new Response(null, { status: 404 });

	const bytes = await readFile(resolve("../../examples", "." + pathname));

	return new Response(new Uint8Array(bytes), {
		headers: {
			"Content-Type": pathname.endsWith(".avif") ? "image/avif" : "image/webp",
			"Cache-Control": "no-cache",
		},
	});
}
