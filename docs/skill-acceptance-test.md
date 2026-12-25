# Chibits skill acceptance tests

## Miso · Project install and one pass · 2026-12-25

**Passed locally on Windows.** In a fresh Vite React TypeScript repository, Codex created a red panda, drew a tea pose and six sipping frames, inspected the encoded sheet and integrated a working break timer without intermediate artwork approvals. The app lets users choose one, three or five minutes and pause motion independently.

| Check           | Evidence                                                                                                                                                                                                                                                 |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Starting point  | Local repository `chibits-one-pass`, baseline `71bdcd4`, Node 24.14.0, Vite 8.4.6. The unmodified starter built successfully.                                                                                                                            |
| Scope           | Skills CLI 1.12.2 installed only Chibits from the unpublished checkout without `-g`. Codex discovered an enabled `repo` copy alongside the existing `user` copy. All authoring commands explicitly used the project copy.                                |
| Setup           | `check-tools.mjs --setup --character miso` created the private profile, installed isolated Sharp and verified WebP support.                                                                                                                              |
| Animation       | A 3 × 2 transparent WebP, 288px cells, quality 92, 125,640 bytes. Automatic sole alignment kept all six frames on the same baseline. Eight timed steps span 4.1 seconds.                                                                                 |
| Inspection      | Six gaps around the sprout and 133 pale regions in the fur, eyes and bowl were reviewed on contrasting backgrounds. Zero motion warnings. Final validation passed. All six frames played at 1× and 0.5× in the offline preview.                          |
| React           | The handoff exported the player, MIT notice, sheet and timing JSON. Codex wired them into the timer. Edge observed six positions at 1280px and one stationary position at 390px with reduced motion. Timer start, pause and reset passed at both widths. |
| Reproducibility | A clean local clone of `cbd795e` passed `npm ci`, lint and production build with the WebP present in dist. Private artwork, the project skill and its local-path lock were excluded from this commit.                                                    |
| Playground      | The local static build passed all four combinations of installation scope and workflow at 390px and 1280px. Both copy buttons supplied the displayed text to a simulated clipboard.                                                                      |

