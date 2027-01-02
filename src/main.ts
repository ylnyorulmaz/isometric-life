import { buildAccess } from "./buildAccess.ts";
import { accessArrows } from "./accessArrows.ts";
import { rotateTurn, type Turn } from "./rotation.ts";
import { pickNearest, itemPickTarget, isVisible, type PickTarget } from "./picking.ts";
import {milestoneNotes,milestoneSharedNotes} from "./milestonePose.ts";
import {playroomNotes,playroomResult} from "./playroomPose.ts";
import { darkSky, requiresDark, pianoActivity, vinylActivity, leisureNotes, sharedLeisureNotes } from "./leisure";
import { hobbyNotes } from "./hobbyPose";
import { bookshelf, favorite, finishBook, genres } from "./reading.ts";
import { patik } from "./patik";
import { patikView, showPatik } from "./patikView";
import { HOME_PLOT } from "./neighborhoodState";
import { applyAbsence } from "./simulation.ts";
import { mobile } from "./mobile.ts";
import type { Work } from "./works.ts";
import { createWork, recall } from "./works.ts";
import { syncArt } from "./artwork.ts";
import { openCollection } from "./collection.ts";
import { candidates, planWish, fulfill, socialKey, petKey } from "./stories.ts";
import { showStory } from "./storyView.ts";
import { attendance, money, practiceTrade, readCareer, readWallet, settle, trades, workingHours } from "./economy.ts";
import { showEconomy } from "./economyView.ts";
import { reservations } from "./reservations";
import { due, itemActivity, learn, periods, petActivity } from "./habits.ts";
import { showHabits } from "./habitsView.ts";
import { reactTogether, reactToPet } from "./emotions.ts";
import { identify, refusesHug, rememberEncounter } from "./relationships";
import { readJournal, recordMoment } from "./journal";
import { journalView } from "./journalView";
import { neighborhood } from "./neighborhood";
import {
  buildHouse,
  moveResident,
  readNeighborhood,
  travel as moveHouse,
} from "./neighborhoodState";
import { gardenBirds } from "./birds";
import { surround, extendHome, inside } from "./garden";
import { actionQueue, readyOrders, LIMIT, type Outcome } from "./actionQueue";
import type { Need } from "./needs";
import type { Animation } from "./catalog";
import { petCreator } from "./petCreator";
import { readPets, MAX_PETS, temperaments, type PetRecord } from "./pets";
import { motionState, locomotion } from "./motion";
import { socialBubble } from "./socialBubble";
import {
  advanceSocial,
  companion,
  encounter,
  socialGains,
  socials,
  type Encounter,
  type Social,
} from "./social";
import { animatePair } from "./socialPose";
import { socialDialog } from "./socialDialog";
import { balanced, walkPace, RUN_PACE, type Personality } from "./personality";
import { canCross } from "./structure";
import { houseCat } from "./cat";
import { FRIEND, stray, strayCat } from "./strayCat";
import { gingerCat } from "./catModel";
import {
  asleep,
  isSleep,
  sleepMinutesLeft,
  slices,
  stepAction,
  stepMovement,
  stepSimulation,
  wakes,
} from "./simulation";
import { createView } from "./render";
import {
  apply,
  criticalKeys,
  effect,
  initialNeeds,
  isWeary,
  keys,
  meters,
  WEARY_GAIN,
  WEARY_PACE,
} from "./needs";
import { needsPanel } from "./hud";
import {activityPose,sharedActivityPose} from "./activityPose";
import {pantry, portions, recipes, spots, routesFor, shared, finishGame, mealBlockReason, PANTRY_LIMIT} from "./activities";
import {unlockStrings,strum,keyTone,drumHit} from "./strings";
import {feelings as bond} from "./relationships";
import * as THREE from "three";
import {
  approachCells,
  neighbors,
  gridFor,
  pathTo,
  shuffleLayout,
  type PathContext,
} from "./navigation";
import { worldScene } from "./worldscene";
import { pose, resetPose } from "./poses";
import { doubleTap, type GroundTap } from "./doubleTap";
import { wallFacing } from "./wallDecor";
import { personalitySummary } from "./personalityEditor";
import { character } from "./actor";
import { addItem, loadItems, removeItem, type Item, type Cell, type Rect } from "./items";
import { type Definition } from "./catalog";
import { controls } from "./camera";
import { defaultLook, normalizeLook, type Look } from "./look";
import { actionBar, nameTag } from "./labels";
import { highlighter } from "./highlight";
import { openMenu } from "./menu";
import { openCreator } from "./creator";
import { openBuild, type BuildTool } from "./build";
import { anchorAt, fits, rotated } from "./placement";
import {
  expandLot,
  footprint,
  newParcel,
  parcels,
  sanitizeWorld,
  serializeWorld,
  type WorldState,
} from "./world";
import { confirmDialog } from "./confirm";
import { blockGame, friendly, isFailure, log as debugLog, report } from "./log";
import {
  addBond,
  bondLabel,
  careKinds,
  careLabel,
  careOrder,
  carePose,
  careSentence,
  careSpot,
  careSummary,
  type CareKind,
} from "./petCare";
import {
  attachWallStroke,
  createBuildTap,
  edgePreviewForTool,
} from "./buildsession";
import { isPerimeterEdge, pickEdge, type Edge } from "./edges";
import { history, snapshot } from "./undo";
import { timeControls } from "./timeControls";
import { recoveryPanel } from "./recovery";
import { openStore, type Store } from "./store";
import { SAVE_VERSION, upgradeSave } from "./saves";
import {
  emptyDaily,
  markRaised,
  onboardingDone,
  onboardingStep,
  readDaily,
  readOnboarding,
  type DailyState,
  type OnboardingState,
} from "./goals";
import { guidePanel, type GuideAlert } from "./guide";
import { stackTags, type TagBox } from "./tagLayout";
import { remember, tryActions, type History } from "./ai";
import { autonomy } from "./autonomy";
import {
  clockText,
  readActivities,
  type SavedActivity,
  type SavedDoing,
  type SavedOrder,
} from "./resume";
import {
  activeRate,
  bedtime,
  sleepLabel,
  isNight,
  formatMinutes,
  MINUTES_PER_DAY,
  sanitizeClock,
  SLEEP_BOOST,
  sanitizeSpeed,
  type Speed,
} from "./time";
import {
  freeCell,
  MAX_CHARACTERS,
  sanitizeName,
  sanitizeRecord,
  type CharacterRecord,
  type WorldRecord,
} from "./state";

declare const CATALOG: Definition[];

const hint = document.querySelector<HTMLElement>("#hint")!,
  shuffle = document.querySelector<HTMLButtonElement>("#shuffle")!;
const status = document.querySelector<HTMLElement>("#status")!;
const who = document.querySelector<HTMLSelectElement>("#who")!;
const traitLine = document.querySelector<HTMLElement>("#traits-summary");
const instruction =
  typeof navigator !== "undefined" && navigator.maxTouchPoints
    ? "Dokun ve yürü · Çift dokun ve koş · İki parmakla yakınlaştır"
    : "Zemine tıkla · Çift tıkla ve koş · Sürükleyerek kaydır";
const buildHint = "İnşaat: kenara tıkla/sürükle · Ctrl+Z geri al · D mod";

type Command = { label: string } & (
  | { type: "need"; need: Need; animation?: Animation }
  | { type: "item"; item: Item; index: number; guest?: Person }
  | { type: "walk"; goal: Cell; run?: boolean }
  | { type: "social"; other: Person; kind: Social }
  | {
      type: "pet";
      pet: PetEntry;
      kind: CareKind;
    }
);
type PetEntry = { animal: ReturnType<typeof houseCat>; data: PetRecord };
type Care = { pet: PetEntry; kind: CareKind; elapsed: number; tries: number };
type Person = {
  queue: ReturnType<typeof actionQueue<Command>>;
  record: CharacterRecord;
  rig: ReturnType<typeof character>;
  tag: ReturnType<typeof nameTag>;
  bar: ReturnType<typeof actionBar>;
  route: Cell[];
  jointWait?: {blockedSince?:number;retryAt?:number};
  // The current route is a run order.
  run: boolean;
  // elapsed counts game seconds at 1×. Sleep ends on energy, not on remaining.
  pending?: {
    item: Item;
    index: number;
    remaining: number;
    elapsed: number;
    ordered?: boolean;
    blockedSince?: number;
    retryAt?: number;
    seat?: number;
    overnight?: boolean;
  };
  pair?: Pair;
  // Tending a household pet: walking over, then crouching beside it.
  care?: Care;
  motion: ReturnType<typeof motionState>;
  // Bu zamanlara kadar kendi başına karar vermez. hold oyun zamanıdır,
  // grace oyuncu emrinden sonraki gerçek süredir.
  hold: number;
  grace: number;
  recent: History;
};

