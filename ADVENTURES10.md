# Brain Quest 10 · Living adventures

[Play Sunbeam Village](https://lamvu0888-lab.github.io/Brain-Game/) · [Classic](https://lamvu0888-lab.github.io/Brain-Game/classic.html)

This release is for the web. Open the same address in the same browser to keep the current profile. If an older installation offers an update, finish the current activity and choose the update from Pause. Do not clear website data. For a new browser or device, use the existing parent backup and restore tools.

## Take a first trip

1. Tap **Play** on the left to open the quest phone. Pick **Missions → The missing ducklings → Accept mission**.
2. Steer the boat or use the next destination button. Bring the three ducklings to the pier, ring the bell, then tap **Town**. The goal above the explorer points to the next step.
3. Complete the original Penguin Cove learning round. Return to the village. Build and balance a raft in Penguin Shipyard, then follow the route for your badge.
4. Pick **Courier** for a walk across town. Select the parcel and collect it. Walk or ride to the second beacon, or follow the route. Tap **My kart** for a free ride. The Park button gets you out.
5. Talk to the five walking neighbors for story invitations. The golden signs around town also open the new games.

## What's included

- 12 linked missions, 12 careers, six deliveries and a rotating daily field trip. You can pause, change activities, then resume a route. Trips have no streak penalty or deadline.
- Action park has bowling, basketball, mini golf, skating, hurdles, gliding, lava, balloons, snow slalom and a reef rescue.
- Garage has ten trips with karts, a bus, a taxi, a delivery van, a train, a plane, a rescue helicopter, a boat, a tractor and an excavator.
- Maker studio has marble runs, coasters, dominos, race tracks, treasure trails, a shipyard, a tree fort, a puppy room, an aquarium and a programmable rover.
- Outdoor club has a wildlife photo hunt, rafting, riding, a climbing wall and camping. Pet club has agility, grooming, sniffing, dance school and a bridge rescue. Inventors has paper airplanes, water slides, bumper robots, drums and a puppet theater.
- Badges show completed missions and games. The camera saves a local image of the world. The original 41 learning activities and stories still use the same curriculum, narration, grades, answers and journal.

The first win in a new game awards three stars. Each distinct badge awards five and each different completed delivery awards two. Replays are free. Job and game rewards never write an academic mastery record. A learning step requires a newly completed journal round. A hint or retry retains its original assessment status.

## Private rooms

Each player opens **Play → Friends → Grown-ups · Set up play**. A grown-up answers the family prompt. The host chooses **Allow & create room** and shares the eight-character code privately. Others enter it and choose **Allow & join with code**. Use separate devices or browser profiles. Keep the host tab open. Lock the room once everyone has joined. Reopen the team panel by tapping the top goal in town.

- Star hunt shares nine finds. Flag relay reveals one destination at a time. Firefly search reveals nearby lights.
- Buddy hunt requires two players at the same star. Team tag switches the tagged player on contact, with three seconds to get away. Copy my dance alternates players matching signals in the team panel.
- A room holds up to eight explorers. All social games take place in Sunbeam Village. Interiors, lessons, other activities and personal builds are individual. Players can leave at any time. The host leaving or a server restart ends the room.
- The prompt is a family reminder, not verified parental identity. Anyone who obtains the code can enter until the room is full or locked. Share only with trusted people. No open matchmaking, names from profiles, direct messages, voice chat, trading or free text. Close the room if an unexpected guest appears.
- Online play sends temporary slots, poses, fixed gestures and game actions. The service and host infrastructure receive network connection information. No profile or school records are sent to the room service. Room state is in memory and online achievements give no stars.
- Only **Friends** initiates a network room. The Render free service can take time to wake up, and shared usage limits or connection loss may interrupt play. The offline solo game remains available after a successful cache install. There is no subscription or paid game API.

## Build and check

Use Node 22 or newer and run these commands from the repository root.

```sh
npm ci
npm run build:offline
npm test
npm run check:offline
npm --prefix server ci
npm --prefix server test
npm run serve
```

Open http://127.0.0.1:4173/Brain-Game/ in a WebGL 2 browser. In a second terminal, run `LOCAL=1 PORT=8855 node server/index.mjs` for local multiplayer. Production uses the secure WebSocket at brain-quest-together.onrender.com. The server accepts the production Pages origin and, in local mode only, local development origins. It has no database.

For browser tests install the engines with `npx playwright install --with-deps chromium webkit` and run `npm run test:browser`. The tablet Chromium test in phone10.spec.mjs exercises the actual 3D game and returning profile. Playwright emulates viewports and touch input. It cannot establish physical iPad performance or battery use. All activities reuse the world renderer and dispose the active stage on exit. The offline build includes the compiled bundle and CSS.

## Deployment and rollback

GitHub Pages publishes the static docs directory from main. The separate Render service uses the server directory on feature/living-adventures with automatic deployment off, a free Node instance, npm ci --omit=dev, node index.mjs and /healthz. Push compatible server changes to that branch before triggering a new server build. Test room protocol changes before advertising the client.

To roll back the client, restore the docs directory from the previous release f32cf1c64c1b10f6cf23095053b4f98a07d5ae2d in a new commit and publish it on main. Restore the matching source and build metadata before rebuilding. Reload after the offline update is offered. The old application can ignore the adventure10 extension in sunbeam7. Keep website data intact. The independent room service can be suspended without changing the static game.

## Scope

Additional games are short 3D activities. The story missions connect games, jobs and original lessons with dialogue and travel. They do not add twelve full illustrated books. Some short rounds restart on exit. The quest checkpoints, earned stars, badges and saved maker layouts persist. There is no shared cloud save, public server browser, native iOS release or verified physical-device benchmark in this update.
