# Installing and publishing Brain Quest 3

The playable files live in `docs/`. The web game uses the existing GitHub Pages project URL and needs no Xcode installation, Apple subscription, hosting server or API key.

## Local development

Use Node 22 or later. From the repository root, run:

```sh
npm ci
npm run build:offline
npm test
npm run check:offline
npx playwright install --with-deps chromium webkit
npm run test:browser
npm run serve
```

Open [the local adventure](http://127.0.0.1:4173/Brain-Game/). Use HTTP localhost for service-worker testing. Double-clicking index.html from Finder cannot run a module-based PWA. To test with an installed Chromium binary, set `BQ_CHROMIUM_PATH` to its full path and run `npx playwright test --project=phone-chromium --project=tablet-chromium --project=desktop-chromium`.

The browser suite covers child-facing navigation, map movement, individual scene actions, assisted and independent answers, persistence and offline relaunches. The configured tablet and phone browser projects emulate devices. Check voice availability, audio interruptions, Home Screen installation and performance on your own iPhone/iPad before a family rollout.

## Update the existing repository from the package

1. Make a new branch in `lamvu0888-lab/Brain-Game` from the current publishing branch. Unzip the download. Copy its contents into the repository root, so the new entry point is `docs/index.html`. Include the hidden `.github/workflows` directory when copying. Keep unrelated native project files.
2. Run the local checks above, including `npm run build:offline` after the last edit to any file in `docs/`. Commit the generated `docs/sw.js` along with the changes.
3. Push the branch and open a pull request. Wait for **Verify web adventure** to pass, then merge into the existing Pages publishing branch. Leave the Pages source on its existing branch and `/docs` folder. If rebuilding a fresh fork, select **Settings → Pages → Build and deployment → Deploy from a branch**, then select the release branch and `/docs` folder.
4. In **Actions**, open the Pages build and deployment run for the merged commit. After it succeeds, open [Brain Quest](https://lamvu0888-lab.github.io/Brain-Game/), confirm the Adventure Island title, complete a cookie order, and try reopening the game offline after it finishes caching. On a previously installed copy, use the offered **Update** at a stopping point or close all open Brain Quest windows and relaunch.
5. On iPhone or iPad, open the Pages URL in Safari, tap **Share → Add to Home Screen**, then launch the icon. Load the game once online and let it finish saving the offline resources. Device and browser storage policies affect how long offline data can be retained.

The new release reads supported progress from the old `bq-web-v1` key on its first launch in the same browser and origin. Examples include stars, grade, voice preferences and previously earned buildings. The old key remains available. Progress belongs to the browser or installed app that created it. Different devices, profiles or private windows may use separate storage.

## Cache updates and rollback

`npm run build:offline` generates the worker precache manifest and a content-derived version. A failed download prevents that release from taking control. An open mission keeps its active worker until the child accepts an update or all old tabs close.

To roll back, revert the release commits in Git and let the same Pages workflow publish. For a rollback within version 3, rebuild the worker and check in the resulting file. Reverting to version 1 restores its original worker and interface. Newer version 3 progress stays in its own key and is readable when version 3 returns. Avoid deleting site data when troubleshooting with a child's device.

[GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Service worker lifecycle and offline caches](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers)

## Local verification for 3.0.0

The release was exercised in a real headless Chromium engine with Playwright device emulation. Browser tests used the same `/Brain-Game/` path as the live site. All 61 executed checks passed across iPhone 13, seventh-generation iPad and desktop viewport configurations. This count includes a phone-only test visiting every mission at 320 × 568 and 844 × 390. The Node suite passed its 28 tests, including 125,000 seeded math orders, 38,500 independent field notes, puzzle solvability, fictional and nonfiction story answers, migrated saves, learning evidence, reward idempotence and cache replacement.

Browser coverage includes a three-stop picnic completed through the normal interface, an interrupted notebook answer restored after reloading, migrated stars and buildings, offline fetches of the complete precache, word-building, comprehension, direct cookie and specimen drags, construction, out-of-order attempts and independent profile settings. Speech control tests use a deterministic speech driver to verify cancellation, pause, resume and mute. They do not measure pronunciation or speaker output. WebKit CI projects are included. The local environment could not download the WebKit binary. Physical iPhone and iPad tests remain outstanding.
