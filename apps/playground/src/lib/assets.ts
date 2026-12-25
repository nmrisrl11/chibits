export const assetsBase = "https://assets.nmrisrl.dev/chibits/v1";

const base =
	process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_CHIBITS_PRODUCTION === "true"
		? (process.env.NEXT_PUBLIC_ASSETS_URL?.trim() || assetsBase).replace(/\/+$/, "")
		: "";

export function assetUrl(path: string) {
	return base + path;
}
