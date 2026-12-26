# Chibits skill acceptance tests

## Mobile and clean project setup · 2026-12-26

At `b75956b`, automated tests on the [live playground](https://chibits.vercel.app) passed in touch emulation with Edge and WebKit. At 390px, Guided added an approval step to the prompt. The installation command copied successfully. Mochi’s Empty cart inspector advanced to frame 2 of 8, copied the component and downloaded `empty-cart.webp`. The inspector also fit at 740 × 360 and 320 × 568 without horizontal scrolling. WebKit started paused with reduced motion.

In an isolated Node.js 24 Linux container, a fresh Vite React TypeScript project built before and after project-local installation and setup. Codex discovery passed and Sharp reported the WebP encoder ready. This trial covered setup only. Physical phones and independent first-time users remain untested in this trial.

## Piko · Artwork and React integration · 2026-12-26

**Passed on Windows with agent review.** A fresh Vite 8.4.6 React TypeScript repository (`piko-trial`, local commit `7b67b22`) built before integration. The project install from GitHub at `e9e33c9` supplied the scripts. A global copy was also present. The agent selected the original chick concept, the raised-wing still and the final chirp animation.

- Sole alignment and a baseline of 86.8% placed the feet over the CSS shadow. The 2 × 2 WebP used 288px cells, quality 92 and 66,066 bytes. All six flagged regions were eye highlights. Final validation passed without motion warnings.
- A clean clone built with `npm ci` and `npm run build` without the skill, Sharp or private drafts. The output sheet matched the reviewed bytes. React and React DOM were the only runtime dependencies.
- Edge showed all four positions at 1280px and one stationary position at 390px with reduced motion. Pause, resume and half speed passed. The 320px dark layout fit without horizontal scrolling.

## Gallery and published install · 2026-12-26

At revision `a9945b4`, all 48 original sheets, 48 previews and three reference files passed public asset verification. In Edge on Windows, all 18 new cards on the [production playground](https://chibits.vercel.app) copied TSX pointing to the matching downloaded WebP. Sprout’s Achievement download passed on retry after an eight-second timeout.

Byte’s 404 Not found, Mochi’s Empty cart and Sprout’s Welcome advanced at 1280px. With reduced motion at 390px and 320px, each inspector held one frame and had no horizontal overflow. These were emulated viewports.

In an isolated Linux Node 24 container, a fresh React TypeScript Git repository at `/tmp/trial` built with Vite 8.4.6. The command displayed under **Use the Codex skill** installed only Chibits at project scope.

```sh
npx skills add nmrisrl11/chibits --skill chibits -a codex -y
```

The Skills CLI skipped its security assessment because GitHub did not confirm public visibility. The first discovery attempt stopped because npm omitted the optional Linux executable for Codex 0.180.0. In a separate clean container with the matching Linux package installed explicitly, the empty control found no Chibits skill and the test repository found one enabled project skill. Setup created the private profile, installed Sharp locally and verified WebP encoding. This run did not cover guided artwork approvals or integration of a newly generated mascot.

## P1 · Continuing Mika in an existing Next.js app

**Passed on Windows in a local copy of the Chibits playground.** The existing Next.js App Router app built before integration. The test added a separate `/mika` page with the existing Chibit player, site header, buttons and reduced-motion hook. No tracked host files changed. The test used local public assets and a static export. Production R2 delivery and deployment were outside this run.

| Action | Cells | WebP bytes | Result                                                                           |
| ------ | ----: | ---------: | -------------------------------------------------------------------------------- |
| Wave   |     6 |    268,236 | Original bytes and parsed playback data preserved. Only the runtime URL changed. |
| Think  |     4 |     69,162 | Hand to chin, head tilt and blink.                                               |
| Cheer  |     4 |     82,868 | Arms open and lift into a two-fist cheer.                                        |

All three sheets passed final validation. The new sheets used 288px cells, quality 92 and sole alignment. Review covered 229 pale regions and five intentional gaps around curls and hands, with zero motion warnings.

### Regression run with the revised skill

- [Profile discovery and import](../skills/chibits/references/existing-apps.md) found Mika in the earlier React and current Next.js projects. A separate private target accepted the original profile and concept twice. The concept matched byte for byte. The existing Next.js profile remained intact.
- Against Wave cell zero, Think was 0.4% taller and Cheer was 5.2–5.6% taller. All eight new drawings passed the standing silhouette checks. Visual comparison remains necessary for facial details and clothing.
- The preservation baseline covered 112 existing source and asset files **after** the initial P1 integration. All remained byte-identical through rebuild and browser testing. Separate automated fixtures exercised changed and missing files.
- Edge observed 6, 4 and 4 positions at 1280px and one stationary position per action at 390px with reduced motion. Pause, resume and half speed passed for each action. At 320px the controls fit, navigation returned to the gallery and the inspector opened without browser errors.

## Mika · Project-only one pass · 2026-12-25

**Passed on Windows.** The separate Vite React TypeScript repository `chibits-clean-session` built before authoring. The Skills CLI installed the revised local checkout at project scope. With the global Chibits folder temporarily outside discovery, an empty repository returned zero entries and the app returned exactly one enabled project skill. A fresh ephemeral Codex session received `$chibits` and the fictional sample photo without a skill path. The global installation was restored and its skill file verified afterward.

- The session generated the character, wave pose and six drawings, aligned the shoes and repaired residual alpha in a shoe gap. It completed final review, offline preview, React handoff and production build without user intervention. The 3 × 2 sheet has 288px cells and weighs 268,236 bytes.
- The offline inspector retained all 184 candidate coordinates and counts across 41 groups and individual tiles. The motion report contained no warnings.
- Edge verified six positions at 1280px, one stationary position with reduced motion at 390px, pause, resume and half speed. A separate run against the production build reproduced those results.
- The session retried npm with a private cache after a Windows permissions error and switched preview ports after a conflict. The subsequent cache default was tested separately with a clean Linux installation. Linux passed discovery, setup and the 15-test suite. Photo generation and React browser verification ran on Windows.

## Lina · Published project install and automatic discovery

**Passed on Windows in two complementary tests.** The first exercised the published workflow from a photo to a React build. The second isolated automatic discovery in new Codex sessions. The original Lina run used separate sessions for those checks.

### Published one-pass workflow

In a new Git repository named `chibits-github-photo`, scaffolded with Vite 8.4.6, React 19 and TypeScript on Node 24.14.0, we installed from GitHub with the project command.

```sh
npx skills add nmrisrl11/chibits --skill chibits -a codex -y
```

- **Source.** `skills-lock.json` pinned [66e57c2](https://github.com/nmrisrl11/chibits/tree/66e57c2186951feac9f4b83f7332ea48ddb9d422). The existing session also had a global copy. All authoring commands used the installed project directory.
- **Setup.** The agent ran `check-tools.mjs --setup --character lina`. It created a private profile, installed Sharp under `.mascot/tools` and verified WebP support. Git ignored the reference. The user supplied no manual dependency setup, file copies or design approvals.
- **Artwork.** Starting from [the sample photo](../examples/mascots/reference/photo.webp) alone, the agent generated a new character, raised-hand pose and six drawings for a double wave with a blink. The resulting test sheet differs from the playground example.
- **Recovery.** Packing initially failed with `EEXIST` because the agent had created the output directory. It retried with a new path and centered the character in a further revision. Use a fresh destination that the packer can create.
- **Review.** The final 3 × 2 transparent WebP used 288px cells, quality 92 and 109,874 bytes. The offline preview showed all six drawings on white, black and checkerboard backgrounds. Inspection identified seven intentional openings between curls and 180 light regions in facial and clothing details. Final validation passed with the recorded review digest and zero motion warnings.
- **React.** Handoff exported the player, MIT license, WebP and playback JSON. The agent wired the controls. Lint and production build passed with only React and React DOM as runtime dependencies. Edge observed six positions at 1280px and one at 390px with reduced motion. Play, pause, speed and overflow checks passed at 320px and 1024px. The app ran locally.

### Automatic discovery without a global installation

Codex CLI 0.180.0-alpha.5.1 started separate ephemeral, read-only threads with independent Codex homes. The first control still saw a user copy despite overrides to `HOME`, `USERPROFILE` and `CODEX_HOME`. We temporarily moved the global Chibits folder outside the search path, repeated both sessions and restored the folder, verifying the original skill file contents.

| Fresh session        | Native `skills/list` result                                           | Errors |
| -------------------- | --------------------------------------------------------------------- | ------ |
| Empty Git repository | No Chibits entry                                                      | 0      |
| React repository     | Exactly one enabled `repo` entry at `.agents/skills/chibits/SKILL.md` | 0      |

Neither session supplied a skill path or forced a refresh. This verifies automatic registration for the project. The registry check did not invoke image generation or test model selection from an untagged prompt.

### Repeatable release checks

Run the following in the Chibits checkout with Codex CLI on PATH and a separate project containing the installed skill. Use an account without a global Chibits installation. The command leaves installed skills alone and fails on duplicate or user-wide entries.

```sh
npm run test:discovery -- "/absolute/path/to/target-app"
```

The [discovery check](../scripts/check-discovery.mjs) opens two ephemeral read-only threads, first in a temporary empty repository and then in the target project. It checks the enabled status, scope and resolved path. Both controls passed on Windows and in a Linux Node 24 container. The [portability workflow](../.github/workflows/skill-portability.yml) repeats installation, WebP setup, discovery and the skill suite on Ubuntu and macOS for relevant pull requests or manual dispatch. [The earlier release run](https://github.com/nmrisrl11/chibits/actions/runs/51805384875) passed on both platforms. These checks require no image generation.

For a full acceptance run, start a separate fresh session in that project, attach the sample photo and invoke `$chibits` with the [one-pass prompt](creating-mascots.md#one-pass). Request pause and half-speed controls. Verify the offline preview, all scheduled positions, reduced motion, controls and production build. Record any retries. Keep drafts and review notes private.

The [tool guide](../skills/chibits/references/tools.md) covers revision suggestions, JSON-only validation, grouped review crops and sequence-based smoke tests. Setup uses the ignored `.mascot/cache` directory for npm downloads so a locked user cache does not prevent a first install.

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

This trial used the existing conversation and a local skill source. The later Lina trial above covers the published command and isolated project discovery. The permission prompts required by the host are separate from artwork approval.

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

### Follow-up on Pip findings

The Miso and Lina trials exercised the resulting setup diagnostics, motion checks, contrast inspector, React handoff and browser smoke test. Run contacts still rely on accurate annotations. Keep checking the stride visually.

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

For guided review, the only user actions after project creation should be the single install, starting Codex, describing the mascot, granting required permissions and reviewing artwork. Record any manual file copying, dependency setup, path repair or code fixes as failures before attempting a workaround.

Record the test repository, date, Vercel URL, GitHub revision, environment, build results and first failing step. Keep reference images, credentials and authoring drafts private.
