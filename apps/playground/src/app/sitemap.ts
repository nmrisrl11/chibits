import type { MetadataRoute } from "next";
import brand from "@/lib/brand.json";
import { isPublic } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
	return isPublic ? [{ url: brand.url + "/" }] : [];
}
