import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const write = process.argv.includes("--write");
const excluded = new Set([
	"node_modules",
	".agents",
	".git",
	".next",
	".vercel",
	".mascot",
	"out",
	"build",
	"coverage",
	"dist",
]);

function group(node) {
	if (ts.isImportDeclaration(node)) return "imports";

	if (ts.isExpressionStatement(node) && ts.isStringLiteral(node.expression)) return "directive";

	if (ts.isVariableStatement(node)) {
		const callable = node.declarationList.declarations.some(
			({ initializer: i }) => i && (ts.isArrowFunction(i) || ts.isFunctionExpression(i)),
		);

		if (callable || node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword))
			return "separate";

		return "variables";
	}

	if (
		ts.isFunctionDeclaration(node) ||
		ts.isClassDeclaration(node) ||
		ts.isTypeAliasDeclaration(node) ||
		ts.isInterfaceDeclaration(node) ||
		ts.isReturnStatement(node) ||
		ts.isExportDeclaration(node) ||
		ts.isExportAssignment(node) ||
		ts.isBlock(node) ||
		ts.isIfStatement(node) ||
		ts.isIterationStatement(node, false)
	)
		return "separate";

	return "actions";
}

function space(file) {
	const text = readFileSync(file, "utf8");
	const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
	const lines = text.split("\n");
	const breaks = new Set();

	const line = (pos) => source.getLineAndCharacterOfPosition(pos).line;

	function visit(node) {
		if (ts.isSourceFile(node) || ts.isBlock(node)) {
			const statements = node.statements;

			for (let i = 1; i < statements.length; i++) {
				const prev = statements[i - 1],
					next = statements[i];
				const kind = group(next);

				if (kind !== "separate" && kind === group(prev)) continue;

				const target = line(
					ts.getLeadingCommentRanges(text, next.pos)?.[0]?.pos ?? next.getStart(source),
				);

				if (target > line(prev.end) && lines[target - 1].trim()) breaks.add(target);
			}
		}

		ts.forEachChild(node, visit);
	}

	visit(source);

	if (!breaks.size) return;

	if (!write) {
		console.error(
			file,
			"missing blank lines before",
			Array.from(breaks, (n) => n + 1),
		);
		process.exitCode = 1;

		return;
	}

	for (const index of [...breaks].sort((a, b) => b - a)) lines.splice(index, 0, "");

	writeFileSync(file, lines.join("\n"));
}

function walk(dir) {
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		if (excluded.has(entry.name) || entry.name === "next-env.d.ts") continue;

		const path = join(dir, entry.name);

		if (path === "launch-video") continue;

		if (entry.isDirectory()) walk(path);
		else if (entry.isFile() && /\.[cm]?[jt]sx?$/.test(path)) space(path);
	}
}

walk(".");
