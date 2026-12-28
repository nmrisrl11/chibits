# Creating mascots with Codex

## First time using Codex?

Follow the [Codex quickstart](https://developers.openai.com/codex/quickstart/) and sign in with an account that has image generation. Open your React project in Codex. Open a terminal in the folder containing the app’s `package.json` and check `node -v`. Use [Node.js 24](https://nodejs.org/en/download) for the commands below. Run the install command in the terminal, then send the mascot prompt in a new Codex chat in that project.

## Choose one installation scope

Choose project scope for a team or a version tied to one app. Choose global scope for personal use across apps. Codex can list both copies at once. If both are installed, check which path you are using before troubleshooting a version mismatch.

With Node.js 24, run this in the target app for a project-only install. The skills CLI places Chibits in `.agents/skills/chibits` and records it in `skills-lock.json`. Decide whether to share these files with collaborators. Private authoring files belong in ignored `.mascot/`.

```sh
npx skills add nmrisrl11/chibits --skill chibits -a codex -y
```

For a user-wide install across projects, add `-g`.

```sh
npx skills add nmrisrl11/chibits --skill chibits -a codex -g -y
```

To test an unpublished checkout, stay in the **target app** and substitute the full path to the skill. Keep the quotes for paths with spaces.

```sh
npx skills add "/absolute/path/to/chibits/skills/chibits" --skill chibits -a codex -y
```

Open a fresh Codex session in the target app. A project install needs no global copy. See the [Windows discovery test](skill-acceptance-test.md#automatic-discovery-without-a-global-installation). The skill includes the React player, review templates and validation scripts. Codex checks for Sharp before packing and installs it locally if needed. First use may require network approval. The playground defaults to `nmrisrl11/chibits`. Set `NEXT_PUBLIC_CHIBITS_SKILL_SOURCE` to override the source at build time.

## Troubleshooting

- **`$chibits` is missing.** Restart Codex in the app where you installed the skill. Run `npx skills list` for a project install or `npx skills list -g` for a global install. On Windows, redirecting `HOME` or `USERPROFILE` can put a global install outside Codex’s search path.
- **Chibits appears twice.** Check both lists and confirm which copy Codex is using before [updating the skill](#update-chibits). A fresh `CODEX_HOME` still sees user-wide skills.
- **Sharp setup fails.** Check that `node -v` reports Node.js 24. From the project root, run `node ".agents/skills/chibits/scripts/check-tools.mjs"` or use the absolute path to the global copy. If Sharp is missing, check npm network access and write permissions before retrying setup. If WebP encoding fails, check the native binaries for your platform.
- **Codex can’t generate artwork.** Check that image generation is available in the current chat and review any pending tool permission requests.
- **The mascot stays still.** The player respects your device’s reduced-motion setting. In the playground, choose **Play all** or use **Next frame** in the inspector to review individual frames.
- **The React component is blank.** Open the sheet URL directly in your browser. For example, `/wave.webp` should load the file at `public/wave.webp`. If it loads, compare the preset’s rows and columns with the [sprite grid](sprite-specification.md).

## Update Chibits

Save any local edits to the installed skill first. From your app folder, update only Chibits in the scope you installed. With the [Skills CLI](https://github.com/vercel-labs/skills), choose one command.

| Installed scope | Update command                 | Verify               |
| --------------- | ------------------------------ | -------------------- |
| Project         | `npx skills update chibits -p` | `npx skills list`    |
| Global          | `npx skills update chibits -g` | `npx skills list -g` |

Review any project lockfile changes. Start a fresh chat and type `$chibits`. If the expected version is missing, check both lists for duplicate installations. Updating the skill leaves existing artwork and copied React players in place.

## One pass

In the playground choose **Use the Codex skill**, select **Project** or **Global**, and copy the command. Pick **Automatic** or **Guided** independently. Changing the workflow changes the prompt and requires no reinstall.

> $chibits Create a red panda mail carrier. Draw and animate a wave, run and successful delivery. Integrate all three into the existing React welcome screen in one pass. Skip approval stops and include a local preview.

Codex makes design choices, checks the artwork and playback, fixes defects and verifies the app. You can still request revisions afterward. Tool permissions may be needed. Nothing is published.

## Guided review

> $chibits Use my attached reference to design a full-body character. Show me the design first. After approval, propose a wave and a watering-can pose. Keep the sheets transparent and show both animations in a local preview before integration.

Review the character first and each still pose second. After animation review you can ask for targeted revisions, for example keeping the first Wave while changing the jump timing. The skill preserves earlier outputs in separate directories.

## From photo to Chibit

Attach just your photo for the default human style. Codex uses Nomer as its primary drawing reference, Tala for optional details and your photo for likeness. You can request another style or provide your own drawing. An approved character keeps its existing design.

Lina is a fictional character. We generated the studio photo, then used that image as the reference for the drawing. Look for the freckles, wavy bob, mustard beanie and striped shirt. The drawing exaggerates the head and simplifies the clothing so those details read at small sizes.

|                                                    AI-generated photo                                                     |                                                             Full-body Chibit                                                              |                                            Wave                                            |
| :-----------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------: |
| <img src="../examples/mascots/reference/photo.webp" width="220" alt="Lina wearing a beanie, red jacket and cuffed jeans"> | <img src="../examples/mascots/reference/character.webp" width="220" alt="Illustrated Lina with freckles, a wavy bob and matching outfit"> | <img src="images/lina-wave.webp" width="220" alt="Lina raising her hand and waving twice"> |

The wave uses [six drawings](../examples/mascots/reference/lina-wave.webp) and [13 timed steps](../apps/playground/src/data/lina-wave.json). The documentation animation plays once. Open the playground example to pause or replay the loop.

1. Attach an image you have permission to use **in the Codex chat**. The playground only displays the example. Choose a clear full-body photo for clothing and proportions, a sketch for silhouette, or an existing mascot for continuity.
2. Name the features to preserve and describe one movement. If you supply a portrait, describe anything outside the crop.
3. Use the character drawing as the reference for later poses. Review the loop at the size it will appear in the app. Keep personal source images out of public assets.

> $chibits Turn my attached image into a full-body chibi. Keep the face, hairstyle, outfit and colors recognizable. Animate a friendly wave with both feet planted. Create the artwork, validate the loop and integrate it into my React app in one pass. Include the offline preview.

For checkpoints, replace the final two sentences with “Wait for my approval after the character, wave pose and animated preview before integrating into React.”

In the playground, open **Use the Codex skill → From photo to Chibit**. On wider screens, you can also open the example directly below Lina’s animation. The prompt follows your workflow selection.

## Add poses to an existing character

Select **Nomer** in the playground and compare **Wave**, **Offline** and **Empty**. The same character greets visitors, searches for a signal and looks into an empty box. In **Use the Codex skill**, expand **Add poses to an existing character** for a copyable prompt. Open your own mascot’s project and name the action you want to preserve.

> $chibits Use my mascot’s approved design in this app. Keep the existing wave and components intact. Add Offline by raising a phone to look for a signal. Add Empty by peeking into an empty box and blinking. Animate and integrate both in one pass. Verify the original wave still plays unchanged.

See the [separate Next.js acceptance test](skill-acceptance-test.md#p1--continuing-mika-in-an-existing-nextjs-app) for how we verified that adding two poses preserved the original animation.

## Make the result fit your app

Include the character, actions, target screen and trigger. For example, ask for a single sip loop on a break timer, with a pause button and reduced-motion support. Attach your own reference if you have one. For artwork only, say “Stop after the offline preview and leave the app unchanged.”

The default React handoff uses `src/chibits/` for the player, MIT license and timing JSON, and `public/mascots/` for WebP sheets. Existing projects can use different paths. Keep `.mascot/` private. It holds the character profile, artwork, recipes and review notes. Ask Codex to reuse the profile when adding an action.

> $chibits Reuse Miso’s profile. Keep the sip animation unchanged and add a wave when the timer finishes. Integrate and test it in one pass.

If the original profile lives in another project, give Codex its location and name the approved illustration. The [existing app guide](../skills/chibits/references/existing-apps.md) covers private imports, proportion checks, file preservation and the Next.js App Router. See [Mika’s test results](skill-acceptance-test.md) for an example.

## Local workflow

Use Node.js 24 and run `npm ci` from the Chibits root. Open [the tool guide](../skills/chibits/references/tools.md) for the recipe, CLI and standalone setup. Sharp is only needed for authoring. The HTML preview runs offline. The skill includes two [illustrated style references](../skills/chibits/assets/style/README.md). It contains no reference photos or sprite sheets.

Run `npm run test:skill` to check gallery sheets, packing, transparency, offline previews, profile imports, proportion comparisons and file preservation. Run `npm run format` and `npm run format:check` before sharing revisions.

## Release verification

[Run the post-deployment test in a separate React repository](skill-acceptance-test.md).
