# Brain Quest 4.0 · My Adventure World

## Mobile navigation update · 4.0.1

On phones, the navigation and the adventure have separate screen space so that the lowest mission controls stay reachable. The offline updater carries this change to installed copies.

## Playing in the village

New explorers choose one of three characters, six starter companions and three homes. Existing browser profiles migrate from Brain Quest 3.0 or the original web prototype. Twelve companion species have original rendered artwork and separate happy and sleeping poses. Players can touch, groom, feed, bathe and dress their pet, play at the park and walk together. Friendship grows through positive interactions and learning. Care and starter play remain free.

The harbor has seven enterable destinations, walkable paths, a following pet, zoom, panning, night lighting, an accessible places menu and a furnished home. Your personal meadow supports placing, moving and upgrading activity buildings, as well as decorating. Later land purchases open forest, beach, snow and space districts. Children can meet the gardener and add four catch-and-release fish to a field guide at the pier. Park games, the pet shop, bakery, library and greenhouse give children a reason to visit.

Use learning stars to buy reusable accessories, toys and furniture, expand land, or save toward an item. A regular mission awards 10 stars and a story awards 15. Reaching the recorded mastery threshold for the first time in a skill can award 25 more. Lifetime achievements survive purchases. A completed daily adventure can award a 100-star bonus and a keepsake. A weekly project offers 250 stars and its construction prize. A repeated claim for the same project period cannot earn the bonus again.

## Learning

There are 40 mission entries. The original activities are available from All missions and Adventure Island. **Village Orders** introduces a new two-step problem in the shop. Making equal groups, making a delivery and writing the final quantity all use the same generated order. The kitchen and harbor also have new rendered items for existing touch activities.

Every local day has a themed journal. Duration defaults to 30 minutes, with math, science, English and logic weighted 40/25/25/10. Families can choose 10, 15, 20, 30 or 45 minutes, change subject priorities and select review, bonus, vacation and rest settings. The journal mixes activities from the theme and tracks completed stops. Weekly projects offer makeup work during the week. An expired daily bonus leaves ordinary earnings intact.

Four new illustrated books join the existing library. *The Secret of the Forgotten Garden*, *A Shell by the Jetty*, *A Bridge for Mars* and *The Fourth Picnic Basket* each have four original chapter images, vocabulary, discoverable details, reading modes and a comprehension section after the story. The learning journal distinguishes assisted performance and reading/listening mode. The child can revisit the chapter that supports an answer.

Parents can export one explorer, import a backup into a separate profile, rename or switch explorers, reset selected progress or layout, restart onboarding, or delete a profile after confirmation. Imports and resets are scoped to the selected explorer. The browser checks for older saves from other tabs before writing a newer one.

## Design decisions

The pet responds immediately to children's actions, and the village gives them a choice of play, reading, making and resting. A missed day carries no threat to the companion. Research on virtual dogs and children's interpretation of agency informed the pet interactions. UNICEF's RITEC work informed the emphasis on choice, creativity and predictable rewards. Brain Quest has not been studied for learning gains or effects on wellbeing. [Virtual dog study](https://doi.org/10.1016/j.cogdev.2014.12.004) · [UNICEF RITEC](https://www.unicef.org/innocenti/projects/responsible-innovation-technology-children)

Physical groups, equations and a written transfer problem let a child apply the same idea in different forms. Books give children time to follow the story before revisiting evidence for comprehension. The science activities let children change conditions and compare results. [IES elementary mathematics](https://ies.ed.gov/ncee/wwc/PracticeGuide/26) · [IES reading comprehension](https://ies.ed.gov/ncee/wwc/PracticeGuide/14) · [PhET simulation research](https://phet.colorado.edu/en/research)

Compressed local WebP art, scene-specific loading and a versioned offline package keep the game self-contained. The service worker downloads the offline resources in batches and activates a complete release. [web.dev image loading](https://web.dev/articles/optimize-lcp/) · [Service worker lifecycle](https://web.dev/articles/service-worker-lifecycle)

## Known limits

- Characters are rendered sprites with authored poses and motion effects. Scenes use layered illustrations and interactive objects. The release has four new cinematic books. The proposed 40–50-book collection is a future expansion.
- Explorer and pet choices appear in village and care scenes. Cinematic books feature their own recurring cast. One furnished interior and a shared set of activities serve several building types.
- Subject allocations are estimates, rounded to available stops. Reading pace, exploration and breaks affect actual session length. Learning reports describe practice in this game.
- Short-answer checks accept curated answers and alternatives. Story page review and hints are available. Pronunciation is not scored. Voices and word boundary events depend on the device.
- The first successful online installation is needed for offline play. Local storage can be evicted. Exporting a backup is the supported way to transfer a profile. Two browser tabs do not provide a shared live multiplayer session.
- Automated phone and tablet tests use browser emulation. Physical iPhone/iPad installation, the audible quality of installed voices, battery usage and long-term storage retention require physical-device testing.

## The Missing Fossil and island music

- Visit the Story Library to explore three museum puzzles in any order. Each puzzle has an optional illustrated, narrated lesson and a consequence-free retry with a specific clue. Museum progress is stored separately from the weekly project and from ordinary mission grades.
- The island plays a rotating collection of distinct melodies instead of a single background loop. The existing volume, mute, and narration controls still apply.
