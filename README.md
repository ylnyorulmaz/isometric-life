# SUDE

[Play in your browser](https://ylnyorulmaz.com/isometric-life/)

An isometric, single-player life simulation built with TypeScript, Three.js, PathFinding.js and Dexie.js. The interface is in Turkish. Open index.html next to avlu.js to play offline. No server or account is required.

| Action | Controls |
| --- | --- |
| Mobile phone | P or Menü → Cep telefonu opens the household apps. Sell in Eser pazarı. Each household gets four daily sales at 100%, 50%, 25% and 25% of the work’s price. Each skill advances once per home per day. |
| Stereo | Tap Müzik seti or use the phone to play original Web Audio pop, rock or jazz. Older homes can buy the stereo in build mode. Music stops when the tab is hidden. |
| Creative works | Menü → Eserlerim. Order a painting at an easel or a story at a bookshelf. Rename, edit your own text, gift, display in a Manzara tablosu frame or sell with the budget enabled. Each resident carries up to 60 works and each work remembers the last 12 owners. Autonomous practice creates no inventory. |
| Habits | Menü → Alışkanlıklar shows progress for the selected resident in this home. Repeat a leisure activity or pet interaction on three mornings (06–12), afternoons (12–18) or evenings (18–22). A missed day costs one step. Unut clears the learned preference. |
| Emotions | The needs panel shows the current feeling, its cause and remaining game minutes. After an argument, residents take a break from each other. You can start a conversation to ease tension. |
| Relationships | Menü → Sosyalleş → Ortak anılar. Each resident remembers the last six encounters per partner across moves. Talking can ease tension after an argument. |
| Live Journal | J, Günlük on tablets or Menü → Günlük. The game pauses while you write. |
| Touch controls | Tap to walk, drag to pan, pinch to zoom. In wall mode, drag with one finger to draw and two to move the camera. Duvar sil erases walls. |
| Neighborhood preview | M or Menü → Mahalle haritası. Select a plot to inspect it. Escape or M returns home. |
| Extend the front wall | İnşaat → Parsel → Evi yola doğru +1 büyüt. Clear the next row first. |
| Bird calls | Menü → Kuş sesleri. Daytime calls start after a user gesture. Birds land on the grass, trees and wall tops, fly off the map and make way for others. |
| Walk or use furniture | Click or tap |
| Select a character | Tap the name tag or use Seçilen kişiye geç in the social dialog |
| Social interaction | Tap another resident’s body or use Menü → Sosyalleş |
| Pan | Drag with mouse or finger |
| Zoom | Wheel, pinch, + or − |
| Rotate 90° | Q / E or arrow buttons |
| Reset | Home or house button |
| Shuffle | Menü → Yeni Mobilya Düzeni |
| Walls | Kesit (camera cutaway), Alçak (down), Tam (up) |
| Roof preview | İnşaat → Çatı. Leaving this tool hides the roof. |
| Follow selected character | Takip. Drag or reset to stop. |
| Undo and redo | Geri al and Yinele, Ctrl/Cmd+Z and Ctrl/Cmd+Shift+Z or Ctrl+Y. Last 40 changes in the current build session. |
| Build mode | İnşaat button or Menu → İnşaat modu (D): walls, windows, doors, floors, paint, roof, fence, parcels, place/move/delete furniture |
| Place furniture | Use the categorized shelf, search by name or add favorites with the star button. Green arrows mark reachable approach cells; completely inaccessible placements are rejected before purchase. Amber means some residents or shared activities need another passage. Rotate with R or Döndür (0°, 90°, 180°, 270°). On touch, tap once to preview and again to place. |
| Menu | ☰ button, bottom left. Grouped into Ev, Hane, Ayarlar and Geri alınamaz |
| Keyboard shortcuts | ? or Menü → Kısayollar |

The actor walks to furniture before applying a timed effect. Two residents can sit together on the sofa. Sleeping takes both seats. Residents claim a free bed when they first sleep in it. Tap an idle bed to assign it to the selected resident or release it. Tap a queued step or press Escape to cancel the current step. Effects apply only at completion, except for sleep. Tap a need to use the item with the largest reachable matching gain among available items. Furniture takes part in the action: the fridge door swings open, and the phone handset or a book leaves the furniture while the character uses it and returns afterwards. Hunger (shown as fullness), energy, hygiene, fun, social and bladder satisfaction decay only during active simulation. Each meter loses a share of its current value: the listed per-minute rate applies at 100 and shrinks in proportion as the meter empties, so needs fall fast when full and slowly when low. All six meters range from 0 to 100. Mood weighs the mean (65%) and the lowest meter (35%), with overrides at 25 and 10. Item prices come from the JSON catalog. The in-game calendar follows your browser’s local date and time zone when you start or reset a world; seasons adjust how quickly needs fall (for example faster hygiene loss in summer, faster energy loss in winter). Build mode pauses the clock and needs.

## Time and sleep

At 1× one real second is one game minute. 2×, 3×, 5× and 10× (keys 2, 3, 5 and 0) run the same simulation faster: needs, walking, actions, decisions and queue timeouts all follow game time, at any frame rate. After a player command, the pause before a resident acts independently again is measured in real seconds.

Sleep restores energy for every game minute in bed, so an interrupted sleep keeps what it earned and a few minutes no longer replace a night. The single bed restores 80 energy in about two and a half game hours and the sofa 65 in three, so residents pick the bed and use the sofa when the bed is taken. A new game has a bed in each bedroom. Existing saves keep their furniture, and a bed can be bought in build mode. Hunger, hygiene, fun, social and bladder fall at 35% of their usual rate meanwhile. Player-directed sleep starting from 20:00 until 06:00 lasts until dawn. Daytime naps end at full energy. Autonomous sleepers wait until dawn if everyone is asleep at night. At 1× the sleeping household advances one game hour per second. If one resident is up, time runs normally. By day, idle residents only go to bed below 30 energy and otherwise sit down to rest.

Each resident needs a free sofa. With two residents and one sofa they sleep in turns, so the night is not skipped until you place a second one.

## Saving

Progress is stored in the browser with IndexedDB through Dexie.js, so a reload continues where you left off. Characters, their needs, the furniture layout, the camera and the selected character are saved automatically every few seconds and whenever the tab is hidden or closed. While hidden or closed, the active household loses satisfaction for up to 24 real hours per absence. Each real hour counts as one simulated hour regardless of speed. The clock, bills and actions remain frozen. While visible, manual pause and building freeze needs too. Manual pause persists on reload. Sleep speeds up time only when everyone sleeps. Saves carry a version number. Older saves are upgraded on load, and a save from a newer version of the game is left untouched with a message instead of being overwritten. Empty layouts stay empty on every parcel. A failed write displays a warning until a retry succeeds. If IndexedDB is unavailable the game still runs, but nothing is kept after the tab closes.

## Characters

Residents use articulated, rounded models. Choose height (Boy) and build (Vücut yapısı) under Yeni karakter → Görünüm. Older characters use medium proportions and retain their existing appearance choices.

Tarçın joins new and legacy homes. Use **Menü → Yeni evcil hayvan** to preview and name a cat or a dog (Corgi, Labrador or Dachshund). Each has four coat choices. Calm pets nap longer and move slowly, curious pets take longer walks and playful ones move faster. Ginger cats occasionally chase their tails or sprint around the house while awake. Tap a pet to choose Sev (6 s), Başını okşa (10 s), Oyna (1 min) or Uzun oyna (2 or 3 min). The selected resident walks over, crouches beside it and pets, scratches or plays while the pet stays put and faces them. Fun and social rise when the action finishes and lift the mood, every one costs a little energy (more for longer play), and each finished action strengthens the pet's saved bond (Yeni tanışıyorlar, Isınıyor, Yakın, Can dostu). Only one resident tends a pet at a time. Evden çıkar in a pet's menu removes it after confirmation; a home may also have no pets. Up to six pets including Tarçın share the home, with individual saved positions and memories. They hide during construction.

A scruffy grey tabby street cat with no collar, muddy paws and a notched ear walks in along the pavement every few minutes of play, keeps low as it wanders the garden for a minute or two and leaves again. It never enters the house, takes a pet slot or blocks a route. At first it hisses and runs off when a resident comes within about three tiles. Tap it to earn one step of trust per visit; it hisses at first but stays. From the third step on it accepts affection, stays longer and no longer runs, and the journal notes the friendship. Only the trust is saved. Entering build mode or shuffling ends the visit.

Tarçın naps beside a reachable sofa or pouf. Two separate naps of at least four simulation seconds establish a favorite. Tap Tarçın to see the choice and nap count. Move the seat and the cat follows its instance ID. Remove it and the cat revisits the vacant footprint or its former sleeping spot when accessible. Bring the same model back to the same center before the attachment fades to trigger a reunion. After 100 active cat simulation seconds of absence, Tarçın starts looking for another place. Pausing, building and closing the tab do not age that memory. The save stores a bounded record per pet, separate from construction undo history.

The room holds up to six characters. Use Menü → Yeni karakter to pick a name, hair style, hair colour, skin tone and outfit; the new character appears in the room as soon as you save. Every character has its own needs and looks after them: idle residents compare available activities and favor sleep at night when tired. Only one character uses a piece of furniture at a time. Select a resident by name tag to view their own queue. The first order takes over from autonomous activity. Residents wait fifteen active seconds after the queue ends before resuming autonomous decisions. Menü → Karakteri sil removes the selected character after two confirmations, and Menü → Her şeyi sıfırla wipes everything after two confirmations.

## Action queue

Tap furniture, a destination, a need or a social choice to plan up to eight steps per resident, including the current one. You can plan while paused. Pet taps join an existing queue or work immediately when there is no queue. **Menü → Akşam rutini** adds eating, washing and sleeping together from 20:00 until midnight if all three fit and sleep is not already queued.

The strip scrolls horizontally. Tap any step to remove it, press Escape for the first step (or close the action picker), or choose **Temizle** to stop the whole plan. Switching residents keeps their queues. Plans are session-only and clear on reload, entering build mode or shuffling the layout.

Only an active step reserves its furniture, including the walk to it. Other residents wait for release or use an available alternative for a need. Ready orders run in request order before autonomy. A busy resource shows **Bekliyor**. After 30 game seconds of waiting the step is skipped, unless someone in the house is asleep. Missing or unreachable targets are skipped without applying effects. Completion, interruption and removal release the reservation.

## Utility AI

Every 1.5 game seconds (at 1×) one idle resident compares reachable, unclaimed furniture with available daytime social encounters. Walking time uses the actual route and personal pace. Duration, need deficits, side effects, mood, personality and the other participant's potential benefit influence the choice. A reachable action helping a physical meter below 24 takes precedence over noncritical options. Manual commands and need-button shortcuts keep their own controls.

The last three completed actions per resident are kept in memory for this session. Repeating an activity within 60 game seconds lowers its appeal unless critical. After 90 game seconds without a completion, content residents can pursue a preferred daytime activity before a meter becomes urgent. These timers pause with the simulation and reset on reload. They do not change saved personality or create permanent relationships.

## Social interactions

New households start with two residents. An existing single-resident save gets a companion once if there is a reachable empty tile. The newcomer is Deniz (Ege if the original resident is already named Deniz). Removing a resident is permanent. The companion counts toward the six-person limit.

Choose a partner and an action. Both residents finish their current step, meet on adjacent tiles and turn toward each other. The conversation pauses while the social picker is open. Cancel before completion to release both residents without applying the effects.

| Action | Duration | Effect on both residents |
| --- | --- | --- |
| Konuş | 4 s | Social and fun, with a larger social gain for residents who prefer conversation |
| Şakalaş | 3 s | Social and fun, with a larger fun gain for residents who prefer jokes |
| Tartış | 4 s | Reduces social, fun and energy |
| Sarıl | 3 s | Social and fun, with larger gains for residents who prefer hugs |

During the day, idle residents can initiate friendly interactions based on their personalities and needs. Arguments require a player command. These actions affect current needs. Long-term relationships are outside this release.

## Personality

In **Menü → Yeni karakter → Kişilik**, choose how the resident spends free time, expresses affection and moves around the home. The three answers are independent. Presets and random selection are optional. **Menü → Kişiliği düzenle** edits a resident. Cancel discards the draft.

Reading and calling affect autonomous choices. Care favors watering, raises the hygiene threshold and lets idle residents pet nearby animals. Both residents must prefer hugs for spontaneous hugs. Pace changes movement speed and arm swing.

Existing saves in the original IndexedDB database are read directly. Old scores map to the nearest preferences on load, and the original scores stay on the resident as a backup. Missing or invalid data gets neutral defaults. Edit [profiles.json](src/profiles.json) to add presets.

## Development

Use Node.js 24 and npm. Run `npm ci`, `npm test` and `npm run build`. Refresh index.html. The committed bundle keeps the site compatible with static hosting under a subpath.

[Add furniture or contribute code](CONTRIBUTING.md)

- src/catalog.ts and items/ define content, validation and initial placement.
- src/models.ts, src/items.ts and src/shapes.ts create and load objects.
- src/worldscene.ts, src/actor.ts and src/poses.ts build the lot and character; src/look.ts defines the appearance options.
- src/navigation.ts handles movement planning and layout changes.
- src/camera.ts handles camera and pointer gestures.
- src/store.ts, src/saves.ts and src/state.ts handle IndexedDB persistence, save versions and saved-state validation.
- src/menu.ts, src/creator.ts and src/labels.ts build the menu, the character creator and name tags.
- src/simulation.ts and src/time.ts advance needs, sleep and the clock. src/autonomy.ts decides what idle residents do.
- src/main.ts coordinates input, walking, interactions and rendering.

Bundled dependencies are listed in THIRD_PARTY_NOTICES.txt.
## Community

[Architecture](ARCHITECTURE.md) · [Art direction](ART_DIRECTION.md) · [Item schema](schemas/item.schema.json) · [Good first issues](GOOD_FIRST_ISSUES.md)

Project code is licensed under [MIT](LICENSE). [Visual assets have separate terms](ASSETS.md). See [third-party notices](THIRD_PARTY_NOTICES.txt).

## Garden and neighborhood

A new game starts in **Odalı ev**, a 24×18 house on a 32×26 lot: kitchen, bathroom, two bedrooms with a bed each, a hall, a living room with the front door, a study, and a gym and hobby room with a treadmill (Koş: fun, costs some energy and hygiene; brisk residents like it most) and an easel (Resim yap: fun). Rooms are joined by doors and the kitchen opens onto the living room. Existing saves keep their house; İnşaat → Parsel → Odalı ev switches to it and replaces the furniture after confirmation.

Older homes gain four tiles of lawn on each side on first load. The save field `garden` tracks the original house rectangle and front extensions for flooring and roof placement. The street is scenery. **Menü → Mahalle haritası** (M) shows Çınar Mahallesi's six plots. An existing save is **Evimiz**. İncir Evi, Ada Evi and Limon Evi are furnished houses nobody lives in yet, and two plots are empty. Pick a plot to go to a house where someone lives (Bu eve git), to move the selected resident there after a confirmation (… buraya taşınsın; moving the last resident takes you along and leaves the house empty), or to build Odalı ev or Küçük ev on an empty plot and create its first resident, who starts without pets or a companion. Only the house you are in runs; the others keep their time, residents, pets and journal until you come back. Her şeyi sıfırla clears the whole street. Build mode's parcel presets still replace the current layout after confirmation.

Catalog entries marked `outdoor: true` are available in build mode and excluded from the indoor starter layout. The starter garden places apple trees, lavender and a bench through `src/garden.ts`. The outdoor flag does not restrict where players can put an item.

## Journal and tablet checks

Each game day has an editable page. Notes are saved with the household in this browser's IndexedDB and are erased by Her şeyi sıfırla. The 240 most recent automatic events are retained separately from personal pages. Identical events have a one-hour cooldown in game time.

Run `npm test` for the unit and simulation suites. After `npm run build`, the optional browser checks use Python Playwright and Chromium. Run `python -m pip install playwright`, `python -m playwright install chromium`, then `python tests/tablet.py`. Set the CHROMIUM environment variable to use another Chromium executable. The checks use a fresh browser profile and cover layout changes, touch gestures, journal shortcuts, autosave and reload. CI runs them on every pull request in the `tablet` job, at iPad, iPad mini, iPad Air, iPad Pro and Galaxy Tab sizes in both orientations.

## Living stories

Open **Menü → Bugünkü isteğim** or tap the resident’s wish below the daily goals after the tutorial. Each morning, residents choose from reachable activities based on their interests, habits, pet bonds and recent encounters. A conversation after a disagreement can matter to both people. Use **Sıraya ekle** or order the matching action yourself. Completion awards +5 fun once that day and records a journal entry. Ignoring a wish carries no penalty.

Each resident can act freely (default), use items only for needs below 30, or wait for your orders. Changes affect the next decision. This panel also shows the last autonomous choice in this session, familiar objects and pets’ favourite seats. The day recap includes personal wishes and recent journal moments. Version 8 saves store each resident’s choice of autonomy and current wish.

## Household budget and careers

Tap the balance beside SUDE or open **Menü → Bütçe ve meslek**. Each new house starts with 1,000 S̸ (Sude Lirası, SL), a fictional currency. Prices use a USD-inspired, accessible starter/second-hand scale rather than a real currency conversion. Existing numeric balances and earned resale credit remain intact. Saves predating v9 start in free play. That switch freezes money, including pay and bills. Each lot has its own balance and clock. Only the active home pays a midnight bill of 20 S̸ plus 10 S̸ per resident. Neighbourhood aid restores balances below 45 S̸ at settlement.

Build mode charges for successful furniture placement. Selling returns 60% rounded down. Starter furniture can be sold. Free-play additions and furnishings generated by replacing a parcel have zero resale value. Undo and redo restore the balance, ledger and placement goal together. Structural changes are free.

Each resident can choose gardening, editing, painting or fitness. Complete two matching player orders from 08:00 until 20:00 to earn one daily payment. Select **İşi sıraya ekle** or use the matching furniture directly. The first completed task locks that home's job selection for the day. Skills also grow outside working hours. Levels two through five require 4, 10, 20 and 34 practice days. Older saves retain earned levels. Three shifts and level two unlock specialist rank. Seven shifts and level four unlock master rank. Painting and editing pay 46 S̸ plus 2 S̸ per level and 12 S̸ per promotion. Gardening and fitness pay 65 S̸ plus 5 S̸ per level and 15 S̸ per promotion.

### Diagnosing failures

Open the browser console before reloading and run `window.sudeLog()`. It returns
the last 100 diagnostic events from this tab in UTC. Consecutive identical
warnings and errors within ten seconds are grouped with a count. No telemetry
is sent. Only share the relevant entries after checking them for personal
information. Include the browser, steps and deployed commit if known.

If storage is blocked, progress is temporary. A failed read stops startup.
For a failed write, keep the tab open, free disk space if needed and wait for
the save warning to clear. A fatal frame or graphics failure stops further
autosaves. Reloading reopens the last successful save and loses unsaved changes.

Run `npm test`, then `npm run build` and `python tests/errors.py` with
Playwright Chromium installed to exercise failure and recovery in a fresh profile.

### Closed beta save recovery

Use **Menü → Kayıt ve yedekler → Yedeği indir** before changing devices, browsers or site addresses. Keep the JSON private. It contains the whole neighborhood and handwritten journals. Import a SUDE JSON file (up to 16 MiB) or select a local snapshot, then press **Onayla ve yükle**. The page reloads. **Yükleme öncesi** returns to the state before the most recent restore. Restoring starts the active house's offline timer anew.

Three local snapshots rotate at five-minute intervals during play and before house transfers. They share browser storage with the game. Clearing site data or confirming **Her şeyi sıfırla** removes them. A downloaded file survives both. Temporary sessions allow downloads only.

One tab owns the game when Web Locks are available. Close it to let a waiting tab read the latest committed state. Every writer also checks a revision inside the database transaction. On a conflict, reload the stopped tab after closing the other one.

For a release check, run `python tests/recovery.py` after building. Set `SUDE_URL` to the deployed game URL to repeat in an isolated Chromium profile. Check a second network separately. Database schema 2 keeps the original tables and adds recovery metadata. A code rollback must keep the schema 2 storage adapter and revision checks. Do not deploy a schema 1 client or delete the database to work around a version error.

### Simulation Lab

Run `npm run simulate -- --mode all --days 7 --people 2 --seed 17` after
`npm ci` on Node 24. The lab runs the real game loop in memory without a
browser, network service or player save. See [Simulation Lab](SIMULATION.md)
for repeatable trials, JSON output, metrics and the first balance audit.

### Sofra, satranç ve müzik

Yeni odalı evde ocak, sofra, satranç masası, gitar ve bahçe mangalı hazır gelir. Mevcut kayıtların yerleşimi korunur. Bu evlerde İnşaat → Eşya koy üzerinden ekleyebilirsin. Sofra ve satranç için iki sandalyenin arkasında birer boş kare bırak.

- Bir tarif iki porsiyon verir. Evde en fazla 12 porsiyon saklanır. Sofrada tek başına veya birini davet ederek sırayla tüketebilirsin. Kahvaltı her zaman hazırdır.
- Satrançta açılış çalışmak kazanma şansını artırır. Maç sonucu beceri ve şansla hesaplanır. Rakip seçerken önceki skor görünür.
- Gitarda tek başına çalabilir veya bir Sude’yi dansa çağırabilirsin.
- Menü → Sosyalleş bölümünde ilişkiyi seç. Okun solundaki kişinin sağdaki kişiye göre rolünü belirlersin. Karşı tarafın rolü otomatik güncellenir. Yakınlık ve güven ayrı gelişir.

Eşya katkılarında `manual: true` olan eylemler için `activity` alanı mevcut davranışlardan birini seçer. Örnekler için `items/dining.json` ve `items/guitar.json` dosyalarına bak. Yeni davranış türleri TypeScript ve şema değişikliği gerektirir.

### Hobi ve ev işleri

İnşaat → Eşya koy menüsündeki beş yeni eşya mevcut evlerine satın alınabilir.
Önceden kaydedilmiş evler veya bütçeler otomatik olarak değiştirilmez.

- **Retro bilgisayar masası:** oyun oyna, dijital çizim yap veya mesaj yaz; ekranda üç farklı hareketli görünüm ve oturan karakter animasyonu.
- **Çamaşır makinesi:** hızlı yıkama, renkli çamaşır döngüsü ve çamaşır katlama; dönen tambur, açılan kapak ve kumaş animasyonu.
- **Tuğla şömine:** ateşi yakıp ısın veya alevleri seyret; düşük maliyetli alev ve kıvılcım animasyonu.
- **Dikiş makinesi:** kumaş dik veya yama yap; dönen makara, hareketli iğne ve ilerleyen dikişler.
- **Sebze bahçesi:** fideleri sula, toprağı havalandır veya domates toplayıp tadına bak; bahçe eylemlerinin kendine özgü karakter ve eşya animasyonları.

Bu eylemler isteğe bağlı, oyuncu tarafından başlatılır; ihtiyaçlara ve günlüğe etkileri ancak tamamlanınca işlenir. Sebze yetiştirme takvimi, kıyafet envanteri veya gerçek mesaj gönderimi eklenmez. Dört iç mekân eşyasının önünde (döndürünce yeni ön kenarında) en az bir boş, erişilebilir kare bırak.

### Müzik, gökyüzü ve bahçe zamanı

İnşaat → Eşya koy üzerinden beş yeni eşya daha satın alınabilir:

- **Ceviz konsol piyano:** egzersiz, serbest melodi denemesi ve iki kişilik dört el piyano; tuş hareketi ve kısa özgün Web Audio notaları.
- **Pirinç teleskop:** gündüz manzara, 20.00–06.00 arasında yıldız ve birlikte gökyüzünü izleme; hareketli mercek gövdesi ve tripod.
- **Ahşap ikili bahçe salıncağı:** tek başına sallanma, iki kişilik sohbet ve hafif salınarak dinlenme. Karakter ve koltuk aynı açıyla hareket eder.
- **Retro pikap konsolu:** plak dinleme veya dansa davet; oluklu plak, hareketli iğne kolu ve kısa özgün sesler.
- **Renkli yün sepeti:** yumağı sar veya evde bir kedi varsa onunla oyna. Kedinin bağı artar; eylem bitince eldeki yün kaybolur.

Eylemler normal sıra ve kayıt kurallarını izler. Piyano ve salıncak iki ayrı ön koltuk karesi ister. Teleskopun gece eylemleri gündüz kullanılamaz. Yeni eşyalar var olan evlerin düzenini ve bütçesini değiştirmez. Önceki ocak, mangal, masa, gitar, bilgisayar, çamaşır makinesi, şömine, dikiş ve bahçe modelleri ile yeni objeler aynı sıcak minyatür sanat yönünü korur. Yeni görseller prosedüreldir; harici GLB veya telifli ses kaydı eklenmedi.

The Playroom collection adds five catalog objects: tripod camera (framing, scenic and paired portrait journal memories), walnut tavla table (setup and simulated two-person match), pottery wheel (shaping a cup or bowl), dog toy basket (tidying and dog-only ball play), and table tennis (serve practice and simulated two-person match). Photos are recorded as text memories in the journal, not image files; ceramic practice does not create saleable inventory. Both match activities use the existing shared action queue, route reservations and relationship memories. Dog play requires the toy basket and a dog, and is distinct from the cat's yarn toy.

### 50 eşyalı katalog

Mevcut evler ve eski kayıtlar otomatik olarak yeni mobilyalarla doldurulmaz.
İnşaat → Eşya koy menüsünden dilediğin parçayı satın alabilir, satabilir
veya döndürebilirsin. Kataloğun tamamının eski 16×16 başlangıç evine sığması
gerekmez.

- Minyatür tren: hareketli lokomotif ve vagonlar, makaslı yan hat, ortak izleme.
- Akustik bateri: solo ve ritim egzersizi; hareketli bagetler, ziller ve özgün sentetik vurmalılar.
- Retro küvet: köpük banyosu ve ılık su; su, köpük ve oturma animasyonu.
- Bahçe yemliği: yem doldurma ve izleme; açık bahçedeki tepsi gerçek kuşların iniş noktasıdır.
- Marangoz tezgâhı: oyma, zımpara ve küçük kuş heykeli; hareketli aletler ve talaş.
- Dondurma makinesi: hazırla/tat, ye, ortak ikram; dönen kapak ve elde dondurma.

Bunlar elle verilen süreli eylemlerdir. Ahşap heykel ve dondurma ayrı satılabilir
eserler veya dolap stoku oluşturmaz. Kuş yemliği gündüz gelen ziyaretçilere
iniş noktası sağlar; her izleme eyleminde kuş gelmesi garanti değildir.
