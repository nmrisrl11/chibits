import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";
import ts from "typescript";
import { GET } from "../apps/playground/src/app/chibit.txt/route.ts";
import { characters } from "../apps/playground/src/data/animations.ts";
import { createChibitSource } from "../apps/playground/src/lib/create-chibit-source.ts";

async function playerSource() {
	const cwd = process.cwd();

	try {
		process.chdir("apps/playground");

		const response = await GET();

		assert.equal(response.status, 200);

		return await response.text();
	} finally {
		process.chdir(cwd);
	}
}

test("Every copied Chibit compiles with the README example and React alone", async () => {
	const source = await playerSource();
	const license = await readFile("LICENSE", "utf8");
	const readme = await readFile("README.md", "utf8");
	const example = readme.match(/```tsx\s+(import Chibit from "\.\/chibit";[\s\S]*?)```/u)?.[1];

	assert(example, "Missing README Chibit example");
	assert(source.includes(license.trim()));

	const options = {
		jsx: ts.JsxEmit.ReactJSX,
		target: ts.ScriptTarget.ES2022,
		module: ts.ModuleKind.ESNext,
		moduleResolution: ts.ModuleResolutionKind.Bundler,
		strict: true,
		skipLibCheck: true,
		noEmit: true,
		types: ["react"],
	};
	const host = ts.createCompilerHost(options);
	const files = new Map();
	const root = resolve(".mascot-copy-test").replaceAll("\\", "/");
	const { readFile: read, fileExists, directoryExists } = host;

	host.readFile = (file) => files.get(file) ?? read(file);
	host.fileExists = (file) => files.has(file) || fileExists(file);
	host.directoryExists = (path) => path.startsWith(root) || directoryExists(path);

	const presets = Object.values(characters).flat();

	for (const { animation, name } of presets) {
		const filename = animation.src.split("/").pop();
		const folder = root + "/" + animation.src.split("/").slice(-2).join("-");
		const code = createChibitSource(
			source,
			{ ...animation, src: "https://example.org/sheets/" + filename + "?hash=abc" },
			name,
		);
		const ast = ts.createSourceFile("chibit.tsx", code, options.target, true, ts.ScriptKind.TSX);

		assert.equal(ast.statements[0].expression.text, "use client");
		assert.deepEqual(
			ast.statements.filter(ts.isImportDeclaration).map((node) => node.moduleSpecifier.text),
			["react"],
		);
		assert.match(code, /export default function Chibit\(/);
		assert(!code.includes("https://example.org"));
		assert(code.includes(JSON.stringify({ ...animation, src: "/" + filename }, null, 2)));
		files.set(folder + "/chibit.tsx", code);
		files.set(folder + "/welcome.tsx", example);
	}

	assert.equal(files.size, presets.length * 2);

	const program = ts.createProgram([...files.keys()], options, host);
	const diagnostics = ts.getPreEmitDiagnostics(program);

	assert.equal(diagnostics.length, 0, ts.formatDiagnostics(diagnostics, host));
});

test("The standalone skill ships the current React player", async () => {
	const source = async (path) => (await readFile(path, "utf8")).replaceAll("\r\n", "\n");

	assert.equal(
		await source("skills/chibits/assets/templates/chibit.tsx"),
		await source("packages/chibit/src/chibit.tsx"),
	);
});
