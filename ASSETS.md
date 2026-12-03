# Art, type and sound

The illustrations for this release were generated for Brain Quest using image generation and optimized into local WebP images. The family's reference pictures guided the atmosphere, palette and scale. The supplied reference files and third-party game screenshots are excluded from the distribution.

| Local asset | Use |
| --- | --- |
| `docs/assets/island.webp` | Painted isometric island with seven landmarks and connecting paths |
| `cookie-workshop.webp`, `penguin-cove.webp`, `picnic-orchard.webp` | Kitchen, feeding cove and apple farm scenery |
| `greenhouse-lab.webp` | Plant experiment backdrop |
| `dragon-glade.webp`, `lantern-bridge.webp`, `tide-pool.webp` | Fictional and nonfiction story settings |
| `postcard-*.webp` | Illustrated mission cards and completion cards |
| `icon.svg`, `icon-*.png` | Original game compass and Home Screen icon |

The game includes original programmatic vector drawings of its explorer, fox and dinosaur companions, customers, fish, pizza slices, trees, science equipment, village buildings and puzzles. The drawing definitions ship in the JavaScript source. These project-created visual and sound assets are included for use, modification and redistribution with Brain Quest. No marketplace asset license or remote image service is required.

The bundled Bricolage Grotesque font is by the Bricolage Grotesque Project Authors and is distributed under the SIL Open Font License 1.1. The included copy is a character subset. [Font license](docs/assets/FONT-LICENSE.txt) · [Font project](https://github.com/ateliertriay/bricolage)

The 5.0 release bundles its island waltz, stylized animal calls and interaction cues as original MP3 compositions. The fixed English dialogue and math phrase bank were rendered from the game's own text with CMU Flite at build time. The downloadable game contains rendered recordings. Flite itself is a build tool, and its upstream attribution is included in [Flite acknowledgements](releases/5.0/Flite-copyright.txt). The generator is `tools/build-audio5.py`. Installed device voices are also supported.

The eight images under `docs/assets/island5` were generated for Brain Quest. The birthday book, seaside studio, mini golf, pizzeria, market, greenhouse, Word Monster and coastal welcome scene use this original artwork. Screenshots in `releases/5.0` show the game in a browser with fictional demo progress. The development request’s reference screenshots and image-search results are not distributed with the game.

## Pizza Restaurant audio and artwork

The web polish bundles three selected clips from Kenney, converted to local mono MP3 with short-cue volume trims. The original archives include a Creative Commons Zero (CC0 1.0) notice. Only the selected sounds are distributed.

| Local asset | Source |
| --- | --- |
| pizza-pickup.mp3 | [Interface Sounds](https://opengameart.org/content/interface-sounds), Audio/pluck_001.ogg |
| pizza-place.mp3 | [Interface Sounds](https://opengameart.org/content/interface-sounds), Audio/drop_002.ogg |
| pizza-reward.mp3 | [Music Jingles](https://kenney.nl/assets/music-jingles), Audio/Pizzicato jingles/jingles_PIZZI03.ogg |

The bakery music-box loop is `musicbox2_cute_tune.ogg` from [4 Music Box Tracks](https://opengameart.org/content/4-music-box-tracks) by Aureolus_Omicron (CC0 1.0), converted to a local mono MP3. The tomato control uses an original Brain Quest vector drawing.

The eight standalone Pizza order recordings are exact cuts from the bundled Flite-rendered math phrase bank. No external audio requests are involved in play.

## Brain Quest 4.0 additions

All illustrations below were generated for this project from original art direction. The uploaded reference images informed proportions, materials, lighting and atmosphere. They are not distributed in the repository. Locally bundled WebP images are available to use, modify and redistribute with Brain Quest.

| Asset directory | Original artwork and game use |
| --- | --- |
| `docs/assets/arrival4/` | Welcome harbor, three explorer portraits and walking cutouts, three starter house illustrations |
| `docs/assets/pets4/` | Twelve companion species, authored happy and sleeping poses, pet cabin, shop, park, toys, clothing and furniture |
| `docs/assets/village4/` | Isometric harbor and district scenes, interiors, walkable landmarks, building and furnishing cutouts, shopkeepers, boat and wildlife |
| `docs/assets/daily4/` | Themed festival, harbor, garden, observatory and weekly project illustrations |
| `docs/assets/cinema4/` | Four cinematic chapter frames for each of four original books. Authored text, questions, hotspots, vocabulary and reading support are in `cinema4-data.js` and `cinema4.js` |
| `docs/assets/supplies4/`, `supply-counter4.webp`, `supply-toy4.webp` | New shop backdrop, plush ball, bun, crate, basket, ribbon, cookie, fish, pizza and apple props |

The pet reacts through original rendered poses, motion, gesture input and local sound synthesis. Storybook scenes combine rendered illustrations with camera movement and animated environmental details. The earlier originals and their license information above remain applicable. The game uses no remote asset CDN.

## The Missing Fossil

Museum narration is synthesized offline with the Flite SLT English voice using FFmpeg. The authored scripts and encoder settings are in `tools/build-fossil-narration.py`; the delivered game uses the five corresponding MP3s and visible captions, not a hosted speech service.

The four background pieces (Sunny Harbor, Bakery Bounce, Lantern Library, and Meadow Parade) are original instrumental compositions rendered for this build using synthesis, without external recordings or samples. The arrangement and synthesis source is `tools/build-island-playlist.py`.
