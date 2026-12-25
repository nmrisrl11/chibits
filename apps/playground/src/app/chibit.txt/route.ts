import { readFile } from "node:fs/promises";

export const dynamic = "force-static";

export async function GET() {
	const [license, source] = await Promise.all([
		readFile("../../LICENSE", "utf8"),
		readFile("../../packages/chibit/src/chibit.tsx", "utf8"),
	]);

	return new Response(
		[
			"/*",
			license.trim(),
			"*/",
			source.replace("export function Chibit(", "function ChibitPlayer("),
		].join("\n"),
		{
			headers: { "Content-Type": "text/plain; charset=utf-8" },
		},
	);
}
