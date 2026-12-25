import { existsSync, mkdirSync, lstatSync, readFileSync, appendFileSync } from "node:fs";

export function prepare(...directories) {
	for (const dir of [".mascot", ...directories]) {
		if (!existsSync(dir)) mkdirSync(dir);

		const stat = lstatSync(dir);

		if (stat.isSymbolicLink() || !stat.isDirectory())
			throw Error("Expected a private local directory at " + dir);
	}

	const ignore = ".mascot/.gitignore";

	if (!existsSync(ignore)) appendFileSync(ignore, "*\n", { flag: "wx" });
	else if (
		lstatSync(ignore).isSymbolicLink() ||
		!readFileSync(ignore, "utf8").split(/\r?\n/).includes("*")
	)
		throw Error("Protect private files by ignoring all of .mascot before setup.");
}
