import type { NextConfig } from "next";

if (process.env.VERCEL_ENV === "production" && !process.env.NEXT_PUBLIC_ASSETS_URL?.trim()) {
	throw new Error("Set NEXT_PUBLIC_ASSETS_URL once the R2 sheets are ready.");
}

const config: NextConfig = {
	env: {
		NEXT_PUBLIC_CHIBITS_PRODUCTION: process.env.VERCEL_ENV === "production" ? "true" : "false",
	},
	transpilePackages: ["chibits"],
	poweredByHeader: false,
	devIndicators: false,
	output: "export",
	experimental: { serverSourceMaps: false },
	outputFileTracingExcludes: {
		"/*": ["../../examples/**", "../../docs/**", "../../skills/**", "../../scripts/**"],
	},
};

export default config;
