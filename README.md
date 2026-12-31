# Brain Quest 10 · Sunbeam Village

[Play in 3D](https://lamvu0888-lab.github.io/Brain-Game/) · [Play Classic](https://lamvu0888-lab.github.io/Brain-Game/classic.html) · [Parent dashboard](https://lamvu0888-lab.github.io/Brain-Game/classic.html#parents)

Tap **Play** to open the quest phone. Choose from 45 new 3D games, 12 connected missions, 12 careers, parcel delivery, a town kart and private co-op. [Release notes, controls, private rooms, tests and rollback](ADVENTURES10.md)

Tap **Explore** to meet five friends, play together or visit the Learning Hall. Choose **Learn → 3D learning map** for all 41 original activities and stories in 3D, 12 job paths and the village festival. You can also open a lesson from the subject list. Pick **Crystal Lake** on the world map and help Oliver build a bridge to Whispering Forest.

[Web release notes, controls, installation, tests, performance and rollback](WORLD7.md)

The 3D web game and Classic share the same browser journal. Existing profiles, stars, learning records and unlocked items remain available. No native installation is required.

---

## Classic game · My Adventure World

[Play the classic village](https://lamvu0888-lab.github.io/Brain-Game/classic.html)

A first-time explorer gives a nickname, chooses a character, adopts and names a pet, then takes a little walk to a starter home. Returning 3.0 explorers go straight to town with their existing stars and learning records. To experience adoption with a fresh explorer, open **Parents → Explorers → New explorer → Add**. To change your existing explorer’s character or starter house, choose **Parents → Manage profile and backups → Revisit explorer setup**.

## Sound on iPhone and iPad

On first launch, enter a nickname and tap **Enable Sound & Play**. Returning players can use the same button above the town map, or keep their earlier preferences. In **Parents → Sound and motion**, test the voice, island music and reward effect separately. If you hear silence, use **Restart Audio Engine** and compare the reported state and last playback error. The device’s media volume, Silent Mode and selected Bluetooth or AirPlay output also affect what reaches the listener. An installed update can be applied from the village without clearing website data.

New in this version are a birthday invitation story, grocery and topping drags, furniture placement, a drawing studio with saved pictures, and mini golf in Play Park. [Release notes, screenshots and rollback](releases/5.0/README.md).

### Web polish

Pizza Restaurant has offline spoken orders, tomato pickup and placement sounds, a completion jingle and distinct bakery music. The mission board now shows matching bakery, market and Word Monster illustrations. Visit Fossil Museum and Cloud Observatory for optional evidence mysteries with reusable clues and no penalty for experimenting.

## What to try first

1. Open **My Pet**. Stroke your companion, tap its nose, give it a drink or head to the playground for fetch. Care and play are free.
2. Tap **Explore → My Daily Adventure**. Each stop gives the village a reason to practice a skill. You can put the game down between stops or leave an unfinished activity and resume it later.
3. After two regular missions, visit the pet shop with your 20 stars. Preview a ball, buy it, and try it in the playground. Choose a savings goal for something bigger.
4. Visit **My Town → My land → Build & decorate**. Place a piece in your meadow, move it, or enter your house to arrange furniture. Functional buildings connect to activities. The mission directory remains open to every explorer.
5. Open the **Story library** on Explore. Try *The Secret of the Forgotten Garden*, turn the pages at your own pace, then look back through the story to support your answers.

**Back to Map**, the **Brain Quest** compass and the **Explore** tab return to the village. **Adventure Island** on the Explore screen opens the earlier seven-destination island.

## Family settings

**Parents** offers separate grades, learning reports, daily subject weights and duration, weekly goal, rest days, audio, motion, save backup/import and confirmed resets. Thirty minutes is a planning estimate. Finishing late or missing a day leaves previously earned stars, companions and buildings intact. Names and profiles stay in local browser storage. The game has no analytics service, accounts, paid purchases or runtime AI calls. Speech uses installed English voices when available.

## Install and develop

Open the Pages link in iPhone or iPad Safari. In the Share menu, choose **Add to Home Screen**. Keep the first launch online while the illustrations and game files cache. Different devices or installation contexts can have separate storage. Progress can travel in an exported explorer backup.

The site is static and publishes directly from `main/docs`. To run it locally with Node 22 or later:

```sh
npm ci
npm run build:offline
npm test
npm run serve
```

Open [the local game](http://127.0.0.1:4173/Brain-Game/). [Browser tests, deployment and rollback](RELEASE-WEB.md) · [4.0 release notes and limits](RELEASE-NOTES.md) · [Art, audio and font credits](ASSETS.md)
