# Brain Quest 3.0 · Adventure Island

[Play Brain Quest](https://lamvu0888-lab.github.io/Brain-Game/)

Tap **Play Adventure** to help Pip prepare the island picnic. Pick up cookies and serve each plate, share fish among the penguin chicks, then gather fruit for the picnic. You can also tap a path to walk, visit one of the seven buildings, or pick a single activity from **Explore all missions**.

**Back to Map** takes you to the beginning from every game. The **Brain Quest** compass and **Play** navigation do the same. The game saves after meaningful actions. **Resume Adventure** continues the current trip. Reopening an unfinished solo mission restores its objects and order.

## Playing together

- **My World** opens a personal island. Choose an earned building or decoration, then tap a plot. Independent successes in the associated activity unlock buildings. Tap a placed activity building to visit its game.
- **My Pet** lets children name their companion, change its scarf and choose an explorer outfit. Discoveries unlock a second companion and an explorer cap.
- **Parents** holds separate math, science and reading grades, sound and motion preferences, a multiplication-table selector, session length, activity preferences, review dates and per-skill evidence. Grade 2 is the starting point. A new explorer profile begins with its own progress.
- On an iPhone or iPad, open the link in Safari and use **Share → Add to Home Screen**. Keep the first visit online while the game downloads its artwork. Narration depends on the English voices available on the device. Every instruction is also available on screen.

## Where the game lives

| Path | Contents |
| --- | --- |
| `docs/catalog.js`, `docs/app.js` | Mission directory, walks between scenes, adventure routes, completion and navigation |
| `docs/world.js`, `docs/world.css`, `docs/assets/` | Isometric island, animated explorer, companion, environmental art and game assets |
| `docs/math*.js`, `docs/math-rules.mjs`, `docs/field-note.js` | Seeded orders, interactive objects, arithmetic and written transfer problems |
| `docs/science*.js`, `docs/science-model.mjs`, `docs/field-labs.js` | Grade-aware experiments, habitat rescue, predictions, observations and explanations |
| `docs/reading*.js`, `docs/extra.js` | Storybooks, language activities, rover programming and spatial puzzles |
| `docs/journal.js`, `docs/community*.js` | Save migration, learning records, spaced review, profiles and island building |
| `docs/audio.js`, `docs/pwa.js`, `docs/sw.js` | Speech, synthesized effects, background behavior and offline updates |
| `tests/`, `tools/`, `.github/workflows/` | Model and browser tests, project-path test server, offline manifest generation and CI |

This is a static Progressive Web App served from the existing Pages `docs/` directory. The art is local. Interactive pieces use SVG, HTML, CSS and Pointer Events. Keyboard and tap controls accompany dragging. The existing deployment can serve these files directly. No external game runtime, paid API, signing credential or build service is required to play.

[Install, test, publish and roll back](RELEASE-WEB.md) · [Release notes and current limits](RELEASE-NOTES.md) · [Artwork and font credits](ASSETS.md)
