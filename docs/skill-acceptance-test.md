# Test the published Chibits skill

**Pending.** Run after the skill is available on GitHub and the production playground is live on Vercel.

## Prompt to resume

> Let's test the Chibits skill end-to-end in a fresh React project, from installation to generating and integrating a new mascot without any manual setup. Let's review the character design first.

## Test in a separate repository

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
