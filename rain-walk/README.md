# After the Rain

Open **After the Rain · 3D walk** from the village, or load `docs/after-rain.html` from the same web server. Walk the lane freely. Open **Field notes** to investigate puddles, potted plants and shadows. Each solved question opens an optional link to the corresponding Brain Quest science activity. The activity awards stars using the existing rules. Returning from it restores the walk position for the current tab.

| Control | Action |
| --- | --- |
| WASD or arrow keys | Walk |
| Drag the view or use Q and E | Look around |
| Shift while walking | Walk faster |
| Touch stick and a second finger | Walk and look simultaneously |
| M, N, F | Toggle ambience, open notes, toggle fullscreen where supported |
| H | Hide or show the controls |
| Escape | Open controls or close a dialog |
| R | Start the walk again |

Head motion follows the profile or device preference and can be toggled in Walking controls. Ambience is opt-in. The standalone export keeps the three puzzles, with no dependency on village assets or accounts. Its field notes are stored locally when browser storage is available.

## Build and test

Use Node 22. From the repository root, run `npm ci` and `npm run build:offline`. This bundles the walk and rebuilds the offline cache. `npm run serve` opens the game at http://127.0.0.1:4173/Brain-Game/. The walk loads on demand. For a single local HTML file, run `node tools/build-walk.mjs ../After-the-Rain.html`. The file embeds Three.js and its license.

Run `npm test`, `npm run check:offline` and `npx playwright test --project=desktop-chromium tests/browser/rain-walk.spec.mjs` with Chromium installed. Check both ends of the street and the car on a GPU device when evaluating frame rate.

## Renderer

The scene uses WebGL 2 with half-float color buffers. On entry it builds the 3D neighborhood and procedural texture maps. A 3D density field is raymarched into an HDR sky cube once. The same sky is filtered for image-based lighting. A 33 cm voxel grid approximates sky visibility, color bleeding and diffuse bounce from fixed light sources. These are fixed at dusk. Street lights, projected reflections, puddle ripples, head movement, exposure metering, bloom and film effects update as the player walks.

The reflection pass excludes the asphalt. The road uses roughness and water masks to vary its reflected detail and adds elongated highlights for small light sources. A GPU fence limits queued frames. On very slow devices the renderer reduces moving resolution and stops refreshing the idle scene. Hardware acceleration is recommended.

All scene geometry, texture patterns and sound are generated locally. No reference photograph is redistributed.
