import { encoder, encoderPath } from "./animation.mjs";
import { spawnSync } from "node:child_process";
import { homedir, userInfo } from "node:os";
import { resolve, dirname } from "node:path";
import {
	existsSync,
	mkdirSync,
	lstatSync,
	readFileSync,
	appendFileSync,
	copyFileSync,
	constants,
} from "node:fs";

const setup = process.argv.includes("--setup");
const cwd = process.cwd();
const skill = dirname(import.meta.dirname);
const args =
	"install --prefix .mascot/tools --cache .mascot/cache --no-save --no-package-lock --no-audit --no-fund sharp@0.35.6";

function prepare() {
	for (const dir of [".mascot", ".mascot/tools", ".mascot/cache"]) {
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

async function check() {
	console.log(
		"Node",
		process.version,
		process.platform,
		process.arch,
		"\nProject",
		cwd,
		"\nSkill",
		skill,
	);

	const [major, minor] = process.versions.node.split(".").map(Number);

	if (major < 22 || (major === 22 && minor < 12)) throw Error("Use Node 22.12+ or 24.");

	let home = homedir();

	try {
		home = userInfo().homedir;
	} catch {
		console.warn("OS account lookup unavailable. Using process home.");
	}

	for (const base of new Set([cwd, home, homedir(), process.env.CODEX_HOME].filter(Boolean))) {
		const entry = resolve(
			base,
			base === process.env.CODEX_HOME ? "skills" : ".agents/skills",
			"chibits",
			"SKILL.md",
		);

		console.log(existsSync(entry) ? "Found" : "Absent", entry);
	}

	if (
		home !== homedir() ||
		(process.platform === "win32" &&
			process.env.LOCALAPPDATA &&
			!process.env.LOCALAPPDATA.toLowerCase().startsWith(home.toLowerCase() + "\\"))
	)
		console.warn(
			"Possible home override. Check the OS account home and restart Codex in the target project.",
		);

	if (setup) {
		prepare();

		const index = process.argv.indexOf("--character");

		if (index !== -1) {
			const name = process.argv[index + 1];

			if (!name || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name))
				throw Error("Expected a kebab-case character name");

			const file = resolve(".mascot", name + ".md");

			if (!existsSync(file))
				copyFileSync(
					resolve(skill, "assets/templates/character.md"),
					file,
					constants.COPYFILE_EXCL,
				);

			console.log("Character profile", file);
		}
	}

	try {
		encoderPath();
	} catch (error) {
		if (error.code !== "MODULE_NOT_FOUND") throw error;

		if (!setup) throw Error("Sharp is missing. Repeat with --setup or run npm " + args);

		const windows = process.platform === "win32";
		const result = spawnSync(
			windows ? "cmd.exe" : "npm",
			windows ? ["/d", "/c", "npm.cmd " + args] : args.split(" "),
			{ stdio: "inherit" },
		);

		if (result.status !== 0)
			throw Error(
				"Isolated setup failed. Check npm, permissions and network access. " +
					(result.error?.message ?? ""),
			);
	}
	console.log("Sharp", encoderPath());
	try {
		const sharp = encoder();
		const bytes = await sharp({ create: { width: 1, height: 1, channels: 4, background: "#0000" } })
			.webp()
			.toBuffer();

		await sharp(bytes).raw().toBuffer();
	} catch (error) {
		throw Error(
			"Sharp resolved but WebP failed. Check native binaries for this platform. " + error.message,
		);
	}
	console.log("WebP encoder ready");
}

check().catch((error) => {
	console.error(error.message);
	process.exitCode = 1;
});
