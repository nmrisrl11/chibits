import { ExternalLink } from "../external-link";

export function SetupHelp({ globalInstall }: { globalInstall: boolean }) {
	return (
		<details className="mb-3">
			<summary className="cursor-pointer py-1 text-sm underline underline-offset-4">
				Set up Codex or update Chibits
			</summary>
			<div className="mt-2 grid gap-2 text-sm">
				<p>
					<ExternalLink
						href="https://developers.openai.com/codex/quickstart/"
						title="Open the Codex quickstart"
						className="underline underline-offset-4"
					>
						Get started with Codex
					</ExternalLink>
					. Sign in and open the folder containing your React app’s package.json. Open a terminal
					there and run <code>node -v</code> to check for Node.js 24.
				</p>
				<p>
					Already installed {globalInstall ? "for all projects" : "in this project"}? Save any local
					skill edits, then run this instead of installing again.
				</p>
				<code className="rounded-md bg-muted p-2 text-xs wrap-anywhere select-all">
					npx skills update chibits {globalInstall ? "-g" : "-p"}
				</code>
				<p>
					Start a new chat in the same folder and type <code>$chibits</code> to check discovery.
				</p>
			</div>
		</details>
	);
}
