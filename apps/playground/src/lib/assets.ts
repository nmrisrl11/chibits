export const assetsBase = "https://assets.nmrisrl.dev/chibits/v1";

const base =
	process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_CHIBITS_PRODUCTION === "true"
		? (process.env.NEXT_PUBLIC_ASSETS_URL?.trim() || assetsBase).replace(/\/+$/, "")
		: "";

// Bypass previously cached immutable responses without duplicating R2 objects.
const fingerprints: Record<string, string> = {
	"/mascots/nomer/offline.webp": "9f01e765a764",
};

export function requestPath(path: string) {
	const hash = fingerprints[path];

	return hash ? path + "?hash=" + hash : path;
}

export function sheetFilename(src: string) {
	return src.split("?")[0].split("/").pop();
}

export function assetUrl(path: string) {
	return base ? base + requestPath(path) : path;
}

export const previewCell = 192;

export function previewPath(path: string) {
	return path.replace("/mascots/", "/previews-" + previewCell + "/");
}

export function displayPath(name: string) {
	return "/mascots/companion/display-" + name + ".avif";
}

export function gallerySource(src: string) {
	if (base && src.startsWith(base + "/mascots/chibi/"))
		return assetUrl(displayPath(src.slice(src.lastIndexOf("/") + 1, -5)));

	return base && src.startsWith(base + "/mascots/")
		? base + previewPath(src.slice(base.length))
		: src;
}
