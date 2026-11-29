# Running, testing and publishing the web game

The release uses the existing GitHub Pages project URL and `main/docs` publishing source. The runtime is static and offline-capable. Xcode, Apple signing, a backend and API keys are unnecessary for this web release.

## Run the full verification

Use Node 22 or later. From the repository root:

```sh
npm ci
npm run build:offline
npm test
npm run check:offline
npx playwright install --with-deps chromium webkit
npm run test:browser
npm run serve
```

Open [the local adventure](http://127.0.0.1:4173/Brain-Game/). Serving the project under its Pages prefix catches incorrect asset paths. The web app needs HTTP localhost or HTTPS. Double-clicking index.html in Finder cannot reproduce a PWA install.

The model suite covers mathematics, written transfer, puzzles, story answers, economics, daily/weekly progression, migration and backup. The browser suite interacts with the actual screens, including onboarding, purchases, building, stories, daily resume and resets. Its offline test installs the service worker on a dedicated origin, switches off the server, checks that an uncached request fails, then reopens the game and plays from cached files. Audio tests use a controlled voice driver so they can inspect pause, cancellation and device-local selection. Phone and tablet dimensions simulate devices. Real-device audio, installation and battery use need a physical check.

For a local Chromium executable, set `BQ_CHROMIUM_PATH` to its full path and run `npx playwright test --project=phone-chromium --project=tablet-chromium --project=desktop-chromium`. CI also runs WebKit at phone and tablet sizes.

## Updating an existing repository or restoring the ZIP

1. Unzip the source package, open a branch from the current publishing branch, and copy the enclosed files into the root of the existing repository. Include the hidden `.github/workflows` directory. The game entry point must be `docs/index.html`. Keep any unrelated native sources.
2. Run the local commands above. Regenerate and commit `docs/sw.js` after changing game files or artwork. CI checks its content-derived version against the actual files.
3. Push the branch, open a pull request and wait for **Verify web adventure**. Merge the verified changes to `main`. Keep the existing Pages source. For a new fork, choose **Settings → Pages → Deploy from a branch → main → /docs**.
4. Wait for **pages build and deployment**, open the [live site](https://lamvu0888-lab.github.io/Brain-Game/), and check that the page title begins with **Brain Quest 4.0**. Try adopting a companion with a new profile or visiting My Pet with an existing one. [Repository workflows](https://github.com/lamvu0888-lab/Brain-Game/actions)
5. On a previously installed copy, accept **Update** at a stopping point or close every Brain Quest window and reopen online. Safari's **Share → Add to Home Screen** launches the app in standalone mode. Let the complete offline installation finish before disconnecting.

## Saves and rollback

On the original site and browser, version 4 migrates the `bq-web-v3` or `bq-web-v1` save to `bq-web-v4`. The earlier copies remain available. New profiles enter onboarding. Existing explorers keep their in-game identity, stars, grades, placed properties and activity evidence. Changing a nickname is available in Parents. A profile backup contains that explorer's local game data.

To roll back, revert the release merge in Git, verify it and publish the earlier version using the same Pages source. The saved version 4 data remains in its own key for a later return to 4.0. Activity performed while playing the older version will live in that version's save. Preserve a backup before manually clearing browser storage.

[GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Service worker lifecycle](https://web.dev/articles/service-worker-lifecycle)