This trial used the existing conversation and a local skill source. A new account, the published release command and other operating systems remain unverified. Repeat the [one-pass prompt](creating-mascots.md#one-pass) in a fresh chat after publication. The permission prompts required by the host are separate from artwork approval.

## Local regression check · 2026-12-25

The updated checkout was installed in a temporary Git repository using skills 1.12.2 without `-g`. Codex listed the project copy as enabled with `repo` scope and the existing global copy separately with `user` scope. The project install created `.agents/skills/chibits` and `skills-lock.json`.

- An unavailable OS account lookup exposed a Windows diagnostic failure. After adding a fallback, setup installed Sharp under `.mascot/tools` and passed the WebP round trip. Repeated setup preserved the character profile.
- The new offline inspector displayed 29 contrast strips and 191 candidate crops from the original Pip sheets in Edge. The export command revalidated those sheets and created a separate React handoff in the temporary repository.
- The browser smoke test ran against the existing Moonlight Post production preview. It observed 8, 12 and 9 positions at desktop width and one stationary position per action at mobile width with reduced motion.

This regression check reused Pip's existing art. The Miso trial above covered original artwork.

## Pip trial · 2026-12-25

**React delivery passed on Windows. First-time installation remains partially verified.** The user approved Pip, the three poses, the animations and the integrated demo without having to copy files, install dependencies manually or edit code. The trial required a second install and used the existing conversation for artwork. It does not establish a single uninterrupted first run.

### Environment and installation

- Tested [Chibits at ff2457e](https://github.com/nmrisrl11/chibits/tree/ff2457ec581b4069f8de7aab7292b28a31d2a4ac) with Node 24.14.0, npm 11.12.0, skills 1.12.2 and Codex CLI 0.180.0-alpha.5.1.
- The standalone local repository `chibits-skill-test` used Vite, React and TypeScript. The baseline build passed at `9453ca7`. Moonlight Post passed at `48d2af9`.
- The command came from the release record. The text displayed in the [live guide](https://chibits.vercel.app) was not independently verified. The installer copied only Chibits and reported that it skipped its GitHub security assessment on the first attempt.

```sh
npx skills add nmrisrl11/chibits --skill chibits -a codex -g -y
```

**First failure.** The installer wrote to the temporary Windows profile, but a fresh Codex process returned no Chibits entry. The first concept used the installed instructions directly. With the normal Windows home and a fresh `CODEX_HOME`, the same command changed discovery from zero entries to one enabled user skill. Both the default and test configurations then found it without a forced refresh. This points to the test setup. No skill change was required for discovery.

### Artwork and playback

Pip is a tarsier courier. The user approved the character, then three separate stills, then the offline animation preview before integration. The first running sheet kept the same arm forward through both strides. Only that sheet was regenerated. The final run alternates arms.

| Action     | Drawings | Grid  | WebP size | Alpha flags | Pale regions |
| ---------- | -------- | ----- | --------- | ----------- | ------------ |
| Hello      | 8        | 4 × 2 | 213.3 KiB | 5           | 38           |
| On the Way | 12       | 4 × 3 | 407.5 KiB | 12          | 55           |
| Delivered  | 9        | 3 × 3 | 236.8 KiB | 2           | 79           |

The initial encoder check reported a missing Sharp module. Codex installed Sharp 0.35.6 under the ignored `.mascot/tools` folder and verified the encoder. Each sheet used transparent 288px cells, WebP quality 92 and separate CSS shadows.

All 29 drawings were inspected on white, black and checkerboard backgrounds. Enlarged crops showed intentional contours, small gaps, highlights, clothing details and the letter. All three final validation gates passed with private review notes. The offline Edge preview reached every drawing at 1× and 0.5×. Frame stepping worked and reduced motion started paused.

### React handoff

- The test app included the bundled player, MIT notice, three sheets and three playback configs. The clean checkout matched the approved WebPs byte for byte and the JSON after normalizing line endings.
- Lint and production build passed. A separate local clone built with `npm ci` and `npm run build` using only the repository and its locked dependencies. Runtime dependencies were React and React DOM.
- Edge loaded all three sheets with HTTP 200 at 1280px and 390px viewport widths. Desktop playback advanced through the delivery flow. The narrow viewport used reduced motion and held each initial frame. Play and pause controls switched state. This was browser emulation on Windows. Physical phones, other operating systems and deployed test-app hosting were outside this run.

### Improvements in priority order

1. **Make setup failures actionable.** Have `check-tools.mjs` distinguish a missing Sharp install from a broken encoder, show the isolated install command and verify it after setup. Add the Windows home check to the installation guide for discovery failures.
2. **Check movement before packing.** For a run, compare opposite foot contacts and require the leading arm to swap. Check the last-to-first transition at half speed. A valid grid can still contain an incorrect stride.
3. **Bundle visual review into the skill.** Generate the contrast sheets and enlarged candidate crops used here in one command. Group repeated highlights for inspection while retaining per-cell coordinates and the final digest check. This run produced 191 candidates and required custom inspection scripts.
4. **Make the handoff repeatable.** Provide a command that exports the player, license, sheets and runtime JSON, checks destination collisions and verifies the asset URLs. Include a small smoke test for action switching and reduced motion.

**Next acceptance run.** Use a fresh OS account, copy the command directly from the live guide and start a new Codex conversation in the target repository. Complete the workflow after one install without reading the skill manually. Record the result separately and repeat on macOS or Linux before claiming cross-platform coverage.

## Guided release test

> Let's test the Chibits skill end-to-end in a fresh React project, from installation to generating and integrating a new mascot without any manual setup. Let's review the character design first.

## Test in a separate repository

On Windows, use a fresh OS account for full isolation. For a fresh Codex configuration on an existing account, set only `CODEX_HOME` and confirm that `$chibits` is absent before installing. Keep the normal Windows home directory. Overriding `USERPROFILE` or `HOME` can send the installer to a temporary directory while Codex still searches the account's real `.agents/skills` directory. A global install persists across Codex profiles on that account.

- [ ] Start with a fresh, standalone React project in its own Git repository outside the Chibits workspace. Use Node.js 24 and a clean Codex profile with image generation. Confirm the app builds before testing. No preinstalled Chibits skill, shared workspace dependencies or manually installed Sharp.
- [ ] Open [the production playground](https://chibits.vercel.app), choose **Use the Codex skill** and run the displayed command unchanged. Verify it targets the intended GitHub repository and installs only Chibits. A local checkout path is a failure. Record the command and tested revision.
- [ ] Start a new Codex session in the React project. Confirm `$chibits` is available and use the prompt above.
- [ ] **Stop for character approval.** Review one original full-body concept. No poses, sheets or app edits until approved.
- [ ] Approve the still poses separately. Have Codex generate transparent WebP sheets, validate them and open the offline preview. Check alignment, timing and transparency on light and dark backgrounds. Approve the animation before integration.
- [ ] Have Codex integrate the approved mascot. Check the app on desktop and mobile, verify reduced motion and confirm the sheet loads without errors in the production build.
- [ ] Build from a clean checkout of the test repository using its lockfile. Confirm the player needs only React and the app runs without the Chibits source repository, authoring tools or private assets.

## Pass criteria

The only user actions after project creation should be the single install, starting Codex, describing the mascot, granting required permissions and reviewing artwork. Record any manual file copying, dependency setup, path repair or code fixes as failures before attempting a workaround.

Record the test repository, date, Vercel URL, GitHub revision, environment, build results and first failing step. Keep reference images, credentials and authoring drafts private.