type Pair = {
  activity?: {item:Item;index:number};
  a: Person;
  b: Person;
  event: Encounter;
  bubble: THREE.Sprite;
  ordered?: boolean;
};
declare const HEADLESS: boolean;
export async function start(provided?: Store) {
  let phase = "simulation";
  debugLog("info", "Kayıt alanı açılıyor");
  const store = provided ?? await openStore();
  const saved = upgradeSave(await store.load());
  let map = readNeighborhood(await store.neighborhood());
  const plot = map.plots[map.active];
  debugLog("info", "Hane okundu", undefined, {
    persistent: store.persistent, existing: !!saved.world,
    plot: map.active, residents: saved.characters.length, version: saved.world?.version ?? 0,
  });
  // A house opened in the neighborhood starts without pets or a companion.
  const fresh = !saved.world && plot.fresh === true;
  const warning = document.querySelector<HTMLElement>("#save-warning")!;
  if (!store.persistent)
    warning.textContent =
      "Kalıcı kayıt kapalı. İlerleme yalnızca bu oturumda saklanır.";
  let clock = sanitizeClock(saved.world?.clock);
  let currentDay = Math.floor(clock / MINUTES_PER_DAY);
  let onboarding: OnboardingState = readOnboarding(saved.world?.onboarding);
  let daily: DailyState = readDaily(saved.world?.daily, currentDay);
  let speed: Speed = sanitizeSpeed(saved.world?.speed);
  let paused = saved.world?.paused === true;
  // Game milliseconds since load. Stops with the simulation, scales with speed.
  let simMs = 0,
    last = performance.now();
  // The same in real milliseconds. Times how long the player has to react, so
  // changing the speed midway does not shorten or stretch it.
  let realMs = 0;
  const grace = (seconds: number) => realMs + seconds * 1000;

  const view = createView(hint);
  if (!view) {
    blockGame(friendly.webgl);
    return;
  }
  const { scene, camera, renderer, target, hover, marker, render } = view;
  // A new game starts in the house with rooms. Saves keep their own house.
  const worldState = saved.world
    ? sanitizeWorld(saved.world, CATALOG)
    : newParcel(plot.parcel ?? "rooms", CATALOG);
  const book = readJournal(saved.world?.journal);
  const log = (text: string) => recordMoment(book, clock, text);
  if (!saved.world) log("Evde ilk sabah. Yeni bir hikâye başlıyor.");
  const records = saved.characters.length
    ? saved.characters.slice(0, MAX_CHARACTERS).map(sanitizeRecord)
    : [
        {
          name: "Sakin",
          look: defaultLook,
          personality: balanced(),
          needs: initialNeeds(),
          cell: [0, 0] as Cell,
          createdAt: Date.now(),
        },
      ];
  let hiddenSince:number|undefined=document.hidden?Date.now():undefined;
  function catchUp(residents:CharacterRecord[],since:unknown){
    const elapsed=applyAbsence(residents,since,Date.now(),worldState.calendarStart,clock);
    if(elapsed>=3600)log("Ev halkının ihtiyaçları "+Math.floor(elapsed/3600)+" saatlik araya göre güncellendi.");
    return elapsed;
  }
  const absent = saved.characters.length && catchUp(records,saved.world?.savedAt);
  const petRecords = fresh ? [] : readPets(saved.world);
  surround(worldState, CATALOG, records, petRecords);
  const walls = worldScene(scene, worldState);
  const items = await loadItems(scene, CATALOG, worldState.instances);
  debugLog("info", "Sahne yüklendi", undefined, { items: items.length, plot: map.active, day: currentDay });
  const meals=pantry(saved.world?.meals);
  const wallet = readWallet(saved.world?.wallet, items, !!saved.world);
  const phone = document.querySelector<HTMLDialogElement>("#mobile")!;
  const device = mobile(phone,()=>items.some(i=>i.data.id==="stereo"));
  const gallery = document.querySelector<HTMLDialogElement>("#collection")!;
  const account = document.querySelector<HTMLDialogElement>("#account")!;
  const cash = document.querySelector<HTMLElement>("#cash")!;
  function renderCash() {
    cash.textContent = wallet.sandbox ? "Serbest" : money(wallet.balance);
    cash.setAttribute("aria-label", "Bütçe ve meslek · " + cash.textContent);
  }
  renderCash();
  for (const item of items) place(item);
  const pathCtx = (): PathContext => ({
    lotW: worldState.lotW,
    lotD: worldState.lotD,
    structure: worldState.structure,
  });
  const fitOpts = () => ({
    lotW: worldState.lotW,
    lotD: worldState.lotD,
    blocked: characterBlocks(),
  });
  function rebuildGrid() {
    return gridFor(
      worldState.lotW,
      worldState.lotD,
      items.filter((i) => !i.data.wall),
    );
  }
  const edits = history();
  const back = document.querySelector<HTMLButtonElement>("#build-undo")!;
  const forward = document.querySelector<HTMLButtonElement>("#build-redo")!;
  let loadingEdit = false;
  function capture() {
    syncInstances();
    return snapshot(
      worldState,
      items,
      people.map((p) => p.record.cell),
      { wallet, placed: daily.placed },
    );
  }
  function syncButtons() {
    back.disabled = !edits.canUndo;
    forward.disabled = !edits.canRedo;
  }
  function travel(delta: -1 | 1) {
    if (!building || loadingEdit) return;
    const state = edits.step(delta);
    if (!state) return;
    if (state.budget) {
      Object.assign(wallet, state.budget.wallet);
      daily = { ...daily, placed: state.budget.placed };
      renderCash();
      refreshGuide();
    }
    Object.assign(worldState, state.world);
    for (const item of items) removeItem(scene, item);
    items.splice(0, items.length, ...state.models);
    for (const item of items) {
      scene.add(item.model);
      place(item);
    }
    people.forEach((person, i) => {
      const [x, z] = state.cells[i];
      person.record.cell = [x, z];
      person.route = [];
      person.rig.actor.position.set(x + 0.5, 0.05, z + 0.5);
    });
    buildItem = undefined;
    clearPlacement();
    refreshWorld();
    syncParcelCamera();
    syncButtons();
    buildUi.refresh();
    void flush();
    notice(delta < 0 ? "Geri alındı." : "Yinelendi.", 900);
  }
  forward.onclick = () => travel(1);
  let grid = rebuildGrid();
  const robot = map.active === HOME_PLOT ? patik(saved.world?.robot ?? {}, (text, routine) => {
    if (routine) recordMoment(book, clock, text, "cleaning");
    else log(text);
    showCatNote(text);
  }) : undefined;
  const helper = robot && !HEADLESS ? patikView(scene, robot) : undefined;
  const patikPanel = document.querySelector<HTMLDialogElement>("#patik")!;
  const helperButton = document.querySelector<HTMLButtonElement>("#show-patik")!;
  let picking: "spot" | "room" | undefined;
  const pickCancel = document.querySelector<HTMLButtonElement>("#patik-target")!;
  function pickForRobot(mode?: "spot" | "room") {
    picking = mode;
    pickCancel.hidden = !mode;
    if (mode) pickCancel.textContent = (mode === "room" ? "Oda seç" : "Zemine dokun") + " · İptal ×";
  }
  pickCancel.onclick = () => {
    pickForRobot();
    showCatNote("Seçim iptal edildi");
  };
  helperButton.hidden = !robot;
  function openRobot() {
    if (!robot || !selected || building || loadingEdit || document.querySelector("dialog[open]")) return;
    menu.close();
    showRoster(false);
    actions.hidden = true;
    choosing = undefined;
    pickForRobot();
    showPatik(patikPanel, robot, selected.record, pickForRobot, text => {
      helperButton.textContent = robot.bot.name + " · Robot";
      showCatNote(text);
      dirty = true;
      saveSoon();
    });
  }
  if (robot) helperButton.textContent = robot.bot.name + " · Robot";
  helperButton.onclick = openRobot;
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const ray = new THREE.Raycaster(),
    point = new THREE.Vector3();
  const tagPoint = new THREE.Vector3();
  // Which wall a hanging decoration faces, or undefined with no wall there.
  function hangTurn(cell: Cell) {
    return wallFacing(
      cell,
      worldState.structure,
      (edge) =>
        !!worldState.garden &&
        isPerimeterEdge(edge, worldState.lotW, worldState.lotD),
    );
  }
  function place(item: Item) {
    item.model.rotation.y = item.data.wall
      ? (hangTurn([item.x, item.z]) ?? 0)
      : (item.rot * Math.PI) / 2;
    item.model.position.set(item.x + item.w / 2, 0, item.z + item.d / 2);
  }

  let building = false;
  let buildTool: BuildTool = "place";
  let buildItem: Item | undefined;
  let placeId = CATALOG.find(d=>d.id==="sofa")?.id ?? CATALOG[0]?.id ?? "plant";
  let placeRot: Turn = 0;
  let floorPaint = "parke";
  let wallPaint = "krem";
  const ghost = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({
      color: 0x00ad58,
      transparent: true,
      opacity: 0.38,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  ghost.rotation.x = -Math.PI / 2;
  ghost.visible = false;
  scene.add(ghost);
  const pickMaterial = ghost.material as THREE.MeshBasicMaterial;
  const directionArrows = accessArrows(scene, !HEADLESS && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const accessText = document.querySelector<HTMLOutputElement>("#build-access")!;
  let previewCell: Cell | undefined, previewKey="", touchConfirmKey="";
  // Keep preview meshes separate from world picking and simulation. Their
  // cloned materials never mutate shared live furniture.
  const previewRoot = new THREE.Group();
  scene.add(previewRoot);
  const previewCache = new Map<string, Promise<THREE.Group>>();
  let previewSerial = 0;
  function hideModelPreview() {
    previewSerial++;
    previewRoot.visible = false;
    previewRoot.clear();
  }
  function modelPreview(def: Definition, rect: Rect, rot: Turn) {
    if (HEADLESS) return;
    const serial = ++previewSerial;
    previewRoot.position.set(rect.x+rect.w/2, .06, rect.z+rect.d/2);
    previewRoot.rotation.y = rot*Math.PI/2;
    if (previewRoot.children[0]?.name === def.id) {
      previewRoot.visible=true;
      return;
    }
    previewRoot.visible=false;
    previewRoot.clear();
    let pending=previewCache.get(def.id);
    if (!pending) {
      const staging=new THREE.Scene();
      pending=addItem(staging,CATALOG,def,0,0,0,"preview").then(item=>{
        const model=item.model;
        staging.remove(model);model.position.set(0,0,0);model.rotation.set(0,0,0);model.name=def.id;
        const materials=new Map<THREE.Material, THREE.Material>();
        const faded=(material:THREE.Material)=>{
          let clone=materials.get(material);
          if(!clone){clone=material.clone();clone.transparent=true;clone.opacity=Math.min(.55,clone.opacity);clone.depthWrite=false;materials.set(material,clone);}
          return clone;
        };
        model.traverse(node=>{
          if(node instanceof THREE.Mesh){node.material=Array.isArray(node.material)?node.material.map(faded):faded(node.material);node.castShadow=false;node.receiveShadow=false;}
        });
        return model;
      });
      previewCache.set(def.id,pending);
    }
    void pending.then(model=>{
      if(serial!==previewSerial||!building||!previewCell)return;
      previewRoot.clear();previewRoot.add(model);previewRoot.visible=true;dirty=true;
    }).catch(error=>{previewCache.delete(def.id);report("Eşya önizlemesi başarısız",error,friendly.action);});
  }
  function accessNote(message="",state=""){
    if(accessText.textContent!==message)accessText.textContent=message;
    if(!HEADLESS)accessText.dataset.state=state;
  }
  function clearPlacement(){
    ghost.visible=false;directionArrows.hide();hideModelPreview();
    previewCell=undefined;previewKey="";touchConfirmKey="";
    accessNote(building&&(buildTool==="place"||buildTool==="move")?"Yeşil ok: açık geçiş · Kırmızı ×: kapalı geçiş.":"");
  }
  function showPlacement(cell:Cell, force=false){
    const moving=buildTool==="move"?buildItem:undefined;
    const def=buildTool==="place"?CATALOG.find(d=>d.id===placeId):moving?.data;
    if(!def){clearPlacement();return;}
    const rot=moving?.rot??placeRot,[w,d]=footprint(def,rot);
    const rect=anchorAt({x:0,z:0,w,d},cell),key=[buildTool,moving?.uid??def.id,rot,...cell].join(":");
    if(!force&&key===previewKey&&ghost.visible)return;
    if(key!==previewKey)touchConfirmKey="";
    previewCell=cell;previewKey=key;
    const ok=placeable(def,rect,moving);
    ghost.scale.set(w,d,1);
    ghost.position.set(rect.x+w/2,.045,rect.z+d/2);
    ghost.visible=true;hover.visible=false;
    modelPreview(def,rect,rot);
    if(!ok){
      pickMaterial.color.setHex(0xb4482f);
      directionArrows.hide();accessNote("Yerleştirilemez · alan dolu veya parsel dışında.","blocked");
      dirty=true;return;
    }
    const access=placementAccess(def,rect,rot,moving);
    directionArrows.show(rect,access.markers);
    const warning=!access.pairReady||access.reachableResidents<people.length;
    pickMaterial.color.setHex(!access.usable?0xb4482f:warning?0xe0a943:0x00ad58);
    accessNote(access.message,!access.usable?"blocked":warning?"warning":"open");
    dirty=true;
  }


  let dirty = true;
  const canvas = renderer.domElement;
  function pick(event: { clientX: number; clientY: number }): Cell | undefined {
    return pickDetail(event)?.cell;
  }
  function pickDetail(event: { clientX: number; clientY: number }) {
    ray.setFromCamera(
      new THREE.Vector2(
        (event.clientX / innerWidth) * 2 - 1,
        1 - (event.clientY / innerHeight) * 2,
      ),
      camera,
    );
    if (!ray.ray.intersectPlane(plane, point)) return;
    const x = Math.floor(point.x),
      z = Math.floor(point.z);
    if (!grid.isInside(x, z)) return;
    const cell: Cell = [x, z];
    const edge = pickEdge(
      worldState.lotW,
      worldState.lotD,
      cell,
      point.x,
      point.z,
    );
    return { cell, edge };
  }
  let wallStroke: Edge | undefined;

  // Hover lights what can be used. On touch the object whose menu is open.
  const glow = highlighter();
  let hovered: THREE.Object3D | undefined,
    menuTarget: THREE.Object3D | undefined;
  type SceneChoice =
    | { kind: "person"; person: Person }
    | { kind: "item"; item: Item }
    | { kind: "pet"; pet: (typeof pets)[number] }
    | { kind: "visitor" }
    | { kind: "robot" };
  function scenePick() {
    const targets: PickTarget<SceneChoice>[] = [];
    for (const p of people) targets.push({ root: p.rig.actor, label: p.tag.sprite, value: { kind: "person", person: p } });
    for (const item of items) targets.push({ ...itemPickTarget(item), value: { kind: "item", item } });
    for (const pet of pets) targets.push({ root: pet.view.root, value: { kind: "pet", pet } });
    if (visitorView.root.visible) targets.push({ root: visitorView.root, value: { kind: "visitor" } });
    if (helper?.root.visible) targets.push({ root: helper.root, value: { kind: "robot" } });
    return pickNearest(ray, targets);
  }
  function itemAtCell(goal: Cell | undefined) {
    return goal && items.find(i => goal[0] >= i.x && goal[0] < i.x + i.w &&
      goal[1] >= i.z && goal[1] < i.z + i.d);
  }
  function pointedAt(goal: Cell | undefined): THREE.Object3D | undefined {
    const picked = scenePick();
    if (picked && picked.target.value.kind !== "item") return picked.target.root;
    const item = picked?.target.value.kind === "item" ? picked.target.value.item : itemAtCell(goal);
    return item && (item.data.interactions.length || item.data.id === "stereo") ? item.model : undefined;
  }
  const selectionHint=document.querySelector<HTMLElement>("#selection-hint");
  function pointAt(object: THREE.Object3D | undefined) {
    if(selectionHint && !HEADLESS && !object) selectionHint.hidden=true;
    hovered = object;
    canvas.style.cursor = object ? "pointer" : "";
  }
  canvas.onpointermove = (e) => {
    if (e.buttons || e.pointerType !== "mouse") return;
    dirty = true;
    const c = pick(e);
    pointAt(building ? undefined : pointedAt(c));
    if(selectionHint && !HEADLESS && hovered && !building){
      const item=items.find(i=>i.model===hovered);
      const resident=people.find(p=>p.rig.actor===hovered);
      const pet=pets.find(p=>p.view.root===hovered);
      const behind=resident?pickNearest(ray,items.map(itemPickTarget))?.target.value:undefined;
      selectionHint.textContent=item?item.data.name:resident?resident.record.name+(behind?" · Alt+tıkla: "+behind.data.name:""):pet?pet.data.name:helper?.root===hovered?robot?.bot.name??"Robot":"Sokak kedisi";
      selectionHint.hidden=false;
      selectionHint.style.left=Math.max(4,Math.min(e.clientX+12,innerWidth-250))+"px";
      selectionHint.style.top=Math.max(4,e.clientY-36)+"px";
    }
    if (building && c && (buildTool === "place" || (buildTool === "move" && buildItem))) {
      showPlacement(c);
      return;
    }
    if (
      building &&
      c &&
      (buildTool === "wall" ||
        buildTool === "window" ||
        buildTool === "door" ||
        buildTool === "paint")
    ) {
      const detail = pickDetail(e);
      if (detail) {
        hover.visible = false;
        clearPlacement();
        const ok = edgePreviewForTool(
          buildTool,
          detail.edge,
          worldState.lotW,
          worldState.lotD,
        );
        const present =
          worldState.structure.edges.has(detail.edge) ||
          worldState.structure.openings.some((o) => o.edge === detail.edge);
        walls.showEdgePreview(
          detail.edge,
          ok && (buildTool === "wall" || present),
        );
        return;
      }
    }
    walls.showEdgePreview(undefined, false);
    clearPlacement();
    hover.visible = !!c && grid.isWalkableAt(...c) && e.pointerType === "mouse";
    if (c && hover.visible) hover.position.set(c[0] + 0.5, 0.055, c[1] + 0.5);
  };
  const invalidate = (keepPlacement=false) => {
    pointAt(undefined);
    hover.visible = false;
    if(!keepPlacement||!building||!previewCell)clearPlacement();
    walls.showEdgePreview(undefined, false);
    dirty = true;
  };
  canvas.onpointerleave = () => {
    // Keep the last preview while the player uses the rotate/catalog controls.
    if(building&&previewCell){pointAt(undefined);hover.visible=false;dirty=true;}
    else invalidate();
  };

  // Furniture actions use the closest reachable free edge of the footprint.
  const actions = document.querySelector<HTMLElement>("#actions")!;
  const progress = document.querySelector<HTMLProgressElement>("#progress")!;
  const cancel = document.querySelector<HTMLButtonElement>("#cancel")!;
  let choosing: Item | undefined;
  const actionContext=document.querySelector<HTMLElement>("#action-context");
  const closeActions=document.querySelector<HTMLButtonElement>("#close-actions");
  function menuHeading(person:Person,name:string) {
    if(actionContext && !HEADLESS) actionContext.textContent=person.record.name + " · " + name;
  }
  function dismissActions(){
    choosing=undefined;
    actions.hidden=true;
    menuTarget=undefined;
    refreshUi();
  }
  if(closeActions && !HEADLESS) closeActions.onclick=dismissActions;
  if(!HEADLESS && typeof MutationObserver!=="undefined"){
    new MutationObserver(()=>{if(actionContext) actionContext.hidden=actions.hidden;if(closeActions) closeActions.hidden=actions.hidden;}).observe(actions,{attributes:true,attributeFilter:["hidden"]});
  }
  const people: Person[] = [];
  let selected: Person | undefined;
  const story = document.querySelector<HTMLDialogElement>("#story")!;
  const storyLink = document.querySelector<HTMLButtonElement>("#story-link")!;
  const decisions = new WeakMap<Person,string>();
  const socialize = document.querySelector<HTMLButtonElement>("#socialize")!;
  const socialStatus = document.querySelector<HTMLElement>("#social-status")!;
  const socialPanel = document.querySelector<HTMLDialogElement>("#social")!;
  const openSocial = socialDialog<Person>(()=>saveSoon(), select, (p, other, kind) =>
    enqueue(p, {
      type: "social",
      other,
      kind,
      label: socials[kind].label + " · " + other.record.name,
    }),
  );
  const habitsPanel = document.querySelector<HTMLDialogElement>("#habits")!;
  document.querySelector<HTMLButtonElement>("#show-habits")!.onclick = () => {
    menu.close();
    if (selected)
      showHabits(habitsPanel, selected.record, map.active, clock, saveSoon);
  };
  socialize.onclick = () => {
    showRoster(false);
    menu.close();
    if (selected)
      openSocial(
        selected,
        people.filter((p) => p !== selected),
      );
  };

  // Kayıt: ihtiyaçlar sürekli değiştiği için kısa aralıklarla yazılır.
  // Never persist a partially initialized or interrupted simulation.
  let ready = HEADLESS, failed = false, failures = 0;
  let saving: Promise<void> | undefined,
    again = false,
    resetting = false,
    saveTimer: number;
  store.onConflict = () => {
    failed = true;
    clearTimeout(saveTimer);
    debugLog("warn", "Başka sekmede daha yeni kayıt var");
    blockGame("Başka bir sekme oyunu kaydetti. İlerlemeyi korumak için bu sekme durdu. Sayfayı yenile.");
  };
  function syncInstances() {
    worldState.instances = items.map((item) => ({
      uid: item.uid,
      defId: item.data.id,
      x: item.x,
      z: item.z,
      rot: item.rot,
    }));
  }
  const world = (): WorldRecord => {
    syncInstances();
    return serializeWorld(worldState, {
      version: SAVE_VERSION,
      robot: robot?.snapshot(),
      meals: [...meals],
      wallet: structuredClone(wallet),
      journal: book,
      companionSeeded: true,
      pets: pets.map(({ data, animal }) => ({
        ...data,
        cell: animal.cell,
        memory: animal.bond.snapshot,
      })),
      strayTrust: visitor.trust,
      activities: activities(),
      camera: cam.state(),
      selected: selected?.record.id ?? 0,
      savedAt: hiddenSince ?? Date.now(),
      paused,
      clock,
      speed,
      onboarding,
      daily,
    });
  };
  async function flush() {
    if (!ready || failed || resetting || !selected || loadingEdit) return;
    if (saving) {
      again = true;
      return;
    }

    const revision = diary.revision;
    try {
      saving = store.save(
        world(),
        people.map((person) => person.record),
      );
      await saving;
      if (failures) {
        debugLog("info", "Kayıt yeniden çalışıyor", undefined, { attempts: failures, plot: map.active });
        failures = 0;
      }
      diary.saved(revision, true);
      if (store.persistent) warning.textContent = "";
    } catch (error) {
      diary.saved(revision, false);
      warning.textContent = isFailure(error, "QuotaExceededError") ? friendly.quota : friendly.save;
      debugLog("warn", "Kayıt yazılamadı", error, {
        attempts: ++failures, plot: map.active, residents: people.length, day: currentDay, items: items.length,
      });
    } finally {
      saving = undefined;
      if (again) {
        again = false;
        void flush();
      }
    }
  }
  function saveSoon() {
    if (building) {
      edits.commit(capture());
      syncButtons();
      dirty = true;
    }
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => void flush(), 400);
  }

  function handleTap(event: PointerEvent) {
    if (failed || loadingEdit || resetting) return;
    if (building) {
      if(event.pointerType==="touch"&&(buildTool==="place"||(buildTool==="move"&&buildItem))){
        const cell=pick(event);
        if(cell&&(buildTool==="place"||!findItem(event))){
          showPlacement(cell);
          if(touchConfirmKey!==previewKey){
            touchConfirmKey=previewKey;
            const note=accessText.textContent??"";
            accessNote(note+" · Aynı kareye tekrar dokun: yerleştir.",accessText.dataset.state??"");
            return;
          }
        }
      }
      loadingEdit = true;
      void buildTap(event)
        .catch((error) =>
          report("İnşaat dokunuşu başarısız", error, friendly.action),
        )
        .finally(() => (loadingEdit = false));
    } else tap(event);
  }
  let buildTap: (event: PointerEvent) => Promise<void> = async () => {};
  const cam = controls(
    renderer,
    camera,
    handleTap,
    invalidate,
    () => building && buildTool === "wall",
  );
  const modeButton = document.querySelector<HTMLButtonElement>("#walls")!;
  const modes = ["cut", "down", "up"] as const;
  let modeIndex = 0;
  modeButton.onclick = () => {
    modeIndex = (modeIndex + 1) % 3;
    const names = ["Kesit", "Alçak", "Tam"];
    modeButton.textContent = names[modeIndex];
    modeButton.title =
      "Duvar görünümü: " + names[modeIndex] + " · tıkla: " + names[(modeIndex + 1) % 3];
    dirty = true;
  };
  function syncParcelCamera() {
    cam.setParcelCenter(worldState.lotW, worldState.lotD);
  }
  let timer: number;
  function notice(message: string, ms = 1700) {
    clearTimeout(timer);
    hint.textContent = message;
    timer = setTimeout(() => (hint.textContent = instruction), ms);
  }
  let sleeping = false;
  const { syncSpeed, showClock } = timeControls({
    state: () => ({ clock, speed, paused, building, sleeping }),
    worldState,
    travel,
    setBuilding,
    change: (next, stop) => {
      last = performance.now();
      speed = next;
      paused = stop;
      saveSoon();
    },
  });
  function spawn(record: CharacterRecord): Person {
    record.career ??= readCareer();
    identify(record);
    if (people.some((p) => p.record.personKey === record.personKey)) {
      record.personKey = undefined;
      identify(record);
      record.ties = {};
    }
    const rig = character(scene, record.look);
    const [x, z] = record.cell;
    rig.actor.position.set(x + 0.5, 0.05, z + 0.5);
    const tag = nameTag(record.name);
    rig.actor.add(tag.sprite);
    const bar = actionBar();
    rig.actor.add(bar.sprite);
    return {
      record,
      rig,
      tag,
      bar,
      route: [],
      run: false,
      motion: motionState(people.length + 1),
      hold: 0,
      grace: 0,
      queue: actionQueue<Command>(),
      recent: [],
    };
  }
  const plan = document.querySelector<HTMLElement>("#plan")!;
  const steps = document.querySelector<HTMLElement>("#steps")!;
  let ticket = 0;
  function drawPlan(person: Person | undefined) {
    plan.hidden = !person?.queue.list.length;
    if (!person) return;
    steps.replaceChildren(
      ...person.queue.list.map(({ command }, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const waiting = i === 0 && person.queue.waiting;
        btn.toggleAttribute("data-wait", waiting);
        btn.textContent =
          (waiting ? (waitReasons.get(person)??"Bekliyor")+" · " : i===0&&person.queue.active ? "Sürüyor · " : i + 1 + " · ") + command.label + " ×";
        btn.setAttribute("aria-label", command.label + " sıradan çıkar");
        btn.onclick = () => {
          if (i === 0) stop(false, true);
          else {
            person.queue.remove(i);
            refreshUi();
          }
        };
        return btn;
      }),
    );
  }
  function busy(p: Person) {
    return !!(p.route.length || p.pending || p.pair || p.care);
  }
  const isWalk = (c: Command) => c.type === "walk";
  function enqueue(person: Person, ...batch: Command[]) {
    if (building || !people.includes(person)) return false;
    // The latest order wins over walks not yet done: a new walk, run or
    // interaction drops them and the resident heads straight to it.
    const kept = person.queue.list.filter((e) => !isWalk(e.command)).length;
    if (kept + batch.length > LIMIT) {
      showCatNote("Sıra dolu · En fazla " + LIMIT + " eylem");
      return false;
    }
    if (person.queue.drop(isWalk)) {
      // Finish the step underway, then start the next order from there.
      person.route = person.route.slice(0, 1);
      target.visible = false;
    }
    const idle = !person.queue.list.length;
    person.queue.append(batch, ticket);
    ticket += batch.length;
    // Direct orders take over from autonomous activities. A shared
    // interaction ordered by another player-controlled resident may finish.
    if (idle && !person.pair?.a.queue.active) {
      clearPending(person);
      person.route = person.route.slice(0, 1);
      target.visible = false;
    }
    person.grace = grace(15);
    choosing = undefined;
    actions.hidden = true;
    refreshUi();
    steps.scrollLeft = 0;
    if (!onboarding.done) {
      const patch: Partial<OnboardingState> = {};
      if (batch.some((c) => c.type === "walk" && !c.run)) patch.walk = true;
      if (batch.some((c) => c.type === "walk" && c.run)) patch.run = true;
      if (batch.some((c) => c.type === "item" || c.type === "need"))
        patch.interact = true;
      if (Object.keys(patch).length) saveOnboarding(patch);
    }
    return true;
  }
  const waitReasons=new WeakMap<Person,string>();
  function defer(p:Person,reason:string):Outcome { waitReasons.set(p,reason);return "wait"; }
  function orderIssue(p:Person, label:string, reason:string){
    const message=label+" · "+reason;
    showCatNote(p.record.name+" · "+message);
    if(p===selected)status.textContent=message;
    log(p.record.name+" · "+message);
    saveSoon();
  }
  function guestOf(c:Command|undefined){
    return c?.type==="social"?c.other:c?.type==="item"?c.guest:undefined;
  }
  function invited(p:Person){
    return people.some(other=>other!==p&&!other.queue.active&&guestOf(other.queue.list[0]?.command)===p);
  }
  // Explicit invitations take priority over optional autonomous leisure,
  // but never interrupt a manually queued activity or somebody's sleep.
  function guestReady(p:Person,b:Person):boolean {
    if(b.queue.active||b.queue.ticket<p.queue.ticket||asleep(b)||
       (b===selected&&!!choosing)||b.pair?.ordered)return false;
    if(busy(b)){
      if(b.pending||b.care||b.pair)clearPending(b);
      b.route=b.route.slice(0,1);
    }
    return !busy(b);
  }
  function execute(p: Person, c: Command): Outcome {
    waitReasons.delete(p);
    switch (c.type) {
      case "walk":
        if (occupied(p, c.goal)) return defer(p,"Hedef kare başka bir sakinde.");
        if (!move(p, c.goal)) return "skip";
        p.run = !!c.run;
        return "started";
      case "item":
        if (!items.includes(c.item)) return "skip";
        if (bedOwner(c.item) && bedOwner(c.item) !== p) return "skip";
        if (!owner.free(c.item,c.index)) return defer(p,"Eşya başka bir sakin tarafından kullanılıyor.");
        const kind=c.item.data.interactions[c.index]?.activity;
        if(kind){
          const reason=actionBlock(kind);
          if(reason){orderIssue(p,c.label,reason);return "done";}
        }
        if(shared(kind)){
          const b=c.guest;
          if(!b || b===p || !people.includes(b))return "skip";
          if(!guestReady(p,b))return defer(p,b.record.name+" · Mevcut işi veya adımı bitirmesi bekleniyor.");
          if(startActivity(p,b,c.item,c.index))return "started";
          if(people.some(other=>other.route.length))return defer(p,"Geçişteki sakinlerin yolu açması bekleniyor.");
          orderIssue(p,c.label,"İki kişi için yer yok · Eşyanın çevresini aç.");
          return "done";
        }
        if (useItem(p, c.item, c.index, undefined, true)) return "started";
        // A resident in a doorway can temporarily close a reachable route.
        return people.some(other => other !== p && other.route.length) &&
          approachCells(c.item, p.record.cell, pathCtx()).some(cell =>
            pathTo(grid, p.record.cell, cell, pathCtx()).length)
          ? defer(p,"Geçişteki sakinlerin yolu açması bekleniyor.") : "skip";
      case "need": {
        let claimed = false;
        const ok = tryActions(
          items,
          (item, a) => {
            if (c.animation && a.animation !== c.animation) return 0;
            const gain = effect(a, c.need);
            if (bedOwner(item) && bedOwner(item) !== p) return 0;
            if (gain > 0 && !owner.free(item,item.data.interactions.indexOf(a))) {
              claimed = true;
              return 0;
            }
            return gain > 0 && bedOwner(item) === p ? gain + 100 : gain;
          },
          (item, index) => useItem(p, item, index, undefined, true),
        );
        return ok ? "started" : claimed ? defer(p,"Uygun eşya meşgul.") : "skip";
      }
      case "social":
        if (!people.includes(c.other)) return "skip";
        if (c.kind === "hug" && refusesHug(c.other.record, p.record)) {
          const note =
            c.other.record.name +
            " şu an sarılmak istemiyor. Önce konuşmayı dene.";
          showCatNote(note);
          log(
            c.other.record.name +
              ", " +
              p.record.name +
              " ile sarılmak istemedi.",
          );
          saveSoon();
          return "done";
        }
        if (
          !guestReady(p,c.other)
        )
          return defer(p,c.other.record.name+" · Mevcut işi veya adımı bitirmesi bekleniyor.");
        return startSocial(p, c.other, c.kind, undefined, true)
          ? "started"
          : "skip";
      case "pet": {
        const result=startCare(p,c.pet,c.kind);
        return result==="wait"?defer(p,c.pet.data.name+" başka bir sakinle ilgileniyor."):result;
      }
    }
  }
  function runPlans() {
    // No speculative locks. A successful useItem owns the object until
    // completion or cancellation. Waiting orders are retried on active time.
    if (!people.some((p) => p.queue.list.length)) return;
    for (const p of readyOrders(people)) {
      const q = p.queue;
      const prior = q.list[0].command;
      if (!q.active && p === selected && choosing) continue;
      const waiting = q.waiting;
      const previousReason=waitReasons.get(p);
      const result = q.tick(
        simMs,
        busy(p),
        (c) => execute(p, c),
        people.some(asleep),
      );
      if (!result) continue;
      p.grace = grace(15);
      if (result === "skip") {
        let reason = waitReasons.get(p)??(
          prior.type==="walk"?"Hedef kareye yol yok.":
          prior.type==="need"?"Bu ihtiyacı karşılayacak erişilebilir, uygun eşya yok.":
          prior.type==="social"?"Diğer sakine ulaşılabilecek boş bir buluşma alanı yok.":
          prior.type==="pet"?"Evcil hayvan veya gerekli oyuncak erişilebilir değil.":"İşlem tamamlanamadı.");
        if (prior.type === "item" && !waitReasons.has(p)) {
          const item = prior.item;
          if (!items.includes(item)) reason = "Eşya artık evde değil.";
          else if (bedOwner(item) && bedOwner(item) !== p) reason = "Yatak başka bir sakine ait.";
          else if (!owner.free(item, prior.index)) reason = "Eşya meşgul.";
          else if (!spots(item, p.record.cell, pathCtx()).some(cell => pathTo(grid, p.record.cell, cell, pathCtx()).length))
            reason = item.data.model === "drumkit"
              ? "Bateri oturağına yol yok. Önünü veya yanını aç."
              : item.data.name + " için yol yok. Çevresini aç.";
          else reason = "Geçiş veya kullanım alanı dolu. Tekrar dene.";
        }
        orderIssue(p,prior.label,reason);waitReasons.delete(p);
      }
      if (p === selected && (result !== "wait" || !waiting || previousReason!==waitReasons.get(p))) refreshUi();
    }
  }
  document.querySelector<HTMLButtonElement>("#evening")!.onclick = () => {
    menu.close();
    evening();
  };
  function evening() {
    if (clock % MINUTES_PER_DAY < 20 * 60) return notice("Akşam rutini 20.00’den sonra kullanılabilir.");
    if (selected?.queue.list.some(({command:c}) => c.type === "need" ? c.animation === "sleep" : c.type === "item" && isSleep(c.item.data.interactions[c.index])) || (selected && asleep(selected)))
      return notice("Uyku zaten sırada.");
    if (selected)
      enqueue(
        selected,
        { type: "need", label: "Yemek ye", need: "hunger", animation: "eat" },
        { type: "need", label: "Yıkan", need: "hygiene", animation: "wash" },
        { type: "need", label: "Uyu", need: "energy", animation: "sleep" },
      );
  };
  document.querySelector<HTMLButtonElement>("#clear-plan")!.onclick = () =>
    stop(true);
  function refreshUi() {
    drawPlan(selected);
    const person = selected;
    socialize.disabled = people.length < 2;
    socialStatus.hidden = !person?.pair;
    if (person?.pair) showSocial(person.pair);
    if(actionContext && !HEADLESS) actionContext.hidden=actions.hidden;
    if(closeActions && !HEADLESS) closeActions.hidden=actions.hidden;
    cancel.hidden = !actions.hidden || !(
      selected?.queue.list.length ||
      person?.pair ||
      person?.pending ||
      person?.care ||
      person?.route.length
    );
    progress.hidden =
      !(person?.pending || person?.care) || person.route.length > 0;
  }
  const update = needsPanel((key) => {
    const person = selected;
    if (!person) return;
    if (building) return;
    enqueue(person, { type: "need", need: key, label: meters[key].label });
  });
  function select(person: Person) {
    if (selected === person) return;
    selected = person;
    updateStoryLink();
    person.grace = Math.max(person.grace, grace(10));
    for (const p of people) p.tag.update(p.record.name, p === person);
    update(person.record.needs, person.record.emotion);
    if (!HEADLESS) {
      // The same name may occur twice. Match the current household by index.
      if (who.options.length !== people.length)
        who.replaceChildren(...people.map((p, i) => new Option(p.record.name, String(i))));
      who.selectedIndex = people.indexOf(person);
      who.disabled = people.length < 2;
    }
    if (traitLine)
      traitLine.textContent = personalitySummary(person.record.personality);
    choosing = undefined;
    actions.hidden = true;
    status.textContent = "";
    if (person.pending) {
      const { item, index } = person.pending;
      const action = item.data.interactions[index];
      showProgress(person);
      status.textContent = item.data.name + " · " + action.action;
    }
    target.visible = false;
    marker.visible = true;
    refreshUi();
    dirty = true;
    saveSoon();
  }

  let petSerial = 0;
  function spawnPet(data: PetRecord) {
    data.petKey ??=
      "pet-" + (globalThis.crypto?.randomUUID?.() ?? Date.now() + "-" + ++petSerial);
    return {
      data,
      animal: houseCat(Math.random, data.memory, data),
      view: gingerCat(scene, data),
    };
  }
  const pets = petRecords.map(spawnPet);
  // The street cat visits the garden. It is never saved as a household pet.
  const visitor = strayCat(Math.random, saved.world?.strayTrust);
  const visitorView = gingerCat(scene, stray, false, true);
  visitorView.root.visible = false;
  // Include destinations while an animal is between tiles.
  function petCells() {
    const taken: Cell[] = [];
    for (const { animal } of pets) {
      if (animal.cell) taken.push(animal.cell);
      if (animal.next) taken.push(animal.next);
    }
    taken.push(...visitor.cells);
    return taken;
  }
  const catNotePanel = document.querySelector<HTMLElement>("#cat-note")!;
  let catTimer: number;
  function showCatNote(text: string) {
    clearTimeout(catTimer);
    catNotePanel.textContent = text;
    catTimer = setTimeout(() => (catNotePanel.textContent = ""), 3200);
  }
  const guide = guidePanel({
    onAlert: (alert) => {
      const person =
        people.find((p) => p.record.personKey === alert.personKey) ??
        people.find((p) => p.record.name === alert.name);
      if (!person) return;
      select(person);
      const { x, z } = person.rig.actor.position;
      cam.focus(x, z);
      dirty = true;
    },
  });
  function queueWork(p: Person) {
    const c = p.record.career!;
    if (
      !c.job ||
      !workingHours(clock) ||
      attendance(c, map.active, currentDay)?.tasks === 2
    )
      return "Şu anda mesai yok.";
    const task = trades[c.job];
    const booked = p.queue.list.filter(
      // The queue retires a completed command at the next simulation tick.
      ({ command: a }, i) =>
        !(i === 0 && p.queue.active && !p.pending) &&
        a.type === "item" &&
        (a.item.data.interactions[a.index]?.animation === task.animation ||
          (c.job === "edit" && a.item.data.interactions[a.index]?.animation === "read")),
    ).length;
    if (booked + (attendance(c, map.active, currentDay)?.tasks ?? 0) >= 2)
      return "Kalan işler zaten sırada.";
    return queueTask(p, task.animation, "Mesai · " + task.task, task.tool);
  }
  function queueTask(p: Person, animation: string, label: string, tool: string) {
    const from = p.record.cell;
    const ctx = pathCtx();
    for (const item of items) {
      const index = item.data.interactions.findIndex(
        (a) => a.animation === animation,
      );
      if (
        index < 0 ||
        !approachCells(item, from, ctx).some(
          (cell) => pathTo(grid, from, cell, ctx).length,
        )
      )
        continue;
      if (
        !enqueue(p, {
          type: "item",
          item,
          index,
          label,
        })
      )
        return "Sıra dolu.";
      saveSoon();
      return;
    }
    return "İnşaat modundan erişilebilir bir eşya ekle · " + tool;
  }
  function openAccount() {
    const p = selected;
    if (!p || building || loadingEdit || document.querySelector("dialog[open]"))
      return;
    menu.close();
    showRoster(false);
    showEconomy(
      account,
      p.record.name,
      p.record.career!,
      wallet,
      map.active,
      clock,
      people.length,
      () => queueWork(p),
      () => {
        renderCash();
        saveSoon();
      },
    );
  }
  cash.onclick = openAccount;
  document.querySelector<HTMLElement>("#show-account")!.onclick = openAccount;
  function openPhone(screen:"home"|"music"|"market"="home",work?:Work) {
    if (!selected || building || loadingEdit || resetting || document.querySelector("dialog[open]")) return;
    menu.close();
    showRoster(false);
    actions.hidden=true;
    choosing=undefined;
    device.open(selected.record,wallet,currentDay,message=>{
      log(message);
      syncCollection();
      renderCash();
      saveSoon();
    },screen,work);
  }
  document.querySelector<HTMLElement>("#show-mobile")!.onclick=()=>openPhone();
  document.addEventListener("keydown",event=>{
    if(typeof event.key !== "string") return;
    if(event.key.toLowerCase()==="p"&&!event.repeat&&!event.ctrlKey&&!event.metaKey&&!event.altKey)openPhone();
  });
  function syncCollection() {
    const works = people.flatMap(p => p.record.works ?? []);
    // Keep frame links live through build undo/redo. Only discard missing
    // frames on exit or on reload. Furniture never owns the artwork.
    if (!building) {
      const free = new Set(items.filter(i => i.data.id === "painting").map(i => i.uid));
      for (const w of works) if (w.frame && !free.delete(w.frame)) w.frame = undefined;
    }
    device.sync();
    if (!HEADLESS) syncArt(items, works);
    dirty = true;
  }
  document.querySelector<HTMLElement>("#show-collection")!.onclick = () => {
    if (!selected || building || loadingEdit || resetting || document.querySelector("dialog[open]")) return;
    menu.close();
    showRoster(false);
    const artist = selected;
    openCollection(gallery, artist.record, people.map(p => p.record),
      items.filter(i => i.data.id === "painting"),
      work=>{gallery.close();openPhone("market",work)},
      kind => kind === "paint"
        ? queueTask(artist, kind, "Resim yap", "Tuval")
        : queueTask(artist, kind, "Öykü yaz", "Kitaplık"),
      message => {
        if (message) log(message);
        syncCollection();
        renderCash();
        saveSoon();
      });
  };
  function updateStoryLink() {
    const wish = selected?.record.wish;
    storyLink.hidden = !onboarding.done || !selected;
    storyLink.textContent =
      (selected?.record.name ?? "") +
      " · " +
      (wish ? (wish.done ? "✓ " : "") + wish.label : "Bugün") +
      " ›";
  }
  function wishOptions(p: Person) {
    const from = p.record.cell;
    const ctx = pathCtx();
    // One flood fill per resident, independent of the number of objects.
    const id = ([x, z]: Cell) => x + z * ctx.lotW;
    const seen = new Set([id(from)]);
    const cells = [from];
    for (const cell of cells)
      for (const next of neighbors(cell, ctx, grid)) {
        if (seen.has(id(next))) continue;
        seen.add(id(next));
        cells.push(next);
      }
    const reachable = (cell: Cell) => seen.has(id(cell));
    return candidates(
      p.record,
      people.map((x) => x.record),
      items,
      pets.map((x) => x.data),
      map.active,
      currentDay,
    ).filter(({ target: t }) => {
      if (t.type === "item")
        return approachCells(t.item, from, ctx).some(reachable);
      if (t.type === "social") return reachable(t.other.cell);
      const cell = pets.find((x) => x.data === t.pet)?.animal.cell;
      return !!cell && reachable(cell);
    });
  }
  function planStories() {
    for (const p of people)
      planWish(p.record, wishOptions(p), map.active, currentDay);
    updateStoryLink();
  }
  function creditWish(p: Person, key?: string) {
    if (!fulfill(p.record, key, map.active, currentDay)) return;
    apply(p.record.needs, { fun: 5 });
    const message =
      p.record.name + " bugün istediğini yaptı · " + p.record.wish!.label;
    log(message);
    showCatNote(message);
    updateStoryLink();
  }
  function queueWish(p: Person) {
    const w = p.record.wish;
    const t = wishOptions(p).find((o) => o.key === w?.key)?.target;
    if (!t || !w || w.done) return "Bu istek artık geçerli değil.";
    const label = w.label;
    let command: Command;
    if (t.type === "social") {
      const other = people.find((x) => x.record === t.other)!;
      command = { type: "social", kind: t.kind, other, label };
    } else if (t.type === "pet") {
      command = {
        type: "pet",
        kind: "pet",
        pet: pets.find((x) => x.data === t.pet)!,
        label,
      };
    } else command = { ...t, label };
    if (
      p.queue.list.some(({ command: c }) => {
        if (c.type === "social" && command.type === "social")
          return c.other === command.other && c.kind === command.kind;
        if (c.type === "item" && command.type === "item")
          return c.item === command.item && c.index === command.index;
        return (
          c.type === "pet" && command.type === "pet" && c.pet === command.pet
        );
      })
    )
      return "Bu istek zaten sırada.";
    if (!enqueue(p, command)) return "Sırada yer açmalısın.";
    saveSoon();
  }
  function openStory() {
    const p = selected;
    if (!p || building) return;
    menu.close();
    showRoster(false);
    planStories();
    const memories: string[] = [];
    for (const h of p.record.habits ?? []) {
      if (h.home !== map.active || h.count < 2 || !h.key.startsWith('["item",'))
        continue;
      const present = items.some((i) =>
        i.data.interactions.some((_, j) => itemActivity(i, j)?.key === h.key),
      );
      memories.push(
        h.label +
          " · " +
          periods[h.period] +
          " · " +
          (present
            ? "Bunu " + h.count + " gün üst üste yaptım."
            : "O eşya artık burada yok."),
      );
      if (memories.length === 3) break;
    }
    for (const { animal } of pets)
      if ((animal.bond.snapshot?.naps ?? 0) >= 2)
        memories.push(animal.bond.description);
    showStory(
      story,
      p.record,
      decisions.get(p) ?? "Bu oturumda henüz bir karar vermedi.",
      memories,
      () => queueWish(p),
      saveSoon,
    );
  }
  storyLink.onclick = openStory;
  document.querySelector<HTMLButtonElement>("#show-story")!.onclick = openStory;
  function refreshGuide() {
    updateStoryLink();
    guide.render({ onboarding, people: people.length, daily, day: currentDay });
    const step = onboarding.done
      ? "done"
      : onboardingStep(onboarding, people.length);
    const pulse = !building && step === "switch";
    focusMenu?.classList?.toggle?.("guide-pulse", pulse);
  }
  function saveOnboarding(patch: Partial<OnboardingState>) {
    if (onboarding.done) return;
    const next = { ...onboarding, ...patch };
    if (onboardingDone(next, people.length)) {
      onboarding = {
        walk: true,
        run: true,
        interact: true,
        switched: true,
        done: true,
      };
      showCatNote("İlk adımlar tamam! Bugünün hedefi seni bekliyor.");
      log("İlk adımlar tamamlandı.");
    } else onboarding = next;
    refreshGuide();
    saveSoon();
  }
  const criticalAlerts = new Set<string>();
  function checkCriticals() {
    const alerts: GuideAlert[] = [];
    for (const p of people) {
      for (const k of criticalKeys(p.record.needs)) {
        const id = (p.record.personKey ?? p.record.name) + ":" + k;
        alerts.push({
          id,
          personKey: p.record.personKey,
          name: p.record.name,
          need: k,
          text: "⚠ " + p.record.name + " · " + meters[k].label + " kritik",
        });
        if (!criticalAlerts.has(id)) {
          criticalAlerts.add(id);
          showCatNote(
            "⚠ " + p.record.name + " · " + meters[k].label + " kritik!",
          );
          log(
            p.record.name +
              " · " +
              meters[k].label +
              " kritik seviyeye düştü.",
          );
          saveSoon();
        }
      }
    }
    for (const id of [...criticalAlerts])
      if (!alerts.some((a) => a.id === id)) criticalAlerts.delete(id);
    guide.alerts(alerts);
  }
  function finishDay(ended: number, next: number) {
    const moments = book.events
      .filter(
        (e) =>
          Math.floor(e.minute / MINUTES_PER_DAY) === ended &&
          !e.routine && !e.text.includes("bugün istediğini yaptı"),
      )
      .slice(-2)
      .map((e) => e.text);
    const closeDay = (text: string) =>
      recordMoment(book, next * MINUTES_PER_DAY - 1, text);
    const critical: { name: string; needs: Need[] }[] = [];
    for (const p of people) {
      const lacks = criticalKeys(p.record.needs);
      if (!lacks.length) continue;
      critical.push({ name: p.record.name, needs: lacks });
      // Walking and optional actions already carry the fatigue cost.
      closeDay(
        p.record.name +
          " günü kritik ihtiyaçla kapattı: " +
          lacks.map((k) => meters[k].label).join(", ") +
          ".",
      );
    }
    const charge = settle(wallet, ended, people.length);
    if (charge !== undefined) {
      renderCash();
      closeDay(
        "Ev giderleri · " +
          money(charge) +
          " · Bakiye " +
          money(wallet.balance),
      );
    }
    const stories = people.flatMap(({ record: p }) =>
      p.wish
        ? [
            {
              done: p.wish.done,
              text:
                p.name +
                (p.wish.done ? " · Gerçekleşti · " : " · Aklında kaldı · ") +
                p.wish.label,
            },
          ]
        : [],
    );
    guide.summary({
      day: ended,
      daily: readDaily(daily, ended),
      critical,
      stories,
      moments,
      residents: people.length,
    });
    closeDay("Gün " + (ended + 1) + " bitti.");
    daily = emptyDaily(next);
    currentDay = next;
    planStories();
    refreshGuide();
    saveSoon();
  }
  // Cats napping on a sofa where someone sleeps. See tickNaps.
  type Nap = { pet: PetEntry; sleeper: Person; item: Item; lap: boolean };
  const naps: Nap[] = [];
  let rider: PetEntry | undefined;
  let rideUntil = 0, nextRide = 0, nextHair = 90;
  function endRide() {
    rider?.animal.dismount();
    rider = undefined;
  }
  function settlePets(initial = false) {
    endRide();
    naps.length = 0;
    visitor.reset();
    visitorView.root.visible = false;
    const reserved: Cell[] = [];
    for (const { animal, view, data } of pets) {
      if (!building)
        animal.reset(
          initial ? data.cell : animal.cell,
          grid,
          pathCtx(),
          people,
          items,
          reserved,
        );
      if (animal.cell) reserved.push(animal.cell);
      view.root.visible = !!animal.cell && !building;
    }
  }
  const adoption = petCreator((data) => {
    if (pets.length >= MAX_PETS) return "Evde yer kalmadı.";
    if (
      pets.some(
        (p) =>
          p.data.name.toLocaleLowerCase("tr") ===
          data.name.toLocaleLowerCase("tr"),
      )
    )
      return "Bu isim evde kullanılıyor.";
    const p = spawnPet(data);
    p.animal.reset(undefined, grid, pathCtx(), people, items, petCells());
    if (!p.animal.cell) {
      p.view.dispose();
      return "Evde boş bir kare gerekli.";
    }
    pets.push(p);
    if (roster && !roster.hidden) showRoster(true);
    planStories();
    dirty = true;
    saveSoon();
    log(data.name + " eve geldi!");
    showCatNote(data.name + " eve geldi!");
    return undefined;
  });
  const taken: Cell[] = [];
  for (const record of records) {
    const [x, z] = record.cell;
    const free =
      grid.isWalkableAt(x, z) && !taken.some(([a, b]) => a === x && b === z);
    record.cell = free
      ? record.cell
      : (freeCell(
          (a, b) => grid.isWalkableAt(a, b),
          taken,
          worldState.lotW,
          worldState.lotD,
        ) ?? [0, 0]);
    taken.push(record.cell);
    people.push(spawn(record));
  }
  const extra = companion(
    people.map((p) => p.record),
    saved.world?.companionSeeded === true || fresh,
    grid,
    pathCtx(),
    pets[0]?.data.cell,
  );
  if (extra) {
    const newcomer = spawn(extra);
    newcomer.grace = grace(15);
    people.push(newcomer);
  }
  robot?.layout(grid, pathCtx(), worldState.garden, people.map(p => p.record));
  settlePets(true);
  select(
    people.find((p) => p.record.id === saved.world?.selected) ?? people[0],
  );

  // Kanepede iki oturma yeri var. Diğer kullanımlar tek kişilik.
  const owner = reservations<Person>();
  function bedOwner(item: Item) {
    return item.data.model === "bed" ? people.find(x => x.record.bedUid === item.uid) : undefined;
  }
  function unavailable(item: Item, person: Person, index: number) {
    const assigned = bedOwner(item);
    return !!(assigned && assigned !== person) || !owner.free(item,index);
  }
  function assignBed(person: Person, item: Item) {
    const previous = bedOwner(item);
    if (previous) previous.record.bedUid = undefined;
    person.record.bedUid = item.uid;
    saveSoon();
  }

  let lastPet = -Infinity;
  const { think, reservedFor, occupied, socialRoute } = autonomy<Person, Item>({
    people,
    items,
    grid: () => grid,
    ctx: pathCtx,
    clock: () => clock,
    reserved: (person) =>
      realMs < person.grace || invited(person) || (person === selected && !!choosing),
    taken: unavailable,
    preferred: (item, p) => bedOwner(item) === p,
    useItem,
    socialize: startSocial,
    routine: tryRoutine,
    explain:(p,reason)=>decisions.set(p,reason),
    idle: petNearby,
  });
  function practice(p: Person, started: number, activity: ReturnType<typeof itemActivity>) {
    const habit = learn(p.record, map.active, started, activity);
    if (!habit) return;
    const text = p.record.name + " yeni bir alışkanlık edindi. " +
      periods[habit.period] + " · " + habit.label;
    log(text);
    showCatNote(text);
  }
  // Limit retries when a favourite is occupied or the player cancelled.
  const nextRoutine = new WeakMap<Person, number>();
  function tryRoutine(p: Person) {
    if (clock < (nextRoutine.get(p) ?? 0)) return false;
    const options = due(p.record, map.active, clock);
    if (!options.length) return false;
    nextRoutine.set(p, clock + 15);
    function started(label: string) {
      decisions.set(p,"Alışkanlık · "+label);
      if (p === selected) showCatNote("Günlük rutin · " + label);
      return true;
    }
    for (const habit of options) {
      for (const item of items) {
        const i = item.data.interactions.findIndex((_, index) =>
          itemActivity(item, index)?.key === habit.key);
        if (i >= 0 && useItem(p, item, i)) return started(habit.label);
      }
      for (const pet of pets) {
        if (tending.has(pet) || !pet.animal.cell) continue;
        for (const kind of ["pet", "scratch", "play"] as const) {
          if (petActivity(pet.data, kind).key !== habit.key) continue;
          if (startCare(p, pet, kind) === "started") return started(habit.label);
        }
      }
    }
    return false;
  }
  // Reserve portions only for active meals. Cancelling a walk never spends food.
  function mealReason(kind:import("./catalog").Activity){
    let reserved=0, cooking=0;
    for(const p of people){
      const slot=p.pending??(p.pair?.a===p?p.pair.activity:undefined);
      const k=slot?.item.data.interactions[slot.index]?.activity;
      reserved+=portions(k);
      if(k&&recipes[k])cooking+=2;
    }
    return mealBlockReason(kind,meals.length,cooking,reserved);
  }
  function actionBlock(kind:import("./catalog").Activity){
    return requiresDark(kind)&&!darkSky(clock)
      ?"Yıldızlar için geceyi bekle · 20.00–06.00":mealReason(kind);
  }
  // Menu decisions use the same capacity/reservation rules as the queue.
  function updateCookingChoices(){
    if(!choosing || actions.hidden)return;
    for(const button of actions.querySelectorAll<HTMLButtonElement>("button[data-dynamic-action]")){
      const index=Number(button.dataset.dynamicAction);
      const action=choosing.data.interactions[index],kind=action?.activity;
      if(!kind)continue;
      const reason=actionBlock(kind);
      const label=button.querySelector(".action-label");
      const text=action.action+" · "+action.duration+" sn"+
        (recipes[kind]?" · 2 porsiyon · "+meals.length+"/"+PANTRY_LIMIT:portions(kind)?" · "+meals.length+" porsiyon hazır":"")+
        (reason?" · "+reason.split(" · ")[0]:"")+(shared(kind)?" · 2 kişi ›":"");
      if(label&&label.textContent!==text)label.textContent=text;
      const assigned=bedOwner(choosing);
      button.disabled=!!reason||!!assigned&&assigned!==selected;
      button.title=reason??"";
    }
  }
  function startActivity(a:Person,b:Person,item:Item,index:number){
    if(a===b||busy(a)||busy(b)||owner.has(item))return false;
    const ga=reservedFor(a),gb=reservedFor(b);
    // Either participant can leave a doorway while the other follows.
    let paths=routesFor(item,a.record.cell,b.record.cell,ga,gb,pathCtx());
    if(!paths){
      ga.setWalkableAt(...b.record.cell,true);gb.setWalkableAt(...a.record.cell,true);
      paths=routesFor(item,a.record.cell,b.record.cell,ga,gb,pathCtx());
    }
    if(!paths)return false;
    const action=item.data.interactions[index];
    owner.set(item,a);owner.set(item,b);
    a.jointWait={}; b.jointWait={};
    a.route=paths[0].slice(1);b.route=paths[1].slice(1);
    const bubble=socialBubble("talk");
    scene.add(bubble);
    a.pair=b.pair={a,b,bubble,event:{kind:"talk",remaining:action.duration},ordered:true,activity:{item,index}};
    dirty=true;
    return true;
  }
  function finishActivity(pair:Pair){
    const {item,index}=pair.activity!;
    const action=item.data.interactions[index],kind=action.activity!;
    const a=pair.a.record,b=pair.b.record;
    apply(a.needs,action); apply(b.needs,action);
    const names=a.name+" ve "+b.name;
    const meal=meals.splice(0,portions(kind));
    const message=kind==="chess"?finishGame(a,b,Math.random()):
      kind==="dance"?a.name+" gitar çaldı, "+b.name+" dans etti.":
      kind==="breakfast"?names+" birlikte kahvaltı etti.":
      milestoneSharedNotes[kind]?names+" "+milestoneSharedNotes[kind]+".":
      sharedLeisureNotes[kind]?names+" "+sharedLeisureNotes[kind]+".":
      (kind==="photo-portrait"||kind==="tavla-match"||kind==="pong-match")?playroomResult(kind,a.name,b.name,kind==="photo-portrait"?0:Math.random())!:
      names+" sofrayı paylaştı · "+[...new Set(meal)].join(", ")+".";
    const milestone=rememberEncounter(a,b,"talk",clock,plot.name,action.action);
    reactTogether(a,b,"talk");
    log(message); if(milestone)log(milestone);
    daily=markRaised({...daily,social:daily.social+1},keys.filter(k=>effect(action,k)>0));
    refreshGuide();showCatNote(message);
    if(selected===pair.a||selected===pair.b){
      update(selected.record.needs,selected.record.emotion);
      status.textContent="✓ "+action.action;
    }
    saveSoon();
  }
  function showSocial(pair: Pair) {
    const { a, b, event } = pair;
    const text =
      a.route.length || b.route.length
        ? "Buluşuyorlar…"
        : (pair.activity ? pair.activity.item.data.interactions[pair.activity.index].action : socials[event.kind].verb) + " · " + Math.ceil(event.remaining) + " sn";
    if (socialStatus.textContent !== text) socialStatus.textContent = text;
  }
  function startSocial(
    a: Person,
    b: Person,
    kind: Social,
    planned?: Cell[],
    ordered = false,
  ) {
    if (
      building ||
      a === b ||
      a.pair ||
      b.pair ||
      !people.includes(a) ||
      !people.includes(b)
    )
      return false;
    const path = planned ?? socialRoute(a, b);
    if (!path) return false;
    clearPending(a);
    clearPending(b);
    a.route = a.route.length ? path : path.slice(1);
    b.route = b.route.slice(0, 1);
    const bubble = socialBubble(kind);
    scene.add(bubble);
    a.pair = b.pair = { a, b, event: encounter(kind), bubble, ordered };
    if(ordered){a.jointWait={};b.jointWait={};}
    if (selected === a || selected === b) {
      choosing = undefined;
      actions.hidden = true;
      target.visible = false;
      status.textContent = "";
    }
    refreshUi();
    dirty = true;
    return true;
  }
  function endSocial(pair: Pair, completed = false) {
    scene.remove(pair.bubble);
    if(pair.activity){
      owner.delete(pair.activity.item);
      pair.activity.item.parts.play?.(0);
    }
    for (const p of [pair.a, pair.b]) {
      p.tag.sprite.position.y = 2.66;
      if (completed) remember(p.recent, "social:" + pair.event.kind, simMs);
      p.jointWait=undefined;
      p.pair = undefined;
      p.route = p.route.slice(0, 1);
      if (completed) p.hold = simMs + 6000;
      else p.grace = grace(15);
      resetPose(p.rig);
    }
    if (completed && pair.activity) finishActivity(pair);
    else if (completed) {
      const milestone = rememberEncounter(
        pair.a.record,
        pair.b.record,
        pair.event.kind,
        clock,
        plot.name,
      );
      reactTogether(pair.a.record, pair.b.record, pair.event.kind);
      const ending = {
        share: "dertleşti",
        praise: "birbirine iltifat etti",
        talk: "sohbet etti",
        hug: "birbirine sarıldı",
        joke: "şakalaştı",
        argue: "tartıştı",
      }[pair.event.kind];
      log(
        pair.a.record.name + " ve " + pair.b.record.name + " " + ending + ".",
      );
      if (milestone) log(milestone);
      if (pair.ordered) {
        creditWish(pair.a,socialKey(pair.b.record,pair.event.kind));
        creditWish(pair.b,socialKey(pair.a.record,pair.event.kind));
        const gainsA = socialGains(pair.event.kind, pair.a.record);
        const gainsB = socialGains(pair.event.kind, pair.b.record);
        const raised = keys.filter(
          (k) => effect(gainsA, k) > 0 || effect(gainsB, k) > 0,
        );
        daily = markRaised(
          { ...daily, social: daily.social + 1 },
          raised,
        );
        refreshGuide();
      }
      if (selected === pair.a || selected === pair.b) {
        status.textContent = "✓ " + socials[pair.event.kind].label;
        update(selected.record.needs, selected.record.emotion);
      }
      saveSoon();
    }
    refreshUi();
    dirty = true;
  }
  function tickSocial(pair: Pair, dt: number) {
    const { a, b, event } = pair;
    if (a.route.length || b.route.length) return;
    if(pair.activity){
      const {item,index}=pair.activity;
      const action=item.data.interactions[index],kind=action.activity!;
      event.remaining-=dt;
      if(event.remaining<=0)return endSocial(pair,true);
      const t=action.duration-event.remaining;
      sharedActivityPose(a.rig,b.rig,item,kind,t,action.duration);
      if(kind==="dance"){
        const left=a.rig.actor,right=b.rig.actor;
        left.rotation.y=Math.atan2(right.position.x-left.position.x,right.position.z-left.position.z);
        strum(t,dt);
      }
      if(pianoActivity(kind)||vinylActivity(kind)) keyTone(t,dt,kind);
      if(selected?.pair===pair)showSocial(pair);
      dirty=true;
      return;
    }
    if (
      !canCross(
        a.record.cell,
        b.record.cell,
        worldState.lotW,
        worldState.lotD,
        worldState.structure,
      )
    ) {
      endSocial(pair);
      if(pair.ordered)orderIssue(a,socials[event.kind].label,"Buluşma alanı kapandı.");
      return;
    }
    if (advanceSocial(event, a.record, b.record, dt)) {
      endSocial(pair, true);
      return;
    }
    animatePair(a, b, event, pair.bubble, camera);
    if (selected?.pair === pair) showSocial(pair);
    dirty = true;
  }
  // The ginger cat's favourite place is the sofa. Now and then, while someone
  // sleeps there, it climbs on top of the sleeper or curls up in a corner.
  let napCheck = 20000;
  const napPoint = new THREE.Vector3();
  const sofaOf = (p: Person) =>
    asleep(p) && p.pending!.item.data.model === "sofa"
      ? p.pending!.item
      : undefined;
  function napSpot({ sleeper, item, lap }: Omit<Nap, "pet">) {
    const heading = (item.rot * Math.PI) / 2;
    if (lap) {
      sleeper.rig.actor.updateWorldMatrix(true, true);
      sleeper.rig.spine.getWorldPosition(napPoint);
      return { x: napPoint.x, y: napPoint.y + 0.16, z: napPoint.z, heading };
    }
    // The cushion at the sleeper's feet, beside the armrest.
    item.model.updateWorldMatrix(true, false);
    item.model.localToWorld(napPoint.set(1.42, 1.08, 0.22));
    return { x: napPoint.x, y: napPoint.y, z: napPoint.z, heading };
  }
  function tickNaps() {
    for (const nap of [...naps]) {
      const { animal } = nap.pet;
      const over =
        !pets.some((p) => p === nap.pet) ||
        !people.includes(nap.sleeper) ||
        sofaOf(nap.sleeper) !== nap.item;
      if (over) animal.leaveNest();
      else animal.nestAt(napSpot(nap));
      if (!animal.nesting) naps.splice(naps.indexOf(nap), 1);
    }
    if (simMs < napCheck) return;
    napCheck = simMs + (20 + Math.random() * 40) * 1000;
    const sleepers = people.filter((p) => {
      const sofa = sofaOf(p);
      return sofa && !naps.some((n) => n.item === sofa);
    });
    if (!sleepers.length || Math.random() > 0.5) return;
    const pet = pets.find(
      (entry) =>
        !tending.has(entry) &&
        entry.data.breed === "cat" &&
        entry.data.coat === "ginger" &&
        !!entry.animal.cell &&
        !entry.animal.nesting &&
        !entry.animal.attended &&
        !entry.animal.walking &&
        !naps.some((n) => n.pet.animal === entry.animal),
    );
    if (!pet) return;
    const from = pet.animal.cell!;
    const sleeper = sleepers[Math.floor(Math.random() * sleepers.length)];
    const nap = { pet, sleeper, item: sofaOf(sleeper)!, lap: Math.random() < 0.5 };
    const spot = napSpot(nap);
    const taken = new Set(
      [
        ...people.flatMap((p) => [p.record.cell, ...p.route]),
        ...petCells(),
      ].map((c) => c.join()),
    );
    const here = from.join();
    const beside = approachCells(nap.item, from, pathCtx())
      .filter(
        (c) =>
          grid.isWalkableAt(...c) && (c.join() === here || !taken.has(c.join())),
      )
      .sort(
        (a, b) =>
          Math.hypot(a[0] + 0.5 - spot.x, a[1] + 0.5 - spot.z) -
          Math.hypot(b[0] + 0.5 - spot.x, b[1] + 0.5 - spot.z),
      );
    for (const cell of beside) {
      const path =
        cell.join() === here ? [from] : pathTo(grid, from, cell, pathCtx());
      if (!path.length) continue;
      const name = pet.data.name,
        who = sleeper.record.name;
      const text = nap.lap
        ? name + ", " + who + " uyurken üstüne çıkıp kıvrıldı."
        : name + ", " + who + " uyurken kanepenin köşesine kıvrıldı.";
      const stay = (nap.lap ? 40 : 60) + Math.random() * (nap.lap ? 40 : 60);
      if (pet.animal.nestle(path.slice(1), spot, stay, text)) naps.push(nap);
      return;
    }
  }
  // Care for household pets. Only one resident tends a pet at a time.
  const tending = new Map<PetEntry, Person>();
  function careReach(pet: PetEntry, from: Cell) {
    const cell = pet.animal.cell;
    if (!cell) return;
    return careSpot(
      cell,
      from,
      (c) =>
        c[0] >= 0 &&
        c[1] >= 0 &&
        c[0] < worldState.lotW &&
        c[1] < worldState.lotD &&
        grid.isWalkableAt(...c),
      (a, b) =>
        canCross(a, b, worldState.lotW, worldState.lotD, worldState.structure),
    );
  }
  const canYarn=(pet:PetEntry)=>pet.data.breed==="cat" && items.some(i=>i.data.id==="yarnbasket");
  const canDogBall=(pet:PetEntry)=>pet.data.breed!=="cat" && items.some(i=>i.data.id==="dogtoybox");
  function startCare(p: Person, pet: PetEntry, kind: CareKind): Outcome {
    if(kind==="yarn"&&!canYarn(pet))return "skip";
    if(kind==="dog-ball"&&!canDogBall(pet))return "skip";
    if (rider === pet) endRide();
    if (!pets.some((e) => e === pet) || !pet.animal.cell) return "skip";
    const other = tending.get(pet);
    if (other && other !== p) return "wait";
    const from = p.route[0] || p.record.cell;
    const spot = careReach(pet, from);
    if (!spot || !move(p, spot)) return "skip";
    clearPending(p);
    if(kind==="yarn")p.rig.ensureYarn();
    if(kind==="dog-ball")p.rig.ensureDogToy();
    p.care = { pet, kind, elapsed: 0, tries: 0 };
    tending.set(pet, p);
    const pos = p.rig.actor.position;
    pet.animal.attend(pos.x, pos.z, careKinds[kind].play);
    if (p === selected) {
      choosing = undefined;
      actions.hidden = true;
      status.textContent = careLabel(kind) + " · " + pet.data.name + " …";
      refreshUi();
    }
    dirty = true;
    return "started";
  }
  function endCare(p: Person, completed: boolean) {
    const care = p.care;
    if (!care) return;
    p.care = undefined;
    if (tending.get(care.pet) === p) tending.delete(care.pet);
    resetPose(p.rig);
    dirty = true;
    if (completed) {
      const { pet, kind } = care;
      apply(p.record.needs, careKinds[kind].gains);
      pet.data.bond = addBond(pet.data.bond, kind);
      practice(p, clock - care.elapsed, petActivity(pet.data, kind));
      reactToPet(p.record, pet.data.name, careKinds[kind].play);
      pet.animal.pet();
      remember(p.recent, "pet:" + kind, simMs);
      p.hold = simMs + 6000;
      if(p.queue.active)creditWish(p,petKey(pet.data));
      log(careSentence(p.record.name, pet.data.name, kind));
      showCatNote(pet.data.name + " · Bağ: " + bondLabel(pet.data.bond));
      if (p === selected) {
        status.textContent = "✓ " + careKinds[kind].label;
        update(p.record.needs, p.record.emotion);
      }
      saveSoon();
    } else p.grace = grace(15);
    if (p === selected) refreshUi();
  }
  function tickCare(p: Person, dt: number) {
    const care = p.care!;
    const { animal } = care.pet;
    const pos = p.rig.actor.position;
    if (!pets.some((e) => e === care.pet) || !animal.cell) {
      endCare(p,false);
      if(p.queue.active)orderIssue(p,careLabel(care.kind),"Evcil hayvan artık erişilebilir değil.");
      return;
    }
    animal.attend(pos.x, pos.z, careKinds[care.kind].play);
    if (p.route.length) return;
    // The pet may have finished a step while the resident walked over.
    const cell = animal.cell;
    const beside =
      Math.abs(cell[0] - p.record.cell[0]) + Math.abs(cell[1] - p.record.cell[1]) === 1 &&
      canCross(p.record.cell, cell, worldState.lotW, worldState.lotD, worldState.structure);
    if (!beside) {
      const spot = care.tries < 2 && careReach(care.pet, p.record.cell);
      care.tries++;
      if (!spot || !move(p, spot)) {
        endCare(p,false);
        if(p.queue.active)orderIssue(p,careLabel(care.kind),"Evcil hayvanın yanına yol yok.");
      }
      return;
    }
    if (animal.walking) return;
    care.elapsed += dt;
    const { duration } = careKinds[care.kind];
    const left = duration - care.elapsed;
    carePose(p.rig, animal.pose, care.kind, care.elapsed, Math.max(0, left));
    if (p === selected) {
      progress.hidden = false;
      progress.max = duration;
      progress.value = care.elapsed;
      const text =
        careKinds[care.kind].label + " · " + care.pet.data.name + " · " +
        Math.ceil(Math.max(0, left)) + " sn";
      if (status.textContent !== text) status.textContent = text;
    }
    dirty = true;
    if (left <= 0) endCare(p, true);
  }
  function showCareChoices(person: Person, pet: PetEntry) {
    choosing = undefined;
    menuTarget = pets.find((p) => p === pet)?.view.root;
    actions.replaceChildren();
    actions.hidden = false;
    menuHeading(person,pet.data.name + " · Bağ: " + bondLabel(pet.data.bond));
    status.textContent =
      pet.data.name + " · Bağ: " + bondLabel(pet.data.bond);
    for (const kind of canYarn(pet) ? [...careOrder, "yarn" as const] : canDogBall(pet) ? [...careOrder,"dog-ball" as const] : careOrder) {
      const choice = document.createElement("button");
      choice.textContent = careLabel(kind);
      choice.title = careSummary(kind);
      if(!HEADLESS){const detail=document.createElement("small");detail.textContent=choice.title;choice.append(detail);}
      choice.onclick = () => {
        actions.hidden = true;
        enqueue(person, {
          type: "pet",
          pet,
          kind,
          label: careKinds[kind].label + " · " + pet.data.name,
        });
      };
      actions.append(choice);
    }
    const leave = document.createElement("button");
    leave.textContent = "Evden çıkar";
    leave.className = "danger";
    leave.title = pet.data.name + " evden ayrılır";
    leave.onclick = async () => {
      actions.hidden = true;
      if (
        await confirmDialog(
          pet.data.name + " evden çıkarılsın mı?",
          pet.data.name +
            " ve bağı kalıcı olarak silinir. Bu işlem geri alınamaz.",
          "Çıkar",
        )
      )
        removePet(pet);
    };
    actions.append(leave);
    showCatNote(
      pet.animal.bond.description + " · " + temperaments[pet.data.temper],
    );
    refreshUi();
  }
  // End care in progress and drop orders for this pet before it is saved,
  // so a reload cannot point them at another pet with the same name.
  function removePet(pet: PetEntry) {
    if (rider === pet) endRide();
    const i = pets.findIndex((p) => p === pet);
    if (i < 0) return;
    for (const person of people) {
      if (person.care?.pet === pet) endCare(person, false);
      for (let j = person.queue.list.length - 1; j >= 0; j--) {
        const c = person.queue.list[j].command;
        if (c.type === "pet" && c.pet === pet) person.queue.remove(j);
      }
    }
    const [entry] = pets.splice(i, 1);
    if (roster && !roster.hidden) showRoster(true);
    tending.delete(pet);
    planStories();
    entry.view.dispose();
    if (menuTarget === entry.view.root) menuTarget = undefined;
    dirty = true;
    void flush();
    notice(pet.data.name + " evden ayrıldı.");
  }
  function petNearby(person: Person, now: number) {
    if (person.record.personality.leisure !== "care" || now - lastPet < 30000)
      return;
    const nearby = pets.find(
      ({ animal }) =>
        animal.cell &&
        !animal.walking &&
        canCross(
          person.record.cell,
          animal.cell,
          worldState.lotW,
          worldState.lotD,
          worldState.structure,
        ),
    );
    if (!nearby) return;
    decisions.set(person,"Hayvan sevgisi · "+nearby.data.name+" yakındaydı.");
    const cat = nearby.animal;
    const pos = person.rig.actor.position;
    person.rig.actor.rotation.y = Math.atan2(
      cat.pose.x - pos.x,
      cat.pose.z - pos.z,
    );
    cat.pet();
    log(
      person.record.name +
        " ve " +
        nearby.data.name +
        " birlikte vakit geçirdi.",
    );
    lastPet = now;
    dirty = true;
    notice(
      person.record.name +
        " ve " +
        nearby.data.name +
        " birlikte vakit geçirdi.",
    );
  }

  // Saved so that a reload continues the running action and the plan.
  const stampOf = (p: Person) => p.record.createdAt;
  function byStamp(value: number) {
    const found = people.filter((p) => stampOf(p) === value);
    return found.length === 1 ? found[0] : undefined;
  }
  const petOf = (name: string) => pets.find((p) => p.data.name === name);
  function saveOrder(c: Command): SavedOrder | undefined {
    switch (c.type) {
      case "need":
        return { type: "need", label: c.label, need: c.need, animation: c.animation };
      case "item":
        return { type: "item", label: c.label, uid: c.item.uid, index: c.index, ...(c.guest && {guest:stampOf(c.guest)}) };
      case "walk":
        return {
          type: "walk",
          label: c.label,
          goal: [...c.goal],
          ...(c.run && { run: true }),
        };
      case "social":
        if (!byStamp(stampOf(c.other))) return;
        return { type: "social", label: c.label, with: stampOf(c.other), kind: c.kind };
      case "pet":
        return { type: "pet", label: c.label, pet: c.pet.data.name, kind: c.kind };
    }
  }
  function loadOrder(o: SavedOrder): Command | undefined {
    switch (o.type) {
      case "need":
        return o;
      case "item": {
        const item = items.find((i) => i.uid === o.uid);
        if (!item || !item.data.interactions[o.index]) return;
        return { type: "item", label: o.label, item, index: o.index, guest:o.guest===undefined?undefined:byStamp(o.guest) };
      }
      case "walk":
        return o;
      case "social": {
        const other = byStamp(o.with);
        return other && { type: "social", label: o.label, other, kind: o.kind };
      }
      case "pet": {
        const pet = petOf(o.pet);
        return pet && { type: "pet", label: o.label, pet, kind: o.kind };
      }
    }
  }
  function saveDoing(p: Person): SavedDoing | undefined {
    if (p.pending) {
      const { item, index, remaining, elapsed } = p.pending;
      return { type: "item", uid: item.uid, index, remaining, elapsed, overnight:p.pending.overnight };
    }
    if(p.pair?.activity && p.pair.a===p){
      const {item,index}=p.pair.activity;
      return {type:"item",uid:item.uid,index,guest:stampOf(p.pair.b),remaining:p.pair.event.remaining,
        elapsed:item.data.interactions[index].duration-p.pair.event.remaining};
    }
    // The pair is saved once, by the resident who started it.
    if (p.pair?.a === p && byStamp(stampOf(p.pair.b)))
      return {
        type: "social",
        with: stampOf(p.pair.b),
        kind: p.pair.event.kind,
        remaining: p.pair.event.remaining,
      };
    if (p.care)
      return {
        type: "pet",
        pet: p.care.pet.data.name,
        kind: p.care.kind,
        elapsed: p.care.elapsed,
      };
  }
  function activities(): SavedActivity[] {
    const out: SavedActivity[] = [];
    for (const p of people) {
      if (!byStamp(stampOf(p))) continue;
      const doing = saveDoing(p);
      const plan: SavedOrder[] = [];
      let queued = p.queue.active && !!doing;
      for (const [i, { command }] of p.queue.list.entries()) {
        // Completion effects run one tick before the queue retires its head.
        // Never replay that head when a save falls between those two ticks.
        if (i === 0 && p.queue.active && !busy(p)) continue;
        const order = saveOrder(command);
        if (order) plan.push(order);
        else if (i === 0) queued = false;
      }
      if (doing || plan.length)
        out.push({ who: stampOf(p), doing, queued, plan });
    }
    return out;
  }
  function resumeDoing(p: Person, d: SavedDoing, ordered: boolean) {
    switch (d.type) {
      case "item": {
        const item = items.find((i) => i.uid === d.uid);
        if (!item || !item.data.interactions[d.index]) return false;
        const action=item.data.interactions[d.index];
        if(action.activity && actionBlock(action.activity))return false;
        if(shared(action.activity)){
          const b=d.guest===undefined?undefined:byStamp(d.guest);
          if(!b||!startActivity(p,b,item,d.index)||!p.pair)return false;
          p.pair.event.remaining=Math.min(action.duration,d.remaining);
          return true;
        }
        if (!useItem(p, item, d.index, undefined, ordered) || !p.pending) return false;
        p.pending.remaining = Math.min(
          d.remaining,
          item.data.interactions[d.index].duration,
        );
        p.pending.elapsed = d.elapsed;
        p.pending.overnight = d.overnight;
        return true;
      }
      case "social": {
        const other = byStamp(d.with);
        if (!other || other === p || busy(other)) return false;
        if (!startSocial(p, other, d.kind, undefined, ordered) || !p.pair) return false;
        p.pair.event.remaining = d.remaining;
        return true;
      }
      case "pet": {
        const pet = petOf(d.pet);
        if (!pet || startCare(p, pet, d.kind) !== "started" || !p.care)
          return false;
        p.care.elapsed = d.elapsed;
        return true;
      }
    }
  }
  function resume(list: SavedActivity[]) {
    for (const a of list) {
      const p = byStamp(a.who);
      if (!p) continue;
      const started = !!a.doing && resumeDoing(p, a.doing, a.queued);
      const plan: Command[] = [];
      for (const [i, order] of a.plan.entries()) {
        const command = loadOrder(order);
        if (command) plan.push(command);
        // The running order is gone. Start the rest afresh.
        else if (i === 0 && a.queued) a.queued = false;
      }
      if (plan.length && p.queue.append(plan, ticket)) {
        ticket += plan.length;
        if (a.queued && started) p.queue.resume();
      }
      p.grace = grace(15);
    }
    refreshUi();
  }

  function clearPending(person: Person) {
    if (person.pair) endSocial(person.pair);
    if (person.care) endCare(person, false);
    const item = person.pending?.item;
    item?.parts.play?.(0);
    item?.parts.animate?.(0);
    person.pending = undefined;
    if (item) owner.delete(item, person);
    resetPose(person.rig, item);
    dirty = true;
    if (person !== selected) return;
    status.textContent = "";
    refreshUi();
  }
  // Wall decorations and floor furniture only collide within their own kind,
  // so a picture can hang above a sofa.
  function layoutRects(except?: Item, wall = false) {
    return items
      .filter((item) => item !== except && !!item.data.wall === wall)
      .map(({ x, z, w, d }) => ({ x, z, w, d }));
  }
  function placeable(def: Definition, rect: Rect, except?: Item) {
    if (!def.wall) return fits(rect, layoutRects(except), fitOpts());
    return (
      hangTurn([rect.x, rect.z]) !== undefined &&
      fits(rect, layoutRects(except, true), {
        lotW: worldState.lotW,
        lotD: worldState.lotD,
      })
    );
  }
  function characterBlocks() {
    const blocks: { x: number; z: number; w: number; d: number }[] = [];
    for (const person of people) {
      for (const cell of [person.record.cell, person.route[0]]) {
        if (!cell) continue;
        blocks.push({ x: cell[0], z: cell[1], w: 1, d: 1 });
      }
    }
    return blocks;
  }
  function refreshWorld() {
    clearPlacement();
    dirty = true;
    grid = rebuildGrid();
    robot?.layout(grid, pathCtx(), worldState.garden);
    pickForRobot();
    for (const item of items) if (item.data.wall) place(item);
    settlePets();
    walls.sync();
    syncCollection();
    syncInstances();
  }
  function repositionPeople() {
    const taken: Cell[] = [];
    for (const person of people) {
      const cell = freeCell(
        (x, z) => grid.isWalkableAt(x, z),
        taken,
        worldState.lotW,
        worldState.lotD,
      );
      if (!cell) continue;
      taken.push(cell);
      person.record.cell = cell;
      person.route = [];
      clearPending(person);
      person.rig.actor.position.set(cell[0] + 0.5, 0.05, cell[1] + 0.5);
    }
    dirty = true;
  }
  function applyLayout(
    item: Item,
    rect: { x: number; z: number; w: number; d: number },
  ) {
    Object.assign(item, rect);
    place(item);
    refreshWorld();
    for (const person of people) {
      if (person.pending?.item === item) clearPending(person);
      person.route = person.route.slice(0, 1);
    }
    choosing = undefined;
    actions.hidden = true;
    dirty = true;
    saveSoon();
  }
  function placementAccess(def: Definition, rect: Rect, rot: Turn, moving?:Item) {
    return buildAccess({...rect,rot,data:def},layoutRects(moving),people.map(p=>p.record.cell),pathCtx());
  }
  function accessBlock(def: Definition, rect: Rect, rot: Turn, moving?:Item) {
    const result=placementAccess(def,rect,rot,moving);
    return !result.usable?result.message:undefined;
  }
  function accessWarning(item: Item) {
    if(!item.data.interactions.length)return undefined;
    const result=buildAccess(item,layoutRects(item),people.map(p=>p.record.cell),pathCtx());
    return !result.usable||!result.pairReady||result.reachableResidents<people.length ? item.data.name+" · "+result.message : undefined;
  }
  function buildNotice(text:string){
    document.querySelector<HTMLElement>("#build-status")!.textContent=
      (wallet.sandbox?"Serbest":money(wallet.balance))+" · "+text;
  }
  function moveDecor(item: Item, x: number, z: number) {
    const rect = { x, z, w: item.w, d: item.d };
    if (!placeable(item.data, rect, item)) {
      notice(
        item.data.wall
          ? "Duvar süsleri bir duvarın yanındaki kareye asılır."
          : "Buraya yerleştirilemez.",
      );
      return false;
    }
    const blocked=accessBlock(item.data,rect,item.rot,item);
    if(blocked){buildNotice(blocked);return false;}
    applyLayout(item, rect);
    buildNotice(accessWarning(item) ?? item.data.name + " taşındı.");
    return true;
  }
  function rotateDecor(item: Item) {
    const nextRot = rotateTurn(item.rot);
    const [w,d] = footprint(item.data,nextRot);
    const rect = rotated({ x: item.x, z: item.z, w: item.w, d: item.d });
    const trial = { ...rect, w, d };
    if (!placeable(item.data, trial, item)) {
      buildNotice("Döndürülemez; yer yok.");
      return false;
    }
    const blocked=accessBlock(item.data,trial,nextRot,item);
    if(blocked){buildNotice(blocked);return false;}
    item.rot = nextRot;
    applyLayout(item, { x: trial.x, z: trial.z, w, d });
    buildNotice(accessWarning(item) ?? item.data.name + " döndürüldü.");
    return true;
  }
  function halt(person: Person, message: string) {
    person.route = [];
    person.rig.actor.position.set(
      person.record.cell[0] + 0.5,
      0.05,
      person.record.cell[1] + 0.5,
    );
    const initiator=person.pair?.a??person;
    const command=initiator.queue.active?initiator.queue.list[0]?.command:undefined;
    clearPending(person);
    if(command)orderIssue(initiator,command.label,message);
    if (person !== selected) return;
    target.visible = false;
    notice(message);
  }
  function stop(all = false, removeStep = false) {
    const person = selected;
    if (!person) return;
    if (!actions.hidden && !all && !removeStep) {
      dismissActions();
      return;
    }
    if (all) person.queue.clear();
    else person.queue.remove(0);
    clearPending(person);
    person.route = person.route.slice(0, 1);
    person.grace = grace(15);
    choosing = undefined;
    actions.hidden = true;
    target.visible = false;
    refreshUi();
    notice("İptal edildi.");
  }
  cancel.onclick = () => stop();
  // One button per Sude: select it and center the camera on it.
  const focusMenu = document.querySelector<HTMLButtonElement>("#focus-menu");
  const roster = document.querySelector<HTMLElement>("#roster");
  function focusResident(p: Person) {
    if (p !== selected) saveOnboarding({ switched: true });
    select(p);
    const { x, z } = p.rig.actor.position;
    cam.focus(x, z, true);
    showRoster(false);
    dirty = true;
  }
  who.onchange = () => {
    const p = people[who.selectedIndex];
    if (p && !building) focusResident(p);
  };
  function showRoster(open: boolean) {
    if (HEADLESS || !focusMenu || !roster) return;
    roster.hidden = !open || building;
    focusMenu.setAttribute("aria-expanded", String(!roster.hidden));
    if (roster.hidden) return;
    roster.replaceChildren(
      ...people.map((p) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = p.record.name;
        btn.title =
          p.record.name +
          " · " +
          personalitySummary(p.record.personality) +
          " · kamerayı odakla";
        btn.toggleAttribute("aria-current", p === selected);
        btn.onclick = () => {
          // The household may have changed while the list was open.
          if (!people.includes(p)) return showRoster(true);
          focusResident(p);
        };
        return btn;
      }),
    );
    if (pets.length) {
      const heading = document.createElement("span");
      heading.className = "roster-heading";
      heading.textContent = "Evcil hayvanlar";
      roster.append(heading);
      for (const pet of pets) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = (pet.data.breed === "cat" ? "🐈 " : "🐕 ") + pet.data.name;
        btn.title = pet.data.name + " · bakım menüsü";
        btn.onclick = () => {
          if (!pets.includes(pet)) return showRoster(true);
          if (!selected || building) return;
          showRoster(false);
          showCareChoices(selected, pet);
          dirty = true;
        };
        roster.append(btn);
      }
    }
  }
  if (focusMenu) focusMenu.onclick = () => showRoster(!!roster?.hidden);
  renderer.domElement.addEventListener("pointerdown", () => showRoster(false));
  window.addEventListener("keydown", (e) => {
    if (e.target === who) return;
    if (e.key === "Escape" && picking) {
      pickCancel.click();
      return;
    }
    if (e.key === "Escape" && roster && !roster.hidden) {
      showRoster(false);
      return;
    }
    if (
      e.key === "Escape" &&
      !cancel.hidden &&
      !document.querySelector("dialog[open]")
    )
      stop();
  });

  planStories();
  refreshGuide();
  checkCriticals();

  function move(person: Person, goal: Cell, planned?: Cell[]) {
    if (
      people.some(
        (other) =>
          other !== person &&
          ((other.record.cell[0] === goal[0] &&
            other.record.cell[1] === goal[1]) ||
            (other.route[0] &&
              other.route[0][0] === goal[0] &&
              other.route[0][1] === goal[1])),
      )
    )
      return false;
    const from = person.route[0] || person.record.cell;
    const path = planned ?? pathTo(reservedFor(person), from, goal, pathCtx());
    if (!path.length) return false;
    if (person.pair) endSocial(person.pair);
    person.route = person.route.length ? path : path.slice(1);
    person.run = false;
    dirty = true;
    if (person !== selected) return true;
    target.position.set(goal[0] + 0.5, 0.065, goal[1] + 0.5);
    target.visible = true;
    hover.visible = false;
    return true;
  }
  let lastTap: GroundTap | undefined;
  function tap(event: PointerEvent) {
    const person = selected;
    if (!person) return;
    const goal = pick(event);
    if (picking && robot) {
      const error = robot.order(picking, goal);
      pickForRobot();
      if (!error) saveSoon();
      showCatNote(error || robot.bot.name + " · Temizliğe başlıyorum!");
      return;
    }
    const alternative=event.altKey?pickNearest(ray,items.map(itemPickTarget))?.target.value:undefined;
    const picked = alternative?undefined:scenePick();
    const choice = alternative?{kind:"item" as const,item:alternative}:picked?.target.value;
    if (choice?.kind === "person") {
      const hitPerson = choice.person;
      if (hitPerson !== person && picked?.label) select(hitPerson);
      else if (people.length > 1) {
        const behind=pickNearest(ray,items.map(itemPickTarget))?.target.value;
        if(behind && !HEADLESS && event.pointerType==="touch"){
          // An explicit alternate target keeps foreground taps predictable.
          choosing=undefined;menuTarget=hitPerson.rig.actor;actions.hidden=false;actions.replaceChildren();
          menuHeading(person,hitPerson.record.name+" / "+behind.data.name);
          const social=document.createElement("button");social.textContent="Sosyalleş · "+hitPerson.record.name;
          social.onclick=()=>{dismissActions();openSocial(person,people.filter(p=>p!==person),hitPerson===person?undefined:hitPerson);};
          const furniture=document.createElement("button");furniture.textContent=behind.data.name+" ile etkileşim";
          furniture.onclick=()=>{dismissActions();openItem(person,behind);};
          actions.append(social,furniture);refreshUi();
        } else openSocial(person, people.filter(p => p !== person), hitPerson === person ? undefined : hitPerson);
      }
      return;
    }
    if (choice?.kind === "pet") return showCareChoices(person, choice.pet);
    if (choice?.kind === "robot") return openRobot();
    if (choice?.kind === "visitor") {
      const before = visitor.trust;
      showCatNote(visitor.greet());
      if (before < FRIEND && visitor.trust === FRIEND) log("Sokak kedisi eve alıştı.");
      dirty = true;
      saveSoon();
      return;
    }
    const item = choice?.kind === "item" ? choice.item : itemAtCell(goal);
    if (!item) {
      if (!goal) return;
      if (!grid.isWalkableAt(...goal)) return notice("Bu kareye yol yok.");
      const here: GroundTap = { at: event.timeStamp, cell: goal, who: person };
      // A second tap close by turns the walk into a run to that spot.
      const run = doubleTap(lastTap, here);
      lastTap = run ? undefined : here;
      enqueue(person, { type: "walk", goal, run, label: run ? "Koş" : "Yürü" });
      return;
    }
    openItem(person,item);
  }
  function openItem(person:Person,item:Item) {
    const order = (index: number,guest?:Person) => {
      const from=person.route.at(-1)??person.record.cell;
      if(!spots(item,from,pathCtx()).some(cell=>pathTo(grid,from,cell,pathCtx()).length)){
        const message=item.data.model==="drumkit"?"Bateri oturağına yol yok. Önünü veya yanını aç.":item.data.name+" · Yaklaşma alanına yol yok. Eşyanın çevresini aç.";
        orderIssue(person,item.data.interactions[index].action,message);return false;
      }
      return enqueue(person, {
        type: "item",
        item,
        index,
        guest,
        label: item.data.interactions[index].action+(guest?" · "+guest.record.name:""),
      });
    };
    if(item.data.id==="stereo")return openPhone("music");
    if (!item.data.interactions.length) return notice(item.data.name);
    // All interactive furniture uses the same named menu, even one-action items.
    choosing = item;
    menuHeading(person,item.data.name);
    menuTarget = item.model;
    actions.replaceChildren();
    actions.hidden = false;
    const assigned = bedOwner(item);
    status.textContent = item.data.name + (assigned ? " · " + assigned.record.name : "");
    if (item.data.model === "bed") {
      const claim = document.createElement("button");
      claim.textContent = assigned === person ? "Yatağı serbest bırak" : person.record.name + " için ayır";
      claim.disabled = owner.has(item);
      claim.onclick = () => {
        if (owner.has(item)) return;
        if (assigned === person) person.record.bedUid = undefined;
        else assignBed(person,item);
        choosing = undefined;
        actions.hidden = true;
        saveSoon();
        refreshUi();
      };
      actions.append(claim);
    }
    if(item.data.id==="range"||item.data.id==="grill")status.textContent="Hazır yemek · "+meals.length+"/"+PANTRY_LIMIT+" porsiyon";
    if(item.data.id==="dining")status.textContent=meals.length
      ? "Sıradaki yemek · "+meals[0]+" · "+meals.length+" porsiyon hazır"
      : "Ocakta veya mangalda yemek hazırla · Kahvaltı için yemek gerekmez";
    if (item.data.id === "shelf") status.textContent = person.record.name + " · " + bookshelf(person.record);
    const tv = item.parts.television;
    if (tv) {
      const power = document.createElement("button");
      const next = document.createElement("button");
      next.textContent = "Kanal değiştir";
      const tune = (index: number) => {
        tv.tune(index);
        power.textContent = index < 0 ? "TV’yi aç" : "TV’yi kapat";
        status.textContent = index < 0 ? "Televizyon kapalı" : ["Film · Gün batımı", "Çizgi film · Pati", "Reality şov · Ev arkadaşları"][index];
        dirty = true;
      };
      power.onclick = () => tune(tv.channel < 0 ? 0 : -1);
      next.onclick = () => tune((tv.channel + 1) % 3);
      tune(tv.channel);
      actions.append(power, next);
    }
    if(item.data.id==="yarnbasket"){
      const play=document.createElement("button");
      play.textContent="Kediyle yün yumağı oyna ›";
      play.onclick=()=>{
        const cats=pets.filter(canYarn);
        if(!cats.length){showCatNote("Önce eve bir kedi ekle.");return;}
        const back=document.createElement("button");back.textContent="‹ Yün sepeti";
        back.onclick=()=>restoreChoices();
        actions.replaceChildren(back,...cats.map(pet=>{
          const choice=document.createElement("button");
          choice.textContent=pet.data.name+" · "+careLabel("yarn");
          choice.onclick=()=>enqueue(person,{type:"pet",pet,kind:"yarn",label:"Yün yumağı · "+pet.data.name});
          return choice;
        }));
      };
      actions.append(play);
    }
    if(item.data.id==="dogtoybox"){
      const play=document.createElement("button");
      play.textContent="Köpekle top oyna ›";
      play.onclick=()=>{
        const dogs=pets.filter(canDogBall);
        if(!dogs.length){showCatNote("Önce eve bir köpek ekle.");return;}
        const back=document.createElement("button");
        back.textContent="‹ Köpek oyuncak sepeti";
        back.onclick=()=>restoreChoices();
        actions.replaceChildren(back,...dogs.map(pet=>{
          const choice=document.createElement("button");
          choice.textContent=pet.data.name+" · "+careLabel("dog-ball");
          choice.onclick=()=>enqueue(person,{type:"pet",pet,kind:"dog-ball",label:"Top · "+pet.data.name});
          return choice;
        }));
      };
      actions.append(play);
    }
    const initialChoices=Array.from(actions.children) as HTMLButtonElement[];
    const readings: HTMLButtonElement[] = [];
    const primary: HTMLButtonElement[] = [];
    item.data.interactions.forEach((action, index) => {
      const choice = document.createElement("button");
      choice.disabled = !!assigned && assigned !== person;
      choice.textContent = isSleep(action) ? sleepLabel(clock) :
        action.action + " · " + action.duration + " sn";
      if (action.genre) {
        choice.textContent += " · " + (person.record.reading?.[action.genre] ?? 0) + " kitap";
        if (action.genre === favorite(person.record)) choice.textContent += " ★ +6 eğlence";
      }
      const kind=action.activity;
      if(kind && recipes[kind]){
        choice.dataset.dynamicAction=String(index);
        const reason=mealReason(kind);
        choice.disabled=choice.disabled||!!reason;
        choice.title=reason??"";
        choice.textContent+=" · 2 porsiyon · "+meals.length+"/"+PANTRY_LIMIT+(reason?" · Dolap dolu":"");
      }
      if(portions(kind)){
        choice.dataset.dynamicAction=String(index);
        const reason=kind&&actionBlock(kind);choice.disabled=choice.disabled||!!reason;
        choice.textContent+=" · "+meals.length+" porsiyon hazır"+(reason?" · Yemek gerekiyor":"");
        if(reason)choice.title=reason;
      }
      if(requiresDark(kind)){
        choice.dataset.dynamicAction=String(index);
        if(!darkSky(clock)){choice.disabled=true;choice.textContent+=" · 20.00–06.00";}
      }
      if(kind==="study")choice.textContent+=" · "+(person.record.chessPractice??0)+"/10";
      if(shared(kind))choice.textContent+=" · 2 kişi ›";
      if(!HEADLESS){
        if(choice.dataset.dynamicAction!==undefined){
          const label=document.createElement("span");label.className="action-label";label.textContent=choice.textContent;choice.replaceChildren(label);
        }
        const gains=keys.filter(k=>effect(action,k)!==0).map(k=>meters[k].label+(effect(action,k)>0?" ↑":" ↓"));
        if(gains.length){const detail=document.createElement("small");detail.textContent=gains.join(" · ");choice.append(detail);}
      }
      choice.onclick=()=>{
        if(!shared(kind)){
          if(kind==="solo"||kind==="drum-practice"||kind==="drum-solo"||pianoActivity(kind)||vinylActivity(kind))unlockStrings();
          order(index);return;
        }
        const others=people.filter(p=>p!==person);
        if(!others.length){showCatNote("Bir Sude daha gerekli.");return;}
        const back=document.createElement("button");
        back.textContent="‹ "+item.data.name;
        back.onclick=()=>restoreChoices();
        actions.replaceChildren(back,...others.map(other=>{
          const invite=document.createElement("button");
          invite.textContent=other.record.name+" · "+action.action+(busy(other)?" · Şu an meşgul":"");
          if(kind==="chess"){
            const a=bond(person.record,other.record).wins??0,b=bond(other.record,person.record).wins??0;
            if(a+b)invite.textContent=other.record.name+" · Rövanş ("+a+"–"+b+")";
          }
          invite.onclick=()=>{if(kind==="dance"||pianoActivity(kind)||vinylActivity(kind))unlockStrings();order(index,other)};
          return invite;
        }));
        actions.scrollTop=0;
      };
      if (item.data.id === "shelf" && action.animation === "read") readings.push(choice);
      else primary.push(choice);
    });
    let readTrigger:HTMLButtonElement|undefined;
    function restoreChoices(){actions.replaceChildren(...initialChoices,...(readTrigger?[readTrigger]:[]),...primary);actions.scrollTop=0;}
    if (readings.length) {
      const read = document.createElement("button");
      const back = document.createElement("button");
      readTrigger=read;
      read.textContent = "Kitap oku ›";
      back.textContent = "‹ Kitaplık";
      read.onclick = () => {
        actions.replaceChildren(back, ...readings);
        actions.scrollTop = 0;
        readings[0].focus({ preventScroll: true });
      };
      back.onclick = () => {
        restoreChoices();
        read.focus({ preventScroll: true });
      };
      actions.append(read);
    }
    actions.append(...primary);
    refreshUi();
  }
  function findItem(_event: PointerEvent) {
    return pickNearest(ray, items.map(itemPickTarget))?.target.value;
  }
  const buildDeps = () => ({
    wallet,
    day: () => currentDay,
    scene,
    catalog: CATALOG,
    world: worldState,
    items,

    getTool: () => buildTool,
    getPlaceId: () => placeId,
    getPlaceRot: () => placeRot,
    getFloorPaint: () => floorPaint,
    getWallPaint: () => wallPaint,
    getBuildItem: () => buildItem,
    setBuildItem: (item: Item | undefined) => {
      buildItem = item;
      if(item)showPlacement([item.x+Math.floor(item.w/2),item.z+Math.floor(item.d/2)],true);
      else clearPlacement();
      buildUi.refresh();
    },
    pick,
    pickDetail,
    findItem,
    layoutRects,
    fitOpts,
    placeable,
    moveDecor,
    refreshWorld,
    wallsSync: () => walls.sync(),
    saveSoon: () => {
      renderCash();
      buildUi.refresh();
      saveSoon();
    },
    notice: (msg: string) => {
      const status = document.querySelector<HTMLElement>("#build-status")!;
      status.textContent =
        (wallet.sandbox ? "Serbest" : money(wallet.balance)) + " · " + msg;
    },
    showEdgePreview: walls.showEdgePreview,
    accessWarning,
    accessBlock,
    onPlace: () => {
      daily = { ...daily, placed: daily.placed + 1 };
      refreshGuide();
    },
  });
  buildTap = createBuildTap(buildDeps());
  attachWallStroke(canvas, {
    ...buildDeps(),
    isBuilding: () => building,
    getTool: () => buildTool,
    getWallStroke: () => wallStroke,
    setWallStroke: (e) => {
      wallStroke = e;
    },
  });
  cam.restore(saved.world?.camera);
  syncParcelCamera();
  // Otonom istekler dolu eşyayı kullanmaz ve başarısız olursa false döner.
  function useItem(
    person: Person,
    item: Item,
    index: number,
    planned?: Cell[],
    ordered = false,
  ) {
    const mine = person === selected;
    const kind=item.data.interactions[index]?.activity;
    if (unavailable(item,person,index) || shared(kind) || (kind&&actionBlock(kind))) return false;
    if (!item.data.interactions.length) {
      if (mine) notice(item.data.name);
      return false;
    }
    const edges = planned
      ? [planned.at(-1)!]
      : spots(item, person.route[0] || person.record.cell, pathCtx());
    if (
      !edges.some(
        (p) =>
          grid.isWalkableAt(...p) &&
          !occupied(person, p) &&
          move(person, p, planned),
      )
    ) {
      return false;
    }
    const action = item.data.interactions[index];
    clearPending(person);
    const seat = owner.claim(item,index,person,person.route.at(-1) ?? person.record.cell);
    person.pending = {
      seat,
      item,
      index,
      remaining: action.duration,
      elapsed: 0,
      ordered,
    };
    if (!mine) return true;
    choosing = undefined;
    actions.hidden = true;
    showProgress(person);
    status.textContent =
      item.data.name +
      " · " +
      action.action +
      (person.route.length ? " …" : "");
    refreshUi();
    return true;
  }
  // How much of the running action is left, for the bar above the head.
  function countdown(p: Person): { fill: number; text: string } | undefined {
    if (p.route.length) return;
    if (p.pending) {
      const action = p.pending.item.data.interactions[p.pending.index];
      if (isSleep(action)) {
        const minutes = sleepMinutesLeft(p.record.needs, action);
        return {
          fill: 1 - p.record.needs.energy / 100,
          text: p.pending.overnight ? "06.00" : minutes > 0 ? formatMinutes(minutes) : "Sabahı bekliyor",
        };
      }
      return {
        fill: p.pending.remaining / action.duration,
        text: clockText(p.pending.remaining),
      };
    }
    const pair = p.pair;
    if (pair && !pair.a.route.length && !pair.b.route.length) {
      const { kind, remaining } = pair.event;
      return {
        fill: remaining / (pair.activity ? pair.activity.item.data.interactions[pair.activity.index].duration : socials[kind].duration),
        text: clockText(remaining),
      };
    }
    if (p.care && p.care.elapsed > 0) {
      const { duration } = careKinds[p.care.kind];
      const left = Math.max(0, duration - p.care.elapsed);
      return { fill: left / duration, text: clockText(left) };
    }
  }
  function showProgress({ record, pending }: Person) {
    if (!pending) return;
    const action = pending.item.data.interactions[pending.index];
    const sleep = isSleep(action);
    progress.max = sleep ? 100 : action.duration;
    progress.value = sleep ? record.needs.energy : pending.elapsed;
  }
  function interact(person: Person, dt: number, everyone: boolean) {
    const pending = person.pending;
    if (!pending) return;

    const action = pending.item.data.interactions[pending.index];
    const mine = person === selected;
    const { needs, personality } = person.record;
    if (!pending.elapsed) pending.item.parts.television?.tune(pending.index);
    pending.elapsed += dt;
    pending.item.parts.animate?.(Math.min(1, pending.elapsed / action.duration));
    // Energy arrives while sleeping, so an interrupted sleep keeps its share.
    const sleep = isSleep(action);
    if (sleep && pending.overnight === undefined) {
      pending.overnight = !!pending.ordered && bedtime(clock);
      if (pending.item.data.model === "bed" && !bedOwner(pending.item) &&
          (pending.ordered || !items.some(i => bedOwner(i) === person))) assignBed(person,pending.item);
    }
    const done = sleep
      ? pending.overnight ? !bedtime(clock) : wakes(needs, clock, everyone && !pending.ordered)
      : stepAction(
          needs,
          action,
          pending,
          dt,
          personality,
          isWeary(needs) ? WEARY_GAIN : 1,
        );
    if (!done) {
      if (mine) {
        progress.hidden = false;
        target.visible = false;
        showProgress(person);
      }
      const minutes = sleep ? sleepMinutesLeft(needs, action) : 0;
      if(action.activity){
        activityPose(person.rig,pending.item,action.activity,pending.elapsed,action.duration);
        if(action.activity==="solo")strum(pending.elapsed,dt);
        if(action.activity==="drum-practice"||action.activity==="drum-solo")drumHit(pending.elapsed,dt,action.activity);
        if(pianoActivity(action.activity)||vinylActivity(action.activity))keyTone(pending.elapsed,dt,action.activity);
      }else pose(
        person.rig,
        pending.item,
        action.animation,
        pending.elapsed,
        sleep
          ? minutes > 0
            ? minutes / (everyone ? SLEEP_BOOST : 1)
            : Infinity
          : pending.remaining,
        pending.seat,
        pending.index,
      );
      dirty = true;
      const text =
        (sleep ? pending.overnight ? "Gece uykusu" : pending.ordered ? "Kestirme" : action.action : action.action) +
        " · " +
        (sleep
          ? pending.overnight ? "06.00’da uyanacak" : minutes > 0 ? formatMinutes(minutes) : "sabahı bekliyor"
          : Math.ceil(pending.remaining) + " sn");

      if (mine && status.textContent !== text) status.textContent = text;
      return;
    }

    if(action.activity){
      const note=hobbyNotes[action.activity]??leisureNotes[action.activity]??playroomNotes[action.activity]??milestoneNotes[action.activity];
      if(note && pending.ordered) log(person.record.name + " " + note + ".");
      const meal=recipes[action.activity];
      if(meal){
        meals.push(meal,meal);
        const message=person.record.name+" iki porsiyon hazırladı · "+meal+".";
        log(message);showCatNote(message+" Sofrada yiyebilirsin.");
      }
      if(action.activity==="eat")log(person.record.name+" sofraya oturdu · "+meals.shift()+".");
      if(action.activity==="study")person.record.chessPractice=Math.min(10,(person.record.chessPractice??0)+1);
    }
    if (pending.ordered && pending.item.data.id === "phone") {
      const who = action.action.startsWith("Anneni") ? "annesiyle" : "arkadaşıyla";
      const how = action.duration >= 10 ? "uzun uzun konuştu" : "kısaca konuştu";
      log(person.record.name + " " + who + " " + how + ".");
    }
    if (pending.ordered && action.genre) {
      const result = finishBook(person.record, action.genre);
      needs.fun = Math.min(100, needs.fun + result.bonus);
      if (result.discovered) {
        const text = person.record.name + " artık en çok " + genres[result.discovered].toLocaleLowerCase("tr") + " okumayı seviyor.";
        log(text);
        showCatNote(text);
      }
    }
    if (action.animation === "eat") robot?.soil(person.record.cell);
    if (pending.item.data.outdoor) {
      const events: Record<string, string> = {
        orchard: "ağaçtan elma topladı",
        lavender: "lavantaları suladı",
        gardenbench: "bahçede biraz dinlendi",
      };
      const event = events[pending.item.data.id];
      if (event) log(person.record.name + " " + event + ".");
    }
    // Capture inspiration before logging habits, promotions or shift progress.
    const inspiration = book.events.at(-1)?.text;
    if (!sleep)
      practice(person, clock - pending.elapsed, itemActivity(pending.item, pending.index));
    remember(person.recent, pending.item.data.id + ":" + pending.index, simMs);
    if (pending.ordered) {
      for (const message of practiceTrade(
        person.record.career!,
        wallet,
        map.active,
        clock,
        person.record.name,
        action,
      )) {
        renderCash();
        log(message);
        showCatNote(message);
      }
      const kind = action.animation;
      if (kind === "paint" || kind === "write") {
        const work = createWork(person.record, kind, currentDay, inspiration);
        if (work) {
          log(person.record.name + " “" + work.title + "” adlı " + (kind === "paint" ? "tabloyu" : "öyküyü") + " tamamladı.");
          showCatNote("“" + work.title + "” · Menü → Eserlerim");
        } else showCatNote("Koleksiyon dolu · Eser sat veya hediye et.");
      } else if (pending.item.data.id === "painting") {
        const art = people.flatMap(p => p.record.works ?? []).find(w => w.frame === pending.item.uid);
        if (art) {
          const message = recall(person.record, art) ?? art.title + " · " + art.author.name;
          log(message);
          showCatNote(message);
        }
      }
      creditWish(person,itemActivity(pending.item,pending.index)?.key);
      const raised = keys.filter((k) => effect(action, k) > 0);
      if (raised.length) {
        daily = markRaised(daily, raised);
        refreshGuide();
      }
    }
    clearPending(person);
    if (mine) {
      update(person.record.needs, person.record.emotion);
      status.textContent = "✓ " + action.action;
    }
    saveSoon();
  }

  // Arada en az bir hücre bırakarak geçitleri açık tut.
  shuffle.onclick = async () => {
    menu.close();
    if (
      !(await confirmDialog(
        "Mobilyalar yeniden dizilsin mi?",
        "Evdeki eşyalar rastgele yeni yerlere taşınır ve sıradaki eylemler iptal olur. Bu işlem geri alınamaz.",
        "Yeniden diz",
      ))
    )
      return;
    const protectedCells = people.flatMap((p) =>
      [p.record.cell, p.route[0]].filter((cell): cell is Cell => !!cell),
    );
    const r = worldState.garden ?? {
      x: 0,
      z: 0,
      w: worldState.lotW,
      d: worldState.lotD,
    };
    const indoor = items.filter(
      (i) =>
        !i.data.outdoor &&
        !i.data.wall &&
        inside(r, i.x, i.z) &&
        inside(r, i.x + i.w - 1, i.z + i.d - 1),
    );
    if (!indoor.length) return notice("Evde taşınacak eşya yok.");
    for (const i of items)
      if (!indoor.includes(i))
        for (let x = i.x; x < i.x + i.w; x++)
          for (let z = i.z; z < i.z + i.d; z++) protectedCells.push([x, z]);
    const next = shuffleLayout(
      r.w,
      r.d,
      indoor.map((i) => ({ x: i.x - r.x, z: i.z - r.z, w: i.w, d: i.d })),
      protectedCells.map(([x, z]): Cell => [x - r.x, z - r.z]),
    );
    if (!next) return notice("Yeni düzen için tekrar dene.");
    next.forEach((p, i) => {
      Object.assign(indoor[i], p, { x: p.x + r.x, z: p.z + r.z });
      place(indoor[i]);
    });
    refreshWorld();
    for (const person of people) {
      person.queue.clear();
      clearPending(person);
      person.route = person.route.slice(0, 1);
    }
    choosing = undefined;
    actions.hidden = true;
    dirty = true;
    target.visible = hover.visible = false;
    refreshUi();
    saveSoon();
    notice("Mobilyalar taşındı.");
  };
  function walk(person: Person, dt: number) {
    const { actor } = person.rig;
    let travelled = 0;
    while (person.route.length && dt > 1e-9) {
      const route = person.route;
      const [x, z] = route[0];
      const order = person.pending?.ordered ? person.pending : person.jointWait;
      if (order?.retryAt && simMs < order.retryAt) break;
      // Kare kapanırsa ya da başka biri durursa yeniden planla.
      if (
        !grid.isWalkableAt(x, z) ||
        people.some(
          (other) =>
            other !== person &&
            other.record.cell[0] === x &&
            other.record.cell[1] === z,
        )
      ) {
        const path = pathTo(
          reservedFor(person),
          person.record.cell,
          route[route.length - 1],
          pathCtx(),
        );
        if (!path.length && order && grid.isWalkableAt(x, z)) {
          order.blockedSince ??= simMs;
          if (simMs - order.blockedSince < 5000) {
            order.retryAt = simMs + 250;
            break;
          }
        }
        if (!path.length) halt(person, "Yol kapandı.");
        else person.route = path.slice(1);
        break;
      }
      if (order) order.blockedSince = order.retryAt = undefined;
      const pace =
        walkPace(person.record.personality) *
        (person.run ? RUN_PACE : 1) *
        (isWeary(person.record.needs) ? WEARY_PACE : 1);
      const move = stepMovement(
        actor.position,
        actor.rotation.y,
        [x, z],
        dt * pace,
      );
      actor.position.set(move.x, 0.05, move.z);
      actor.rotation.y = move.heading;
      dirty = true;
      travelled += move.step;
      if (!move.arrived) break;
      person.record.cell = route.shift()!;
      dt = move.left / pace;
    }
    if (!person.route.length) person.run = false;
    return travelled;
  }

  function createPerson(name: string, look: Look, personality: Personality) {
    const reserved = people.flatMap((p) =>
      [p.record.cell, p.route.at(-1)].filter((cell): cell is Cell => !!cell),
    );
    reserved.push(...petCells());
    const cell =
      people.length < MAX_CHARACTERS
        ? freeCell(
            (a, b) => grid.isWalkableAt(a, b),
            reserved,
            worldState.lotW,
            worldState.lotD,
          )
        : undefined;
    if (!cell) return notice("Oda dolu.");
    const record: CharacterRecord = {
      name: sanitizeName(name, "Sakin " + (people.length + 1)),
      look: normalizeLook(look),
      personality,
      needs: initialNeeds(),
      cell,
      createdAt: Date.now(),
    };
    const person = spawn(record);
    people.push(person);
    select(person);
    planStories();
    refreshGuide();
    if (roster && !roster.hidden) showRoster(true);
    log(record.name + " eve taşındı.");
    void flush();
    notice(record.name + " odaya katıldı.");
  }
  function removeSelected() {
    const person = selected;
    if (!person || people.length <= 1) return;
    detach(person);
    void flush();
    notice(person.record.name + " silindi.");
  }
  // Takes a resident out of this house, with their orders and others' plans.
  function detach(person: Person) {
    robot?.forget(person.record);
    clearPending(person);
    person.queue.clear();
    for (const other of people) {
      for (let i = other.queue.list.length - 1; i >= 0; i--) {
        const c = other.queue.list[i].command;
        if (guestOf(c) === person) other.queue.remove(i);
      }
    }
    scene.remove(person.rig.actor);
    person.rig.dispose();
    person.tag.dispose();
    person.bar.dispose();
    people.splice(people.indexOf(person), 1);
    syncCollection();
    selected = undefined;
    select(people[0]);
    planStories();
    refreshGuide();
    if (roster && !roster.hidden) showRoster(true);
  }
  // Without lasting storage a reload would lose both houses, so the street
  // stays closed until saving works.
  function canTravel() {
    if (failed || resetting) return false;
    if (store.persistent) return true;
    notice("Kayıt kapalıyken başka eve geçilemez.");
    return false;
  }
  // Going to another house saves this one and reloads into the other.
  async function leaveFor(
    hood: typeof map,
    target: number,
    current: CharacterRecord[],
  ) {
    clearTimeout(saveTimer);
    resetting = true;
    try {
      if (saving) await saving.catch(() => {}); // flush reports the original failure.
      if (failed) return;
      const trip = moveHouse(hood, { world: world(), characters: current }, target);
      // Inactive plots stay frozen. Do not charge time spent playing another home.
      if(trip.save.world)trip.save.world.savedAt=Date.now();
      await store.travel(trip.neighborhood, trip.save);
      debugLog("info", "Ev geçişi kaydedildi", undefined, { plot: map.active, target });
    } catch (error) {
      resetting = false;
      report("Eve gidilemedi", error, "Ev değiştirilemedi. Aynı evdesin. Tekrar dene.", { plot: map.active, target });
      return;
    }
    const cover = document.querySelector<HTMLElement>("#arrival");
    if (cover && !HEADLESS) {
      cover.textContent = hood.plots[target].name + " açılıyor…";
      cover.classList.remove("ready");
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    location.reload();
  }
  async function goTo(i: number) {
    if (i === map.active || !map.plots[i]?.characters.length) return;
    if (!canTravel()) return;
    await leaveFor(
      map,
      i,
      people.map((p) => p.record),
    );
  }
  async function moveSelected(i: number) {
    const person = selected;
    if (!person || i === map.active || !map.plots[i]) return;
    const name = person.record.name,
      place = map.plots[i].name;
    if (map.plots[i].characters.length >= MAX_CHARACTERS)
      return notice(place + " dolu, en fazla " + MAX_CHARACTERS + " kişi yaşar.");
    if (!canTravel()) return;
    const last = people.length <= 1;
    if (
      !(await confirmDialog(
        name + " " + place + " evine taşınsın mı?",
        last
          ? name +
              " bu evin son sakini. Onunla birlikte sen de " +
              place +
              " evine geçersin; bu ev boş kalır."
          : name + " bu evden ayrılır ve orada yaşamaya başlar.",
        "Taşın",
      ))
    )
      return;
    if (failed || resetting || !people.includes(person)) return;
    // The database key is local to a house. Social identity travels with the resident.
    const record = { ...person.record, works: person.record.works?.map(w => ({...w, frame: undefined})), bedUid: undefined, id: undefined, cell: [0, 0] as Cell };
    const nextMap = moveResident(map, record, i);
    if (last) return leaveFor(nextMap, i, []);
    resetting = true;
    clearTimeout(saveTimer);
    try {
      if (saving) await saving.catch(() => {});
      if (failed) return;
      const rest = people.filter((p) => p !== person).map((p) => p.record);
      const current = world();
      current.selected = rest[0].id ?? 0;
      current.activities = current.activities?.filter(
        (a) => a.who !== record.createdAt,
      );
      for (const a of current.activities ?? []) {
        if (a.doing?.type === "social" && a.doing.with === record.createdAt) {
          a.doing = undefined;
          a.queued = false;
        }
        a.plan = a.plan.filter(
          (o) => o.type !== "social" || o.with !== record.createdAt,
        );
      }
      // Commit both houses before detaching the on-screen actor. On failure
      // the original household, orders and map remain intact.
      await store.travel(nextMap, { world: current, characters: rest });
    } catch (error) {
      report(
        "Taşınma kaydedilemedi",
        error,
        "Taşınma kaydedilemedi. Sakin eski evinde kaldı. Yeniden dene.",
        { plot: map.active, target: i },
      );
      return;
    } finally {
      resetting = false;
    }
    map = nextMap;
    detach(person);
    log(name + " artık " + place + " evinde yaşıyor.");
    void flush();
    notice(name + " " + place + " evine taşındı.");
  }
  function buildOn(i: number, parcel: string, label: string) {
    if (map.plots[i]?.parcel || map.plots[i]?.world) return;
    if (!canTravel()) return;
    creator.open((name, look, personality) => {
      const record: CharacterRecord = {
        name: sanitizeName(name, "Sakin"),
        look: normalizeLook(look),
        personality,
        needs: initialNeeds(),
        cell: [0, 0],
        createdAt: Date.now(),
      };
      const built = buildHouse(map, i, parcel, label);
      void leaveFor(
        moveResident(built, record, i),
        i,
        people.map((p) => p.record),
      );
    }, label + " · İlk sakin");
  }
  async function newGame() {
    if (resetting || failed) return;
    resetting = true;
    clearTimeout(saveTimer);
    try {
      if (saving) await saving.catch(() => {});
      if (failed) return;
      await store.clear();
      debugLog("info", "Kayıt sıfırlandı");
    } catch (error) {
      resetting = false;
      report("Sıfırlama için kayıt silinemedi", error, friendly.reset);
      return;
    }
    location.reload();
  }
  let buildUi!: ReturnType<typeof openBuild>;
  function setBuilding(active: boolean) {
    if (loadingEdit) return;
    pickForRobot();
    building = active;
    catNotePanel.textContent = "";
    settlePets();
    document.body.classList.toggle("editing", active);
    cam.setEditing(active);
    if (active) {
      buildTool="place";buildItem=undefined;
      clearPlacement();
      edits.begin(capture());
      syncButtons();
      menu.close();
    }
    last = performance.now();
    if (!active) {
      buildItem = undefined;
      clearPlacement();
      hint.textContent = instruction;
    } else {
      choosing = undefined;
      actions.hidden = true;
      target.visible = false;
      for (const person of people) {
        person.queue.clear();
        clearPending(person);
        person.route = [];
        const [x, z] = person.record.cell;
        person.rig.actor.position.set(x + 0.5, 0.05, z + 0.5);
      }
      hint.textContent = buildHint;
    }
    if(!active) { syncCollection(); planStories(); }
    shuffle.disabled = active;
    syncSpeed();
    refreshUi();
    buildUi.refresh();
    refreshGuide();
    dirty = true;
  }
  const menu = openMenu({
    status: () => ({
      count: people.length,
      max: MAX_CHARACTERS,
      persistent: store.persistent,
    }),
    create: () => creator.open(),
    pets: () => pets.length,
    maxPets: MAX_PETS,
    addPet: () => adoption.open(),
    edit: () => {
      const record = selected?.record;
      if (record)
        creator.edit(record.name, record.personality, (p) => {
          record.personality = p;
          if(!record.wish?.done)record.wish=undefined;
          planStories();
          if (traitLine && selected?.record === record)
            traitLine.textContent = personalitySummary(p);
          saveSoon();
          notice(record.name + " · Kişilik güncellendi");
        });
    },
    remove: removeSelected,
    selectedName: () => selected?.record.name,
    reset: () => void newGame(),
  });
  const exportSnapshot = () => structuredClone({
    world: world(), characters: people.map(p => p.record), neighborhood: map,
  });
  const recovery = HEADLESS ? undefined : recoveryPanel(store, async data => {
    if (failed || resetting || !store.restore) throw new Error("Kayıt kapalı");
    resetting = true;
    clearTimeout(saveTimer);
    try {
      if (saving) await saving;
      if (failed) throw new Error("Oyun durdu");
      // Include edits made since the last autosave in the rollback point.
      await store.save(world(), people.map(p => p.record));
      await store.restore(data);
    } catch (error) {
      resetting = false;
      debugLog("warn", "Yedek yüklenemedi", error);
      throw error;
    }
  }, exportSnapshot);
  if (recovery) document.querySelector<HTMLButtonElement>("#show-recovery")!.onclick = () => {
    menu.close();
    void recovery.show();
  };
  const diary = journalView(
    book,
    worldState,
    () => clock,
    () => building || loadingEdit,
    () => menu.close(),
    () => void flush(),
    store.persistent,
  );
  const mapView = neighborhood(
    worldState,
    () => building || loadingEdit || adoption.active || socialPanel.open,
    () => menu.close(),
    {
      map: () => map,
      here: () => people.map((p) => p.record),
      selectedName: () => selected?.record.name,
      goTo: (i) => void goTo(i),
      move: (i) => void moveSelected(i),
      build: buildOn,
    },
  );
  const fly = gardenBirds(
    scene,
    camera,
    worldState,
    items,
    walls.roofline,
    () => [
      ...people.map((p) => p.rig.actor.position),
      ...pets.map((p) => p.view.root.position),
    ],
  );
  buildUi = openBuild({
    wallet,
    isActive: () => building,
    setActive: (active) => {
      if (active) menu.close();
      setBuilding(active);
    },
    tool: () => buildTool,
    setTool: (tool) => {
      buildTool = tool;
      buildItem = undefined;
      dirty = true;
      invalidate();
      buildUi.refresh();
    },
    catalog: () => CATALOG,
    placeId: () => placeId,
    turn: () => buildTool==="move"&&buildItem?buildItem.rot:placeRot,
    canRotate: () => buildTool==="place" ? !CATALOG.find(d=>d.id===placeId)?.wall : buildTool==="move" && !!buildItem && !buildItem.data.wall,
    setPlaceId: (id) => {
      if(id!==placeId){placeId=id;placeRot=0;previewKey="";touchConfirmKey="";}
      if(previewCell&&buildTool==="place")showPlacement(previewCell,true);
    },
    floorId: () => floorPaint,
    setFloorId: (id) => {
      floorPaint = id;
    },
    wallId: () => wallPaint,
    setWallId: (id) => {
      wallPaint = id;
    },
    roof: () => worldState.roof,
    setRoof: (style) => {
      worldState.roof = style;
      walls.sync();
      saveSoon();
      buildUi.refresh();
    },
    fence: () => worldState.fence,
    toggleFence: () => {
      worldState.fence = !worldState.fence;
      walls.sync();
      saveSoon();
      buildUi.refresh();
    },
    expandLot: () => {
      if (!expandLot(worldState)) return notice("Maksimum parsel boyutu.");
      syncParcelCamera();
      refreshWorld();
      saveSoon();
      notice("Parsel genişletildi.");
    },
    applyParcel: async (id) => {
      if (id === worldState.parcelId) return;
      const preset = parcels.find((p) => p.id === id);
      if (
        !(await confirmDialog(
          "Parsel değiştir",
          (preset?.label ?? "Yeni parsel") +
            " seçilecek. Yapı ve mobilya bu parselin ayarlarına göre yenilenir.",
          "Değiştir",
        ))
      )
        return;

      if (loadingEdit || !building) return;
      loadingEdit = true;
      try {
        const next = newParcel(id, CATALOG);
        surround(next, CATALOG);
        const incoming = await loadItems(
          new THREE.Scene(),
          CATALOG,
          next.instances,
        );
        wallet.resale = {}; // Preset furnishings are free, including repeated parcel switches.
        Object.assign(worldState, next);
        for (const item of items) removeItem(scene, item);
        items.splice(0, items.length, ...incoming);
        for (const item of items) scene.add(item.model);
        buildItem = undefined;
      } catch (error) {
        report("Parsel yüklenemedi", error, friendly.parcel);
        return;
      } finally {
        loadingEdit = false;
      }
      syncParcelCamera();
      refreshWorld();
      repositionPeople();
      settlePets();
      saveSoon();
      buildUi.refresh();
      notice("Parsel güncellendi.");
    },
    undo: () => travel(-1),
  });
  function rotateSelection(){
    if(!building)return;
    if(buildTool==="place"){
      if(CATALOG.find(d=>d.id===placeId)?.wall)return;
      placeRot=rotateTurn(placeRot);touchConfirmKey="";
      if(previewCell)showPlacement(previewCell,true);
      buildUi.refresh();dirty=true;return;
    }
    if(buildItem&&buildTool==="move"&&!buildItem.data.wall){
      const item=buildItem;
      if(rotateDecor(item)){
        buildUi.refresh();
        showPlacement([item.x+Math.floor(item.w/2),item.z+Math.floor(item.d/2)],true);
        buildNotice(accessWarning(item)??item.data.name+" döndürüldü.");
      }
    }
  }
  document.querySelector<HTMLButtonElement>("#build-rotate")!.onclick=rotateSelection;
  window.addEventListener("keydown",e=>{
    if(!building||e.key?.toLowerCase()!=="r"||e.ctrlKey||e.altKey||e.metaKey||
      document.querySelector("dialog[open]")||/^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement)?.tagName??""))return;
    e.preventDefault();rotateSelection();
  });
  const creator = openCreator({
    suggestName: () => "Sakin " + (people.length + 1),
    save: createPerson,
  });

  hint.textContent = instruction;
  document.querySelector<HTMLButtonElement>("#extend-home")!.onclick = () => {
    if (!building || loadingEdit) return;
    if (!extendHome(worldState, items))
      return notice(
        "Ön cephede boş bir sıra ve yol kenarında bahçe alanı gerekli.",
      );
    refreshWorld();
    saveSoon();
    notice("Ev bir sıra büyüdü.");
  };
  shuffle.disabled = false;
  syncCollection();
  resume(readActivities(saved.world?.activities));

  last = performance.now();

  function leavePage(){
    hiddenSince??=Date.now();
    void flush();
  }
  function returnToGame(){
    last=performance.now();
    if(hiddenSince===undefined || document.hidden)return;
    const since=hiddenSince;
    hiddenSince=undefined;
    catchUp(people.map(p=>p.record),since);
    if(selected)update(selected.record.needs,selected.record.emotion);
    checkCriticals();
    dirty=true;
    void flush();
  }
  document.addEventListener("visibilitychange",()=>document.hidden?leavePage():returnToGame());
  window.addEventListener("pagehide",leavePage);
  window.addEventListener("pageshow",returnToGame);
  setInterval(() => {
    if (!document.hidden) void flush();
  }, 3000);
  let elapsed = 0,
    lastIdleFrame = 0;
  const suspended = () =>
    resetting ||
    recovery?.open ||
    document.hidden ||
    patikPanel.open ||
    phone.open ||
    gallery.open ||
    account.open ||
    story.open ||
    habitsPanel.open ||
    diary.open ||
    mapView.open ||
    socialPanel.open ||
    adoption.active;
  // One slice of the simulation, for everyone in the house.
  function step(seconds: number) {
    const tick = stepSimulation(
      {
        seconds,
        clock,
        speed,
        paused,
        building,
        hidden: suspended(),
        calendarStart: worldState.calendarStart,
      },
      people,
    );
    const minutes = tick.clock - clock;
    clock = tick.clock;
    const today = Math.floor(clock / MINUTES_PER_DAY);
    while (currentDay < today) finishDay(currentDay, currentDay + 1);
    if (sleeping !== tick.sleeping) {
      sleeping = tick.sleeping;
      syncSpeed();
    }
    if (!tick.dt) return;
    simMs += tick.dt * 1000;
    realMs += seconds * 1000;
    runPlans();
    think(simMs);
    for (const person of people) {
      const moved = walk(person, tick.dt);
      robot?.track(person.record, minutes);
      if (
        person.route.length ||
        (!person.pending && !person.pair && !person.care) ||
        person.pair?.a.route.length ||
        person.pair?.b.route.length
      ) {
        const motion = person.motion;
        if (motion.weight > 0) dirty = true;
        locomotion(
          person.rig,
          motion,
          person.record.needs,
          person.record.personality,
          moved,
          tick.dt,
          person.run,
          person.record.emotion,
        );
      } else person.motion.weight = 0;
      if (!person.route.length) interact(person, tick.dt, tick.sleeping);
      if (person.care) tickCare(person, tick.dt);
    }
    // One shared clock per pair, after both walks have advanced.
    for (const person of people)
      if (person.pair?.a === person) tickSocial(person.pair, tick.dt);
    if (robot) {
      const b = robot.bot;
      robot.tick(minutes, device.music);
      if (b.time >= nextHair) {
        nextHair = b.time + 90;
        for (const {animal} of pets) if (animal.cell) robot.soil(animal.cell);
      }
      if (rider && (b.time >= rideUntil || !b.active || b.mode === "wait" || b.mode === "dock")) endRide();
      // Only an idle tabby on the same or a reachable neighbouring tile hops aboard.
      if (!rider && b.moving && b.sweeping && b.time >= nextRide) {
        nextRide = b.time + 0.5;
        const pet = pets.find(({animal:a,data}) => data.breed === "cat" && data.coat === "ginger" &&
          a.cell && !a.nesting && !a.walking && !a.attended &&
          (String(a.cell) === String(b.cell) || neighbors(b.cell,pathCtx(),grid).some(c=>String(c)===String(a.cell))));
        if (pet && !tending.has(pet)) {
          rider = pet;
          rideUntil = b.time + 12;
          nextRide = b.time + 360;
          const line = pet.data.name + ", " + b.name + " üstünde ev turuna çıktı.";
          recordMoment(book, clock, line, "ride:" + pet.data.name);
          showCatNote(line);
        }
      }
      if (rider) rider.animal.ride(b.cell,b.x,b.z,b.angle);
      if (b.moving || b.dance > 0) dirty = true;
    }
    for (const { animal, data } of pets) {
      if (animal === rider?.animal) continue;
      animal.update(
        tick.dt,
        grid,
        pathCtx(),
        people,
        (c) =>
          visitor.cells.some(([x, z]) => x === c[0] && z === c[1]) ||
          pets.some(
            ({ animal: other }) =>
              other !== animal &&
              ((other.cell?.[0] === c[0] && other.cell[1] === c[1]) ||
                (other.next?.[0] === c[0] && other.next[1] === c[1])),
          ),
      );
      const playful = animal.isMischief;
      const note = animal.takeNote();
      if (note) {
        if (playful) recordMoment(book, clock, data.name + " yine yaramazlık yaptı.", "play:" + data.name);
        else log(note);
        showCatNote(note);
        saveSoon();
      }
      if (animal.walking || animal.nesting) dirty = true;
    }
    tickNaps();
    visitor.update(tick.dt, grid, worldState, people, (c) =>
      pets.some(
        ({ animal: { cell, next } }) =>
          (cell?.[0] === c[0] && cell[1] === c[1]) ||
          (next?.[0] === c[0] && next[1] === c[1]),
      ),
    );
    const news = visitor.takeNote();
    if (news) showCatNote(news);
    if (visitor.present !== visitorView.root.visible) {
      visitorView.root.visible = visitor.present;
      dirty = true;
    }
    if (visitor.walking) dirty = true;
  }
  // İlk adımların "parlayan eşya" hedefi: seçili karaktere en yakın,
  // erişilebilir ve boşta duran eşya.
  function guideItem(): Item | undefined {
    const person = selected;
    if (!person || building) return undefined;
    const from = person.route[0] || person.record.cell;
    let best: Item | undefined;
    let nearest = Infinity;
    for (const item of items) {
      if (!item.data.interactions.length || item.data.wall || owner.has(item))
        continue;
      const reachable = approachCells(item, from, pathCtx()).some(
        ([x, z]) => grid.isWalkableAt(x, z) && !occupied(person, [x, z]),
      );
      if (!reachable) continue;
      const distance = Math.hypot(
        item.x + item.w / 2 - (from[0] + 0.5),
        item.z + item.d / 2 - (from[1] + 0.5),
      );
      if (distance < nearest) {
        nearest = distance;
        best = item;
      }
    }
    return best;
  }
  function frame(now: number) {
    if (failed) return;
    if (HEADLESS) return runFrame(now);
    try {
      runFrame(now);
    } catch (error) {
      failed = true;
      clearTimeout(saveTimer);
      store.freeze?.();
      debugLog("error", "Oyun döngüsü durdu", error, {
        phase, day: currentDay, plot: map.active, residents: people.length, items: items.length,
      });
      blockGame(friendly.stopped);
    }
  }
  function runFrame(now: number) {
    phase = "simulation";
    if (document.hidden) {
      last = now;
      requestAnimationFrame(frame);
      return;
    }
    const seconds = Math.max(0, (now - last) / 1000);
    const rate = activeRate(speed, paused, building, suspended());
    const slice = slices(seconds, rate);
    for (let i = 0; i < slice.count; i++) step(slice.seconds);
    phase = "render";
    elapsed += seconds;
    if (rate) {
      fly(Math.min(seconds, 0.1), isNight(clock));
      // Idle characters share one redraw cadence. Walking and ongoing
      // interactions still update on every frame.
      if (now - lastIdleFrame >= (isNight(clock) ? 100 : 33)) {
        lastIdleFrame = now;
        dirty = true;
      }
    }
    last = now;
    if (HEADLESS) return;
    if (
      walls.swingDoors(
        people.map((p) => p.rig.actor.position),
        Math.min(seconds, 0.1),
      )
    )
      dirty = true;
    if (elapsed >= 0.2) {
      if (selected) update(selected.record.needs, selected.record.emotion);
      checkCriticals();
      updateCookingChoices();
      elapsed = 0;
    }
    showClock();
    const position = selected?.rig.actor.position;
    if (position) cam.track(position.x, position.z);
    const guideStep = onboarding.done
      ? "done"
      : onboardingStep(onboarding, people.length);
    const guideLit =
      !building && !loadingEdit && guideStep === "interact"
        ? guideItem()?.model
        : undefined;
    if(building&&directionArrows.pulse(now))dirty=true;
    const lit =
      building || loadingEdit
        ? undefined
        : hovered && isVisible(hovered)
          ? hovered
          : actions.hidden
            ? guideLit
            : menuTarget;
    if (glow.set(lit)) dirty = true;
    const roofed =
      building && buildTool === "roof" && worldState.roof !== "none";
    const hoveredPerson = hovered
      ? people.find((p) => p.rig.actor === hovered)
      : undefined;
    const ppu = innerHeight / Math.max(1e-6, camera.top - camera.bottom);
    // İzometrik kamerada dünya dikey ekseni ekrana eğim kosinüsü kadar yansır.
    // Etiket ile çubuk arasındaki boşluğun ekranda doğru kalması için gerçek
    // dikey ölçeği (px / dünya birimi) ölçüyoruz.
    tagPoint.set(0, 0, 0);
    tagPoint.project(camera);
    const zero = tagPoint.y;
    tagPoint.set(0, 1, 0);
    tagPoint.project(camera);
    const ypp = Math.max(1, Math.abs(tagPoint.y - zero) * 0.5 * innerHeight);
    const LABEL_GAP = 4;
    const tagBoxes: TagBox[] = [];
    const tagBase: number[] = [];
    const tagCounts: ({ fill: number; text: string } | undefined)[] = [];
    for (const [i, p] of people.entries()) {
      p.tag.update(p.record.name, p === selected, p === hoveredPerson);
      let baseY = 2.72;
      if (p.pair) {
        const partner = p.pair.a === p ? p.pair.b : p.pair.a;
        const near =
          p.rig.actor.position.distanceToSquared(camera.position) <
          partner.rig.actor.position.distanceToSquared(camera.position);
        baseY = near ? 2.58 : 3.02;
      }
      tagBase[i] = baseY;
      const h = (p.tag.height ?? 0.56) * ppu;
      const w = (p.tag.width ?? 1.6) * ppu;
      const count = !roofed && !building ? countdown(p) : undefined;
      tagCounts[i] = count;
      const barPx = (p.bar.height ?? 0.72) * ppu;
      const barW = (p.bar.width ?? 2.5) * ppu;
      tagPoint.copy(p.rig.actor.position);
      tagPoint.y += baseY;
      tagPoint.project(camera);
      const sx = (tagPoint.x * 0.5 + 0.5) * innerWidth;
      const sy = (-tagPoint.y * 0.5 + 0.5) * innerHeight;
      // Etiket ve görünen eylem çubuğu tek blok gibi istiflenir; böylece
      // sosyal çiftte birinin çubuğu diğerinin etiketinin üstüne binmez.
      const above = count ? barPx + LABEL_GAP : 0;
      tagBoxes.push({
        id: String(i),
        x: sx,
        top: sy - h / 2 - above,
        width: Math.max(w, count ? barW : 0),
        height: h + above,
        priority: p === selected ? 2 : p === hoveredPerson ? 1 : 0,
      });
    }
    const placements = stackTags(tagBoxes);
    const blockTop = new Map<Person, number>();
    for (const [i, p] of people.entries()) {
      p.tag.sprite.visible = !roofed;
      const lift = placements[i]?.lift ?? 0;
      const tagY = tagBase[i] + lift / ypp;
      if (p.tag.setLift) p.tag.setLift(tagY);
      else p.tag.sprite.position.y = tagY;
      const tagH = p.tag.height ?? 0.56;
      const barH = p.bar.height ?? 0.72;
      // Çubuk etiketin LABEL_GAP px üstünde durur; ekran ölçüsünü dünya y'sine çevir.
      p.bar.sprite.position.y =
        tagY + ((tagH / 2 + barH / 2) * ppu + LABEL_GAP) / ypp;
      const left = tagCounts[i];
      blockTop.set(
        p,
        tagY +
          (tagH * ppu * 0.5 + (left ? barH * ppu + LABEL_GAP : 0)) / ypp,
      );
      if (left ? p.bar.show(left.fill, left.text) : p.bar.hide()) dirty = true;
    }
    // Konuşma balonu, çiftin istiflenmiş etiket ve çubuklarının üstünde durur.
    const raised = new Set<Pair>();
    for (const p of people) {
      const pair = p.pair;
      if (!pair || pair.a !== p || raised.has(pair)) continue;
      raised.add(pair);
      const top = Math.max(
        blockTop.get(pair.a) ?? 0,
        blockTop.get(pair.b) ?? 0,
      );
      pair.bubble.position.y =
        top +
        (10 + 0.555 * ppu) / ypp +
        0.05 * Math.sin(pair.event.remaining * 5);
    }
    if (dirty)
      for (const { animal, view } of pets)
        if (view.root.visible) view.draw(animal.pose, camera);
    if (dirty) helper?.draw(building);
    if (dirty && visitorView.root.visible) {
      visitorView.root.scale.setScalar(visitor.size);
      visitorView.draw(visitor.pose, camera);
    }
    render({
      now,
      clock,
      walls,
      dirty: dirty || (!!rate && people.some((p) => p.route.length)),
      position,
      walking: !!selected?.route.length,
      mode: modes[modeIndex],
      quarter: cam.state().quarter,
      preview: building && buildTool === "roof",
      x: building || !position ? worldState.lotW / 2 : position.x,
      z: building || !position ? worldState.lotD / 2 : position.z,
    });
    dirty = false;
    requestAnimationFrame(frame);
  }
  // Yeni arayüz parçaları yalnızca güncel paket çalışınca görünür.
  document.querySelector<HTMLElement>("#menu-button")!.hidden = false;
  document.querySelector<HTMLElement>("#decorate-toggle")!.hidden = false;
  document.querySelector<HTMLElement>("#time")!.hidden = false;
  syncSpeed();
  showClock();
  // Only the Node integration build drives this loop with an explicit clock.
  if (HEADLESS) {
    if (absent) void flush();
    return {
      flush,
      robot,
      meals,
      book,
      people,
      pets,
      visitor,
      items,
      owner,
      grid,
      worldState,
      enqueue,
      evening,
      assignBed,
      queueWish, planStories, decisions, wallet, queueWork,
      select,
      stop,
      setBuilding,
      removeSelected,
      removePet,
      moveSelected,
      createPerson,
      // What a reload would read back, as plain data.
      snapshot: () =>
        JSON.parse(
          JSON.stringify({
            world: world(),
            characters: people.map((p) => p.record),
          }),
        ),
      get clock() {
        return clock;
      },
      setSpeed(rate: Speed) {
        speed = rate;
      },
      pause(value: boolean) {
        paused = value;
      },
      step(ms: number) {
        frame(last + ms);
      },
    };
  }
  renderer.domElement.addEventListener("webglcontextlost", () => {
    if (failed) return;
    failed = true;
    clearTimeout(saveTimer);
    store.freeze?.();
    debugLog("error", "WebGL bağlantısı kesildi", undefined, { plot: map.active, day: currentDay });
    blockGame("3D görüntü kesildi. Oyun durdu. Son kayda dönmek için sayfayı yenile.");
  });
  frame(last);
  ready = !failed;
  if (absent) void flush();
}
