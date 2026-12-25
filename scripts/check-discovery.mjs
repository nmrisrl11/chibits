import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";
import assert from "node:assert/strict";

assert(process.argv[2], "Pass the project root with Chibits installed");

const project = realpathSync(process.argv[2]);
const control = mkdtempSync(join(tmpdir(), "chibits-control-"));

async function check(cwd, expected) {
	const proc = spawn("codex", ["app-server"], {
		cwd,
		windowsHide: true,
		stdio: ["pipe", "pipe", "inherit"],
	});
	const lines = createInterface({ input: proc.stdout })[Symbol.asyncIterator]();
	let id = 0;
	const timer = setTimeout(() => proc.kill(), 60000);

	async function send(method, params) {
		proc.stdin.write(JSON.stringify({ method, id: ++id, params }) + "\n");

		for (;;) {
			const line = await lines.next();

			assert(!line.done, "Codex closed or timed out");

			const message = JSON.parse(line.value);

			if (message.id !== id) continue;

			if (message.error) throw Error(message.error.message);

			return message.result;
		}
	}

	try {
		await send("initialize", {
			clientInfo: { name: "chibits_check", version: "1.0.0" },
			capabilities: { experimentalApi: true },
		});
		proc.stdin.write(JSON.stringify({ method: "initialized" }) + "\n");

		const session = await send("thread/start", {
			cwd,
			ephemeral: true,
			sandbox: "read-only",
			approvalPolicy: "never",
		});

		assert(session.thread.id);

		const { data } = await send("skills/list", { cwds: [cwd] });
		const [entry] = data;

		assert.deepEqual(entry.errors, []);

		const found = entry.skills.filter((s) => s.name === "chibits");

		assert.equal(
			found.length,
			expected,
			"Expected " + expected + " Chibits entries. Check for a global installation.",
		);

		if (expected) {
			assert.equal(found[0].scope, "repo");
			assert.equal(found[0].enabled, true);
			assert.equal(
				realpathSync(found[0].path),
				realpathSync(join(cwd, ".agents/skills/chibits/SKILL.md")),
			);
		}

		console.log(expected ? "PASS project: enabled repo skill" : "PASS control: no Chibits");
	} finally {
		clearTimeout(timer);
		proc.stdin.destroy();
		proc.stdout.destroy();
		proc.kill();
		await new Promise((done) => {
			if (proc.exitCode !== null || proc.signalCode) done();
			else proc.once("exit", done);
		});
	}
}

try {
	execFileSync("git", ["init", "-q", control]);
	await check(control, 0);
	await check(project, 1);
} finally {
	rmSync(control, { recursive: true, force: true, maxRetries: 5 });
}
