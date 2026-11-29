# Brain Quest 3.0 · Adventure Island

The first picnic begins at the Cookie Factory. Children make equal groups, see the repeated addition and multiplication, and use equal sharing at the next stop. The **Explorer’s Notebook** can ask a fresh written problem at the end of the trip. A standard five-stop adventure contains four hands-on stops and one independent check when checks are enabled. Families can change the route length or play standalone scenes in any order.

## What children can play

| Area | This release |
| --- | --- |
| Map | Seven tappable destinations, path-aware walking, talking companion, animated chest, environmental effects and a visible way home |
| Mathematics | Cookie orders, penguin feeding, flower arrays, parcel packing with higher-grade remainders, apple problems, pizza fractions, shopping and change, bridge construction, clock hands, rocket fuel, buried-number clues and independent problems |
| Science | Predictions and experiments with plant growth, habitats and diets, magnets, water, floating, shadows, circuits, planets, fossil reconstruction and the water cycle |
| Language and stories | Word Monster, scene-based treasure hunt, Word Detective, sentence train, branching dragon adventure, original Mia story and nonfiction tide-pool exploration. Books support silent reading, narration and read-along where the browser supplies word boundaries |
| Reasoning | Command-block rover, memory pairs, repeating patterns, differences, rotation puzzles, a stained-glass tiling challenge and lighthouse construction |
| Home island | Sixteen plots, an initial cottage, placeable buildings and decorations, persistent pets, explorer colors and earned accessories |

Children get ten stars for a completed mission. The journal records errors, hints, grade, difficulty and independent responses separately. Replaying a saved completion does not award twice. An assistant-guided success can earn completion stars while the skill still needs practice. A family's old web save is read on its original site and copied into the new format, with its original stored data left in place. Different devices do not synchronize.

## Design decisions

- The cookie and penguin scenes connect quantities children can physically arrange to repeated addition, multiplication and division. The written notebook problems change the context and remove the pictured groups to check transfer. [IES elementary mathematics guidance](https://ies.ed.gov/ncee/wwc/PracticeGuide/26)
- Story endings revisit the character’s motive, the causal chain and supporting details. Children can replay a scene to look for evidence. [IES K–3 reading comprehension guidance](https://ies.ed.gov/ncee/wwc/PracticeGuide/14)
- The journal schedules another opportunity after assistance and spaces later reviews after independent success. These classroom-informed rules are a practice aid for families. [IES learning and retrieval guidance](https://ies.ed.gov/ncee/wwc/PracticeGuide/1)
- Science controls connect a change in one variable to a visible outcome, such as growth in paired trays. Each experiment identifies its simplified model. [PhET simulation design research](https://phet.colorado.edu/en/research)
- The island gives children choices about where to travel, what to build and when to finish. Earned buildings and companions survive breaks. [UNICEF RITEC](https://www.unicef.org/innocenti/projects/responsible-innovation-technology-children)
- A local font, compressed art and versioned offline cache keep a completed installation self-contained. New releases can wait for a break before activating. [Service worker lifecycle](https://web.dev/articles/service-worker-lifecycle)

## Boundaries of this release

The map contains seven destinations. The original dragon book, new dragon adventure and nonfiction book form a small library with a finite number of branches. Subject grades and adaptive parameters vary practice within the implemented activities. A few story, science and puzzle scenes use shared content across adjacent grades. Human-body exploration, a full set of illustrative books for every grade and microphone-based speaking practice remain future content. Browser speech and word highlighting vary by platform and installed voice.

Progress is stored locally per browser or installed app. Clearing site data can erase it. Planned duration controls the number of stops. It does not enforce a timer. Mastery labels reflect recorded practice in this game. They do not constitute a standardized assessment or demonstrate changes in intelligence.

Automated tests exercise seeded problems, browser interaction, migration and offline relaunch. Browser phone/tablet profiles simulate devices. Physical-device installation, the sound of device voices, long-session battery usage and retention of offline data under storage pressure require hands-on testing. See the GitHub verification workflow for the result associated with each individual commit.
