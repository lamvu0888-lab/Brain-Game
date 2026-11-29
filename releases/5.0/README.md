# Brain Quest 5.0

This free GitHub Pages release extends My Adventure World on its original site and storage origin. Returning explorers can enable the new sound system or keep their earlier preferences. The original profile, inventory, stars, village, daily journal and learning records use the existing save key.

## Play

- **Explore** opens the illustrated village and daily journey. The Birthday Picnic joins the daily rotation. The birthday invitation story can also be opened directly from the Story library.
- **My Pet** includes spoken greetings, species-specific musical calls, brushing, food and water cues. At the playground, swipe across the grass or tap to throw a ball.
- **My Town** supports moving a blueprint or existing building to an empty plot, turning buildings, undoing a placement and dragging furniture to an empty spot. Tap-based placement also works.
- **Shop** opens the pet supply counter. In Market Day, drag a product to the scanner and finish the till calculation. In Pizza Restaurant, drag tomatoes to a slice or tap it. Cookie Factory and Penguin Cove show illustrated diners and food.
- Visit **Explore → Places → Play park** for mini golf and the art studio. Draw, undo a stroke or stamp a flower. Each explorer keeps one picture. These two activities award no mastery credit.
- In the labs, drag seedlings to the beds, a growing condition to its tray, a sample into the tank or a conductor across the gap. Existing controls also work.

## Sound

The sound choices belong to the active explorer. Parents can test, restart and adjust the channels, choose a device voice, hear a music preview and inspect playback errors. The app retries audio activation after interruptions and requests byte ranges for cached media. Story chapters and classic adventure branches include offline English recordings. Math orders in the ten core math activities can speak the generated quantities from a local phrase bank. Other dynamic dialogue and vocabulary use a device voice. Default browser speech is an opt-in because the device may use an online service.

## Screenshots

[Village entrance](village.png) · [Cookie Factory](bakery.png) · [Word Monster](word-monster.png) · [Birthday invitation](invitation.png)

## Tests and rollback

Run `npm ci`, `npm test` and `npm run check:offline`. Install Playwright's Chromium and WebKit browsers and run `npm run test:browser`. Run `npm run build:offline` after modifying files in `docs`. Physical-device acceptance includes hearing voice, music and rewards in Safari and the installed PWA, then listening again after locking the screen or changing apps. Browser emulation cannot confirm output through a particular device speaker.

To roll back, revert the release merge commit in GitHub and let Pages republish. Version 4.0.1 is commit `408afe4`. A normal update keeps the local profile. Parents can also export an explorer backup before changing release versions.

## Scope

The teaching scenes use illustrated layered 2D artwork. Timed word highlighting depends on word-boundary events from the selected device voice. Offline fallback recordings offer chapter-level playback. The full catalog of suggested optional buildings and recreation activities, including marble runs and math racing, remains future work.
