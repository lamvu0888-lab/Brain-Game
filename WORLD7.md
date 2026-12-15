# Brain Quest 9.0 · Sunbeam Village

**Web release · December 14, 2026**

[Play Sunbeam Village](https://lamvu0888-lab.github.io/Brain-Game/) · [Classic game](https://lamvu0888-lab.github.io/Brain-Game/classic.html) · [Parent area](https://lamvu0888-lab.github.io/Brain-Game/classic.html#parents)

The town square is the new web start page. The previous 2D village, activities, learning reports, daily plans, pets and backup tools remain available. There are no purchases, ads, subscriptions, external speech services or new accounts. This release does not rebuild an installed native app.

## Learning in 3D · 9.0

Go to **Learn → 3D learning map**. Tap an island to find a lesson, choose **Try a job** for one of 12 themed sets, or pick **Village festival** for a seven-stop adventure. If a trip is already saved, **Resume adventure** keeps it in place. The subject list still leads directly to each activity.

- At Happy Farm, pick fruit from the tree, give Owl a share when asked and deliver the basket. At the harbor, fill crates or share fish. In the lab, predict what will happen, work with the equipment and explain the result.
- At Story Castle, choose **Read to Me**, **Read Along** or **Read by Myself**. Tap objects in the scene or use **Explore**. Tap highlighted words for help. The five books have 20 chapters and 27 original comprehension questions.
- Drag open space to look around, pinch to zoom, or use the compass to recenter. **Walk** lets you move around the front of the scene with a stick or WASD. **Table** restores the full view. The light bulb gives a hint and the speaker reads the task.
- **More controls → Illustrated view** switches the current task to its original layout. **Play in 3D** switches back. **Village** returns to town. Classic remains available on the same site.
- The 36 activities and five books share the existing profile, journal, question seeds, hints, rewards and bookmarks. Use the same device, browser and site. To move devices, use the parent backup and restore tools. Clearing website data can erase local progress.

### What changed for developers

The village renderer also draws the learning scenes. The existing controllers in the embedded game own the answers, progression and saved data. The new subject modules project those controllers into Three.js. The map reads existing completion records. Job groups link activities, and the festival uses the existing saved trip format. Lessons use bounded sets with 17 shared locations. Reading text and accessible buttons are still HTML. Some tasks use taps and spoken prompts, while others support dragging and manipulating objects directly.

Local checks included all 41 rendered entry scenes, touch walkthroughs in WebKit, Chromium WebGL story interactions, original grading and generator tests, and the offline manifest. Browser tests used emulation and software rendering. Physical iPhone and iPad performance was not measured. For rollback to 8.0, revert the 9.0 release on main and republish the built site from [299987b](https://github.com/lamvu0888-lab/Brain-Game/commit/299987b927bf598debbe51a48cc19d991dc515e9). Keep the browser data.

## Earlier release · Living Village 8.0

### First things to try

- Tap **Explore → Meet friends**. Walk up to Hana or Leo to see a pass, then play hide-and-seek or soccer. Mia plays tag, Bella plays piano, and Oliver needs a bridge. Each child has their own record of games played together.
- Open **Explore → Play together** for the trampoline and the kitchen. Take berries and a banana from the fridge and cupboard. Slice, mix and share six pieces between two cups. Tap **Rest** to switch the light. Turn on sound before playing Bella’s duet, or watch the illuminated keys.
- Tap the pet portrait and **Choose 3D pet**. A puppy, kitten, fox and panda can follow, sit and play fetch. The original album and shop are under **Pet room & accessories**. All twelve species are available through the original collection, including its existing unlock conditions.
- Tap **Bike** and use the path or joystick. **Get off** returns to walking. Choose rain, snow, fireflies or falling leaves from **Explore → Sky & weather**. Reduced motion hides these effects.
- Tap **Explore → World map → Crystal Lake**. Measure the gap, choose boards and place exactly six metres of decking to reach Whispering Forest. You can tap a pile or pick the length on screen. The bridge and partial projects survive a reload.
- In Happy Farm press apples into juice. Build a sandcastle at Sunny Beach, assemble a rocket in Discovery City, finish a snowman on Adventure Mountain and wake a rainbow on Dream Island. Tap the place name to travel again.

### The original game inside the world

**Learn** opens the complete catalog. Tap a subject or **Stories** to filter. In buildings and on trips, **More here** shows related activities. **Explore → Learning Hall** opens an outdoor reading garden with five subject tables, five illustrated storybooks, a museum stop and weekly projects. The village signpost also takes you there.

All 41 original activity IDs use their existing games, story readers, assessment logic, hints and generators. The books include their original modes and questions. **Back to 3D** closes the illustrated player and resumes the same 3D scene. **Explore → Continue my activity** resumes an unfinished round. Use **Explore → Parent dashboard** for reports, subject settings, profiles and backups.

The original activity player runs in a same-origin dialog. The 3D scene pauses and silences its mixer until the player closes. It shares the existing version 4 browser journal. Switching to a different child reloads their world. Keep the same browser and website for continuity. New friend memories, trip progress and earned awards live under each profile’s `sunbeam7.passport`. First completions earn two stars for games or five for construction and destination projects. Replays remain free. Games and recreation leave independent skill assessments untouched.

### Implementation and verification

- `world/friends.js`, `games.js`, `houseplay.js`, `piano.js` and `companions.js` animate the cast and their activities. The portrait strip in `assets/neighbors.png` is rendered from the game’s original models.
- `world/wilds.js`, `districts.js` and `hall.js` construct the additional places on demand. `guide.js` and `docs/archive.js` connect world interactions to the original catalog. `tools/voice11.py` uses the same local speech production setup as version 7.3 for 45 additional performances. Dynamic lines may use the browser’s local voices.
- 124 Node tests passed. Browser checks used Chromium and WPE WebKit with virtual touch and phone layouts. Checks included all 41 catalog links, 18 extra routes, story bookmarks, a numeric assessment, profile separation, companion selection, a duet, cooking, the bridge and five destination projects. Chromium also exercised the four field games, rides, fishing, tower building and the offline festival. Both engines decoded 357 recorded speech segments.
- The site has 368 cache entries, about 30 MiB of files and a bundled 3D module of about 874 KiB before HTTP compression. A software WebGL capture on High at a 1024 × 576 CSS viewport reported 218 draw calls and 253,394 triangles in the opening view, 65 and 119,562 on the soccer field, 104 and 97,133 in the Learning Hall. These are scene counts. Physical device speed, heat and battery use are unmeasured.
- Run the additional browser checks after installing Playwright’s Chromium and WebKit engines.

```sh
npx playwright test tests/browser/{field11,trips11,home11,originals11,living-catalog11}.spec.mjs --project=phone-chromium --project=phone-webkit --workers=1
node tools/voice10-browser.mjs
```


## Voices and playtime · 7.3

Tap the **speaker** to turn on sound. Tap an instruction to hear it again. In Harbor library, open **Find the paper sun** for the narrated story. The Classic reader honors an explicitly selected device voice. Choose its automatic voice option for the bundled cast. Read-along highlights use approximate word timing on these clips.

- **Map → Play park → Play at park** takes you to the slide, the swings and a bench. You can also tap the equipment directly. The explorer climbs and slides down. Tap **Push** to swing higher with your puppy, then **Hop off**.
- **Map → Boats & fishing** boards the boat. Tap a point on the water or steer with the stick. Drag to look around. Use **Fish** to stop, tap a ripple or choose **Cast line**, then **Reel in** and **Release fish**. There is no time limit. Open **Journal** and tap a fish name to hear its size and a fact. **Sail** resumes steering and **Dock** brings both friends back to shore.
- The up arrow, J or Space makes the explorer jump. Jumping keeps the normal walking boundaries.
- **Build → Blocks → Door** starts a tower. Tap a square, then tap it again to add a window floor. Choose **Blocks → Turret** and tap the tower to finish. Stack up to three floors plus a top. Move or remove the top piece, rotate, undo, or use **Done**. A saved tower is a miniature decoration.
- All activities are free. Fishing and play do not affect skill scores. Fish counts and towers live in the existing profile. The update does not alter native iOS packages.

## After the rain · 7.2

The 3D town now starts at twilight unless a profile has a saved lighting preference. Use **Pause → Sunny morning** to switch back, or **Pause → After the rain** to restore dusk. The camera button switches between walking behind the explorer and looking through their eyes. **Pause → Hide controls** keeps tap-to-walk and drag-to-look available, with a small **Show controls** button. The 2D game and the native package have not changed.

The sky, foliage, shopfronts, six rooms, pier, explorer, puppy and villagers have new materials and details. The twilight panorama is a baked view of volumetric clouds from our earlier After the Rain scene. Rebuild the optional sky asset with `node tools/bake-horizon.mjs` after installing Chromium via Playwright. The released WebP is already bundled for offline use. Indoor windows use illustrated views matching morning or evening.

`world/rain.js` bakes paths, moisture and pools of lamplight when the village loads. The higher quality levels use a second camera to reflect the scene on damp surfaces. A shared plane approximates the height of both pavement and water. The reflections update less often while standing still. Low uses simulated highlights and no second camera. Buildings cast cached shadows and the moving characters use soft contact shadows. This is a stylized real-time renderer. It does not trace paths or simulate rainfall. The existing 7.1 world layout and journal stay in place. To roll back the lighting update, revert its Git commit and publish the 7.1 tree at 4263155.

## Harbor update · 7.1

Use the map button outside to see a live overhead view. Tap a place name to travel there. From indoors the same button gives a list. Hill cottages is your home, Harbor library holds the story, Glasshouse lab has the bean experiment and Sunrise bakery serves the festival. Play park is southeast of the fountain. Your saved grid moves with My land to the southwest.

Pawprint market adds a coin tray and a change problem. Penguin pier adds a fishing dock, animated penguins and an equal sharing challenge. Drag or tap the item followed by its destination. Each lesson pays five stars on first completion per profile. These optional trips leave festival goals unchanged. The classic game still works independently. To roll back just the harbor update, redeploy the 7.0 web files from d817e1b.

## Your first festival

1. Tap the portrait to set a nickname, outfit and puppy name. Use the speaker to turn on audio. Tap a path to walk or use the stick. Drag the view, pinch to zoom, and tap the camera to look through the explorer’s eyes.
2. Tap the festival ribbon and choose **Walk me there**. You can also tap a shop facade, walk to its door or use the map to travel directly. In the bakery, drag the chocolate chips to the bowl, then take cookies from the tray and share them fairly. Tapping the source and destination also works. Solve both the multiplication and division questions.
3. In the greenhouse, put a bean in each pot, make a prediction and water the blue pot. Step through the simulated days, compare the pots and explain the difference. All predictions are welcome. Only the water differs in this simplified model. Real germination times vary.
4. Visit the library to open **The Lost Sun**. Find the scrap and rescue the pinwheel in the pop-up book. Tap the text to hear it again. Five questions cover main idea, cause, vocabulary, sequence and inference.
5. Tap the hammer and a garden tile. Use **Pieces** to choose a decoration or **Blocks** to build upward. Tap a placed piece to select it, then tap a free tile or drag to move. Rotate, undo or remove as needed. Visit home for a separate miniature room design.

You earn 10 stars the first time you finish each lesson and 5 for your first garden placement. All four stops unlock a gold puppy tag. Stops work in any order. Replaying, undoing and taking breaks do not take stars away or pay duplicates.

Tap the puppy portrait for food, water, brushing, sitting, petting and fetch. Drag over the puppy to brush. Tap a park ride to use it, or tap the fountain for a splash. From inside a building, **Pause → Go outside** leaves the room. The map is available in exploration mode. Use **Pause → Leave activity** to step away from a lesson.

Keyboard controls include WASD or arrow keys to walk, left Shift to run, Q and R to turn, E for the nearby activity, V to change camera, M for the map, Escape to pause, and Space to jump when the game has focus. The mouse wheel changes camera distance.

## Family settings and saves

**Pause → Settings & progress** includes per-subject grades, motion, graphics and a practice summary. The classic parent area has the full reports, profiles, schedule, audio preferences, backups and reset options. The new story and bean lesson have fixed Grade 2 content. The bakery uses the current math grade and Brain Quest’s adaptive level, with small orders capped at four plates and four cookies per plate. Grade changes take effect on the next order.

The existing version 4 journal and its v1/v3 migration remain in use. A profile’s `sunbeam7` data holds the festival stops, unfinished activities, last 120 answer events, puppy interactions, graphics and designs. Classic activities retain their own records and round. Stars, nickname, outfit, subject grades and reduced motion are shared. A non-puppy companion stays in the classic village. Its owner gets a visiting puppy here. The game records help and retries separately. Festival practice does not grant independent mastery in classic reports.

The journal lives in browser storage for the current site and profile. A different browser, device or installed app may have separate storage. Use a backup from the parent area before clearing any browser data. A backup imports as a separate profile. If another tab saves a newer version, reload before continuing. A reload starts you in the square. Visit the same activity to resume it.

## Install, develop and publish

Open the site with WebGL 2 enabled. Keep the first visit online until the service worker finishes caching the game. An older open tab can keep running the previous version. Use its Update button or close all tabs for the game and reopen while online. If 3D cannot start, **Play the classic game** is also on the loading screen.

The ZIP contains both the complete source and the built site under `docs/`. To run the built site, use Node 22 or later from the extracted project directory.

```sh
node tools/serve.mjs
```

Visit [the local game](http://127.0.0.1:4173/Brain-Game/). Opening the HTML directly from disk bypasses normal web module and service-worker support.

To rebuild and verify the release, run the following commands from the project root.

```sh
npm ci
npm run build:offline
npm run check:offline
npm test
npx playwright install --with-deps chromium webkit
npx playwright test tests/browser/world7.spec.mjs --project=desktop-chromium --workers=1
```

The optional complete classroom walkthrough uses Python Playwright. Its screenshots and synthetic test save are written to a temporary directory. Use `OUT` to choose another directory, `WAIT` for slower graphics, and `BQ_CHROMIUM_PATH` to override Chromium.

```sh
python -m pip install playwright
python -m playwright install chromium
python tools/verify-lessons7.py
MOBILE=1 python tools/verify-lessons7.py
```

GitHub Pages serves `main/docs` at the original origin. Commit the generated `docs/quest7.js` and `docs/sw.js` with the source changes. The worker caches the 375 resources under a content revision and keeps the current installation active until an update is accepted or its tabs close. Never publish test output or local profiles.

For immediate fallback, open `classic.html`. For a full deployment rollback, revert the Sunbeam release commit with `git revert` and publish the resulting commit on main. The pre-release tree is available at [df40450](https://github.com/lamvu0888-lab/Brain-Game/commit/df40450320a06051209111b736e3c60cd569087f). There is no need to force-push or clear saved data.

## Implementation and asset credits

- `world/main.js` connects the shared journal to the renderer, follow and discovery cameras, festival, doors, puppy and scene lifecycle. `controls.js` and `nav.mjs` implement pointer gestures, ray picking, obstacle checks and grid-based A* with line-of-sight smoothing.
- `actors.js` builds the original explorer, shopkeepers and puppy with animated articulated joints. `houses.js`, `rooms.js` and `land.js` construct the architecture, props, fountain and vegetation. Textures, signs and contact shading are drawn in code. The new models are procedural and require no downloaded GLBs.
- `render.js` uses Three.js r180 under the MIT license included in the bundle. The renderer uses a generated half-float HDR sky probe, prefiltered image lighting, hemisphere fill, sunlight, cached shadow maps, soft contact shadows, atmospheric fog, a moving sky and ACES tone mapping. This is an approximation of bounced light. The street mirror and harbor use a shared lower-resolution second view. Low quality uses an approximation.
- `build.js` uses instanced models and grid occupancy checks. `rules.mjs`, `lessons.js` and `gameplay.mjs` separate calculations and story content from object interaction, answer records and rewards. Normal builds require only the pinned development packages. Runtime assets are local.
- `park.js`, `boating.js` and `fishing.js` handle the rides, steering, fish and camera framing. `foley.js` synthesizes nine short sound effects, including the reel, splash, landing and swing.
- `sound.js` mixes distance-based water, wind, original music and effects, lowering other channels during narration. `docs/expressive.js` shares cached decoded MP3 banks per audio context across readers. The free static site bundles 312 fixed clips and phrase segments voiced with six synthetic voices. The 16 banks total 7,774,472 bytes. The game downloads no speech model. Dynamic lines may use the device voice and may be text-only without one. Classic retains its existing parent setting for browser speech and its older recordings as fallback.
- The speech production scripts use [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) and the local CPU version of Kokoro ONNX at development time. See `tools/voice10.py` for model checksums and instructions. FFmpeg encodes and checks the banks. Existing music, old recordings and other credits are in [ASSETS.md](ASSETS.md). Run `node tools/voice10-check.mjs` to check the actual lesson scripts, then `node tools/voice10-browser.mjs` with Chromium and WebKit installed to decode every cue.

## Verification and performance report

For 7.3, all 101 Node tests passed. Chromium and WPE WebKit decoded all 312 voice windows and verified non-silent samples. A 390 × 844 touch simulation completed all five lessons and saved 40 stars. Desktop Chromium tested jumping, riding, sailing, catch and release, the fish journal, placing and undoing tower pieces, and construction stars. WPE WebKit touch checks at 390 × 790 covered sailing, the fishing camera, jumping, both rides and a tower. Reviewers inspected rendered screenshots to correct a tree blocking the slide and an off-center catch. These were software-rendered browser tests. Physical iOS performance and speaker quality are unverified. The 3D bundle is 746,234 bytes.

For 7.2, 88 Node tests passed and the offline manifest matched. Desktop Chromium tested the two lighting choices, hiding and showing controls, movement, the puppy, a bakery order, offline reload with the sky cached, the Classic fallback and saved profile values. Emulated Chromium touch at 390 × 844 completed all five lessons and persisted 40 stars. A WebKit 26 walkthrough at 932 × 446 with simulated touch covered movement and both cameras, daylight, dusk, the map, all six buildings, the park and the library story. Portrait WebKit testing on an intermediate 7.2 build also switched through the three graphics levels.

The 7.2 minified engine and game bundle was 712,571 bytes. The sky asset adds 217,254 bytes. On software rendering the automatic scaler reached 55% resolution and frames could take seconds during simultaneous browser captures. This setup does not measure physical mobile performance. Use Low on slower devices. A 30–60 FPS rate on an iPhone or iPad has not been verified.

For 7.1, 88 Node tests passed. A Chromium run with emulated touch at 390 × 844 completed all five tabletop lessons, confirmed routes to six doors and saved 40 stars on a fresh profile. The preview uses a stylized island with simplified terrain and foliage. No physical device measurements were made.

The 7.0 baseline checks included 85 passing Node tests across both versions, a Chromium walkthrough of all three lessons using the mouse and again using emulated touch, and an offline Chromium reload during a cookie order followed by returning to the classic village. Both full lesson runs saved exactly 30 stars. A separate builder run verified the 5-star payment, rotation, dragging, undo and both layouts after reload. Ten selected classic desktop browser checks passed, including offline migration, catalog navigation, backup, restore and service-worker updates.

Playwright WebKit in an 844 × 390 emulated touch viewport exercised walking, puppy following, changing viewpoint, giving water, entering the library and opening the book. Audio instrumentation observed music, effects and the story clip. The WebGL error query returned zero. An initial Chromium session timed out under concurrent rendering. The end-to-end check passed with explicit software WebGL support. No physical Apple device, speaker, temperature, battery or hardware frame-rate test was performed.

The 7.0 3D bundle was about 655 KiB. The full static directory including classic content is about 20.5 MiB. One Chromium software capture at 960 × 640 on High submitted 184 draw calls and about 185,400 triangles in the opening view, 73 calls and about 106,300 triangles in the bakery. Tracked geometry counts went from 225 outside to 261 inside and back to 228 after exiting. These are renderer resource counters, not process memory measurements. During concurrent capture the software renderer took roughly four seconds per submitted outdoor frame. It was too slow for smooth play in that environment. The adaptive scaler was subsequently changed to respond after four severely delayed frames. Hardware performance at 30–60 FPS is unverified.

Graphics settings cap pixel budgets at approximately 0.6, 1.15 and 1.94 megapixels before adaptive scaling. Low disables shadow maps and antialiasing and reduces vegetation, texture and particle costs. Balanced and High use 1024 and 2048 shadow maps. Rooms are created on demand and disposed on exit. Hidden tabs skip scene work. For diagnostics, append `#qa` to the URL and use `window.bqQA()` to inspect submitted frames, render calls, triangles, asset counters and projected targets.

## Scope

Destinations load individually through the map. The lake and forest share a continuous crossing. The other districts are small play areas with projects and activity stops. The town has six main interiors, a bounded sailing area and two miniature building grids. Garden buildings remain decorations. The 41 original games and books open as interactive 3D scenes. Illustrated layouts remain available. Audio includes synthesized character performances and local browser speech, with text available for silent play. This is a web update. It leaves the native app package unchanged.
