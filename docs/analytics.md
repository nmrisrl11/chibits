# Playground analytics

Vercel counts pageviews. [Chibits Playground Activity](https://us.posthog.com/project/410223/dashboard/2557271) shows rolling 30-day action totals in the shared My Apps project. All insights filter on `app = chibits`. A fresh random ID per action makes user counts, retention and individual funnels misleading.

## Event guide

All event names start with `chibits_`.

| Suffix                   | When it counts                                                                                      |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| character_selected       | A different character is selected. The initial gallery is excluded.                                 |
| inspector_opened         | A sheet opens in the inspector.                                                                     |
| download_requested       | Someone activates Download WebP. The browser does not confirm completion.                           |
| component_copied         | The React component reaches the clipboard.                                                          |
| manual_copy_offered      | A clipboard write fails and the interface offers manual selection.                                  |
| control_used             | Explicit play, pause, replay, step, scrub, size, speed or shadow controls. Sliders count on commit. |
| guide_opened             | The Codex guide opens.                                                                              |
| install_command_copied   | The installation command reaches the clipboard. Installation itself is unknown.                     |
| prompt_copied            | A guide or inspector prompt reaches the clipboard. Inspector copies include character and pose.     |
| github_clicked           | The header repository link is activated. GitHub stars are unknown.                                  |
| reference_example_opened | The photo link opens the guide with the example expanded, or someone expands it inside the guide.   |
| coffee_clicked           | Someone follows the footer coffee link. A donation is unknown.                                      |

## Launch reporting

The four launch tables require `reporting_period = launch_v1`. Earlier actions remain in the six historical charts. Download requests and successful component copies are grouped by character and pose. Manual copy offers count separately.

Guide copies include `installation_scope` (project or global) and `workflow` (one_pass or guided). Prompt copies include `prompt_source` (guide, reference or inspector). Inspector prompts have no guide settings. The `copy_type` field distinguishes install, prompt and component actions, including failed writes.

Browsers reporting `navigator.webdriver` skip Chibits PostHog events. For manual production checks, keep `?chibits_qa=1` in the page URL. Neither safeguard disables Vercel pageviews. Earlier automated checks and unmarked manual checks can appear in historical totals.

## Configuration and privacy

The **Most inspected poses** table breaks down inspector opens by character and pose together. For example, Cat / Knead and Tibo / Reset retain their character context. A fresh Brave profile with Global Privacy Control enabled sends no Chibits events. Check browser privacy signals and blocked network requests when diagnosing missing counts. Successful requests can take several minutes to appear in the dashboard.

Set the public US project token as `NEXT_PUBLIC_POSTHOG_KEY` in Vercel production. CI pulls it before building. Leave it unset to disable capture on the next build. Never use a personal API key.

The [sender](../apps/playground/src/lib/analytics.ts) posts directly over HTTPS without a PostHog SDK, cookies, storage, person profiles or session replay. Only the production homepage with a mounted gallery can send. The sender respects Global Privacy Control and Do Not Track, skips offline browsers and omits referrers. It sends fixed action names and applicable character, pose and control labels. Clipboard text, code, prompts, asset URLs and query strings stay out of the payload. Network failures and blockers can reduce totals.

Run `npm run test:skill` for mocked sender tests. To check a release without polluting analytics, intercept the capture endpoint in browser tests and inspect the request bodies locally.
