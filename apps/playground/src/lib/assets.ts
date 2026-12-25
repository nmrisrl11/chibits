export const assetsBase = "https://assets.nmrisrl.dev/chibits/v1";

const base =
	process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_CHIBITS_PRODUCTION === "true"
		? (process.env.NEXT_PUBLIC_ASSETS_URL?.trim() || assetsBase).replace(/\/+$/, "")
		: "";

export function assetUrl(path: string) {
	return base + path;
}

export const previewCell = 192;

export function previewPath(path: string) {
	return path.replace("/mascots/", "/previews-" + previewCell + "/");
}

export function gallerySource(src: string) {
	return base && src.startsWith(base + "/mascots/")
		? base + previewPath(src.slice(base.length))
		: src;
}
