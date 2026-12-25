import type { MetadataRoute } from "next";
import brand from "@/lib/brand.json";
import { isPublic } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
	if (!isPublic) return { rules: { userAgent: "*", disallow: "/" } };

	return { rules: { userAgent: "*", allow: "/" }, sitemap: brand.url + "/sitemap.xml" };
}
