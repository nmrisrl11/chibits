import brand from "@/lib/brand.json";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: brand.name,
		short_name: brand.name,
		description: brand.tagline,
		lang: brand.language,
		id: "/",
		scope: "/",
		start_url: "/",
		display: "standalone",
		background_color: "#ffffff",
		theme_color: "#171717",
		icons: [
			{ src: brand.iconPrefix + "192.png", sizes: "192x192", type: "image/png", purpose: "any" },
			{ src: brand.iconPrefix + "512.png", sizes: "512x512", type: "image/png", purpose: "any" },
			{
				src: brand.iconPrefix + "maskable-512.png",
				sizes: "512x512",
				type: "image/png",
				purpose: "maskable",
			},
		],
	};
}
