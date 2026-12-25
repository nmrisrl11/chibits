# Creating mascots with Codex

Install the [skill](../skills/chibits/SKILL.md) once from this checkout with Node.js 24.

```sh
npx skills add ./skills/chibits --skill chibits -a codex -g -y
```

Open a fresh Codex session in the target app. The skill includes the React player, review templates and validation scripts. Codex checks for Sharp before packing and installs it locally if needed. First use may require network approval. After publication set NEXT_PUBLIC_CHIBITS_SKILL_SOURCE to the GitHub owner/repository slug at build time to show the remote command in the guide.

## Example request

> $chibits Use my attached reference to design a full-body character. Show me the design first. After approval, propose a wave and a watering-can pose. Keep the sheets transparent and show both animations in a local preview before integration.

Review the character first and each still pose second. After animation review you can ask for targeted revisions, for example keeping the first Wave while changing the jump timing. The skill preserves earlier outputs in separate directories.

## Local workflow

Use Node.js 24 and run `npm ci` from the Chibits root. Open [the tool guide](../skills/chibits/references/tools.md) for the recipe, CLI and standalone setup. Sharp is only needed for authoring. The HTML preview runs offline. No reference photos or generated sheets are included with the skill.

Run `npm run test:skill` to check the gallery sheets, packing, transparency and offline previews. Run `npm run format` and `npm run format:check` before sharing revisions.

## Release verification

[Run the post-deployment test in a separate React repository](skill-acceptance-test.md).
