import brand from "./brand.json";

export const isPublic =
	process.env.NEXT_PUBLIC_CHIBITS_PRODUCTION === "true" && process.env.NODE_ENV === "production";

export const title = brand.name + " · " + brand.tagline + " and Codex skill";

export const schema = {
	"@context": "https://schema.org",
	"@type": "WebApplication",
	name: brand.name,
	url: brand.url,
	description: brand.description,
	inLanguage: brand.language,
	applicationCategory: "DeveloperApplication",
	operatingSystem: "Web",
	image: brand.url + "/opengraph-image.png",
	isAccessibleForFree: true,
	author: { "@type": "Person", name: brand.author, url: brand.portfolio },
};
