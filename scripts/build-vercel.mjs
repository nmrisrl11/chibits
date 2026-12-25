import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { spawnSync } from "node:child_process";

// The native Windows CLI installs its builders with privileged symlinks.
// The matching JS CLI bundled in Vercel 65.12.1 uses npm instead.
const windows = process.platform === "win32";
const prefix = process.env.npm_config_global_prefix ?? dirname(process.execPath);
const cli = join(prefix, "node_modules/vercel/node_modules/@vercel/cli-support/dist/index.js");

if (windows && !existsSync(cli)) {
	throw new Error(
		"Install the matching CLI with npm install -g vercel@65.12.1 and run npm run build:vercel.",
	);
}

const result = spawnSync(
	windows ? process.execPath : "vercel",
	[...(windows ? [cli] : []), "build", "--prod"],
	{ stdio: "inherit" },
);

if (result.error) throw result.error;

process.exitCode = result.status ?? 1;
