import {
  apply,
  decay,
  effect,
  initialNeeds,
  MAX_AWAY_SECONDS,
} from "./needs";
import { needsPanel } from "./hud";
import * as THREE from "three";
import { gridFor, pathTo, shuffleLayout, type PathContext } from "./navigation";
import { worldScene } from "./worldscene";
import { pose, resetPose } from "./poses";
import { character } from "./actor";
import { addItem, loadItems, removeItem, type Item, type Cell } from "./items";
import { N, type Definition } from "./catalog";
import { controls } from "./camera";
import { defaultLook, normalizeLook, type Look } from "./look";
import { nameTag } from "./labels";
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
  setFloor,
  setWallColor,
  type WorldState,
} from "./world";
import { confirmDialog } from "./confirm";
import { paintRun, setOpeningOnEdge, toggleEdge } from "./structure";
import { isPerimeterEdge, pickEdge, type Edge } from "./edges";
import { createUndo } from "./undo";
import { openStore } from "./store";
import { urgency } from "./ai";
import {
  advance,
  formatClock,
  isNight,
  sanitizeClock,
  sanitizeSpeed,
  type Speed,
} from "./time";
import {
  awaySeconds,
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
const who = document.querySelector<HTMLElement>("#who")!;
const instruction = "Zemine tıkla · Sürükleyerek kaydır";
const buildHint =
  "İnşaat: kenara tıkla/sürükle · Ctrl+Z geri al · D mod";

function describe(seconds: number) {
  const minutes = Math.max(1, Math.round(seconds / 60));
  if (minutes < 60) return minutes + " dakika";
  const rest = minutes % 60;
  return (
    Math.floor(minutes / 60) + " saat" + (rest ? " " + rest + " dakika" : "")
  );
}

type Person = {
  record: CharacterRecord;
  rig: ReturnType<typeof character>;
  tag: ReturnType<typeof nameTag>;
  route: Cell[];
  pending?: { item: Item; index: number; remaining: number };
  phase: number;
  // Bu zamana kadar kendi başına karar vermez (oyuncu emrinden sonra).
  hold: number;
};

async function start() {
  const store = await openStore();
  const saved = await store.load();
  let clock = sanitizeClock(saved.world?.clock);
  let speed: Speed = sanitizeSpeed(saved.world?.speed);
  let paused = false;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-12, 12, 12, -12, 0.1, 100);
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch {
    hint.textContent = "Bu sahne için WebGL desteği gerekiyor.";
    return;
  }
  document.body.append(renderer.domElement);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const worldState = sanitizeWorld(saved.world, CATALOG);
  const walls = worldScene(scene, worldState);
  const items = await loadItems(scene, CATALOG, worldState.instances);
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
    return gridFor(worldState.lotW, worldState.lotD, items);
  }
  const undo = createUndo();
  function rememberStructure() {
    const edges = new Set(worldState.structure.edges);
    const openings = worldState.structure.openings.map((o) => ({ ...o }));
    undo.push(() => {
      worldState.structure.edges = edges;
      worldState.structure.openings = openings;
      refreshWorld();
      walls.sync();
      saveSoon();
    });
  }
  let grid = rebuildGrid();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const ray = new THREE.Raycaster(),
    point = new THREE.Vector3();
  function ring(color: number, inner = 0.32, outer = 0.46) {
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(inner, outer, 40),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.visible = false;
    scene.add(mesh);
    return mesh;
  }
  const target = ring(0x00ad58),
    hover = ring(0xffffff),
    marker = ring(0x214d41, 0.43, 0.53);

  function place(item: Item) {
    item.model.position.set(item.x + item.w / 2, 0, item.z + item.d / 2);
  }

  let building = false;
  let buildTool: BuildTool = "move";
  let buildItem: Item | undefined;
  let placeId = CATALOG[0]?.id ?? "plant";
  let placeRot: 0 | 1 = 0;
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
  let skipWallTap = false;
  canvas.onpointermove = (e) => {
    if (e.buttons || e.pointerType !== "mouse") return;
    dirty = true;
    const c = pick(e);
    if (building && c && (buildTool === "move" || buildTool === "place")) {
      let w = 1,
        d = 1;
      if (buildTool === "place") {
        const def = CATALOG.find((entry) => entry.id === placeId);
        if (!def) return;
        [w, d] = footprint(def, placeRot);
      } else if (!buildItem) return;
      else {
        w = buildItem.w;
        d = buildItem.d;
      }
      hover.visible = false;
      const ghostRect = anchorAt({ x: 0, z: 0, w, d }, c);
      const ok = fits(
        ghostRect,
        layoutRects(buildTool === "place" ? undefined : buildItem),
        fitOpts(),
      );
      ghost.scale.set(w, d, 1);
      ghost.position.set(ghostRect.x + w / 2, 0.045, ghostRect.z + d / 2);
      pickMaterial.color.setHex(ok ? 0x00ad58 : 0xb4482f);
      ghost.visible = true;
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
        ghost.visible = false;
        const ok =
          buildTool === "wall"
            ? !isPerimeterEdge(detail.edge, worldState.lotW, worldState.lotD)
            : isPerimeterEdge(detail.edge, worldState.lotW, worldState.lotD);
        walls.showEdgePreview(detail.edge, ok);
        return;
      }
    }
    walls.showEdgePreview(undefined, false);
    ghost.visible = false;
    hover.visible = !!c && grid.isWalkableAt(...c) && e.pointerType === "mouse";
    if (c && hover.visible) hover.position.set(c[0] + 0.5, 0.055, c[1] + 0.5);
  };
  const invalidate = () => {
    hover.visible = false;
    ghost.visible = false;
    walls.showEdgePreview(undefined, false);
    dirty = true;
  };
  canvas.onpointerleave = invalidate;

  // Furniture actions use the closest reachable free edge of the footprint.
  const actions = document.querySelector<HTMLElement>("#actions")!;
  const progress = document.querySelector<HTMLProgressElement>("#progress")!;
  const cancel = document.querySelector<HTMLButtonElement>("#cancel")!;
  let choosing: Item | undefined;
  const people: Person[] = [];
  let selected: Person | undefined;

  // Kayıt: ihtiyaçlar sürekli değiştiği için kısa aralıklarla yazılır.
  let saving = false,
    again = false,
    resetting = false,
    hiddenAt = 0,
    saveTimer: number;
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
      camera: cam.state(),
      selected: selected?.record.id ?? 0,
      savedAt: document.hidden && hiddenAt ? hiddenAt : Date.now(),
      clock,
      speed,
    });
  };
  async function flush() {
    if (resetting || !selected) return;
    if (saving) {
      again = true;
      return;
    }
    saving = true;
    try {
      await store.save(
        world(),
        people.map((person) => person.record),
      );
    } catch (error) {
      console.warn("Kayıt yazılamadı.", error);
    } finally {
      saving = false;
      if (again) {
        again = false;
        void flush();
      }
    }
  }
  function saveSoon() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => void flush(), 400);
  }

  function handleTap(event: PointerEvent) {
    if (building) buildTap(event);
    else tap(event);
  }
  const cam = controls(renderer, camera, walls, handleTap, invalidate);
  cam.restore(saved.world?.camera);
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (!building || buildTool !== "wall" || e.button !== 0) return;
      const detail = pickDetail(e);
      if (detail) wallStroke = detail.edge;
    },
    true,
  );
  canvas.addEventListener(
    "pointerup",
    (e) => {
      if (!building || buildTool !== "wall" || wallStroke === undefined) return;
      const start = wallStroke;
      const detail = pickDetail(e);
      wallStroke = undefined;
      if (!detail || detail.edge === start) return;
      rememberStructure();
      paintRun(
        worldState.structure,
        start,
        detail.edge,
        worldState.lotW,
        worldState.lotD,
        !e.altKey,
      );
      refreshWorld();
      saveSoon();
      skipWallTap = true;
    },
    true,
  );

  let timer: number;
  function notice(message: string, ms = 1700) {
    clearTimeout(timer);
    hint.textContent = message;
    timer = setTimeout(() => (hint.textContent = instruction), ms);
  }
  // Uzakta geçen süre 24 saati aşarsa yalnızca 24 saatlik düşüş uygulanır.
  function awayNotice(seconds: number) {
    if (seconds < 60) return;
    notice(
      seconds >= MAX_AWAY_SECONDS
        ? "24 saatten uzun uzaktaydın; ihtiyaçlar 24 saatlik düşüş kadar azaldı."
        : describe(seconds) + " uzaktaydın; ihtiyaçlar bu süre kadar azaldı.",
      4500,
    );
  }

  // Oyun içi saat, takvim ve hız denetimleri.
  const clockText = document.querySelector<HTMLElement>("#clock")!,
    dayText = document.querySelector<HTMLElement>("#day")!,
    pace = document.querySelector<HTMLElement>("#pace")!;
  const speedButtons = [
    ...document.querySelectorAll<HTMLButtonElement>("#speed button"),
  ];
  let sleeping = false;
  function syncSpeed() {
    for (const button of speedButtons) {
      const value = button.dataset.speed;
      const active =
        value === "pause" ? paused : !paused && Number(value) === speed;
      button.setAttribute("aria-pressed", String(active));
    }
    pace.textContent = paused
      ? "duraklatıldı"
      : sleeping
        ? "uyurken zaman hızlandı"
        : "";
    dirty = true;
  }
  function setSpeed(next: Speed) {
    speed = next;
    paused = false;
    syncSpeed();
    saveSoon();
  }
  function togglePause() {
    paused = !paused;
    syncSpeed();
  }
  for (const button of speedButtons)
    button.onclick = () => {
      const value = button.dataset.speed;
      if (value === "pause") togglePause();
      else setSpeed(Number(value) as Speed);
      button.blur();
    };
  window.addEventListener("keydown", (e) => {
    const target = e.target as HTMLElement | null;
    const typing =
      target?.isContentEditable ||
      /^(INPUT|TEXTAREA|SELECT)$/.test(target?.tagName ?? "") ||
      !!document.querySelector("dialog[open]");
    if (
      building &&
      (e.ctrlKey || e.metaKey) &&
      !e.shiftKey &&
      e.key.toLowerCase() === "z" &&
      !typing
    ) {
      e.preventDefault();
      if (undo.pop()) notice("Geri alındı.", 900);
      else notice("Geri alınacak adım yok.", 900);
      return;
    }
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (typing) return;
    if (e.key === " ") {
      e.preventDefault();
      togglePause();
    } else if (e.key === "1" || e.key === "2" || e.key === "3")
      setSpeed(Number(e.key) as Speed);
    else if (e.key.toLowerCase() === "d") setBuilding(!building);
  });
  let shownClock = "";
  function showClock() {
    const { time, day, weekday } = formatClock(clock);
    const text = weekday + " · " + time;
    if (text === shownClock) return;
    shownClock = text;
    clockText.textContent = text;
    dayText.textContent = "Gün " + day;
  }
  function paintSky(night: number) {
    const mix = (day: number, dark: number) =>
      Math.round(day + (dark - day) * night);
    document.body.style.background =
      "radial-gradient(ellipse at 50% 40%, rgb(" +
      [mix(255, 26), mix(249, 34), mix(234, 56)].join(",") +
      "), rgb(" +
      [mix(235, 15), mix(223, 21), mix(206, 36)].join(",") +
      "))";
  }

  function spawn(record: CharacterRecord): Person {
    const rig = character(scene, record.look);
    const [x, z] = record.cell;
    rig.actor.position.set(x + 0.5, 0.05, z + 0.5);
    const tag = nameTag(record.name);
    rig.actor.add(tag.sprite);
    return { record, rig, tag, route: [], phase: 0, hold: 0 };
  }
  function refreshUi() {
    const person = selected;
    cancel.hidden = !(
      choosing ||
      person?.pending ||
      person?.route.length
    );
    progress.hidden = !person?.pending || person.route.length > 0;
  }
  function select(person: Person) {
    if (selected === person) return;
    selected = person;
    person.hold = performance.now() + 10000;
    for (const p of people) p.tag.update(p.record.name, p === person);
    who.textContent = person.record.name;
    choosing = undefined;
    actions.hidden = true;
    status.textContent = "";
    marker.visible = true;
    refreshUi();
    dirty = true;
    saveSoon();
  }

  const taken: Cell[] = [];
  const records = saved.characters.length
    ? saved.characters.slice(0, MAX_CHARACTERS).map(sanitizeRecord)
    : [
        {
          name: "Sakin",
          look: defaultLook,
          needs: initialNeeds(),
          cell: [0, 0] as Cell,
          createdAt: Date.now(),
        },
      ];
  for (const record of records) {
    const [x, z] = record.cell;
    const free =
      grid.isWalkableAt(x, z) &&
      !taken.some(([a, b]) => a === x && b === z);
    record.cell = free
      ? record.cell
      : (freeCell((a, b) => grid.isWalkableAt(a, b), taken) ?? [0, 0]);
    taken.push(record.cell);
    people.push(spawn(record));
  }
  // Kapalıyken geçen süre ihtiyaçları düşürür; en fazla 24 saat sayılır.
  const away = awaySeconds(saved.world?.savedAt);
  for (const person of people) decay(person.record.needs, away);
  select(people.find((p) => p.record.id === saved.world?.selected) ?? people[0]);

  // Diğer karakterlerin durduğu ve gittiği kareler planlamada kapalıdır.
  function reservedFor(person: Person) {
    const reserved = grid.clone();
    for (const other of people) {
      if (other === person) continue;
      for (const cell of [other.record.cell, other.route.at(-1)])
        if (cell) reserved.setWalkableAt(cell[0], cell[1], false);
    }
    return reserved;
  }
  const occupied = (person: Person, [x, z]: Cell) =>
    people.some(
      (other) =>
        other !== person &&
        [other.record.cell, other.route.at(-1)].some(
          (cell) => cell && cell[0] === x && cell[1] === z,
        ),
    );

  // Her eşyayı aynı anda tek karakter kullanır.
  const owner = new WeakMap<Item, Person>();
  function release(person: Person) {
    for (let i = 0; i < items.length; i++)
      if (owner.get(items[i]) === person) owner.delete(items[i]);
  }
  const found = { item: undefined as Item | undefined, index: 0 };
  // Karakterin en acil ihtiyacını gideren, boş ve kullanılabilir eylem.
  function bestFor(person: Person) {
    const needs = person.record.needs;
    const night = isNight(clock);
    let best = 0;
    found.item = undefined;
    for (let i = 0; i < items.length; i++) {
      const item = items[i],
        held = owner.get(item);
      if (held && held !== person) continue;
      const list = item.data.interactions;
      for (let j = 0; j < list.length; j++) {
        let value = urgency(list[j], needs);
        if (night && list[j].animation === "sleep") value = value * 3 + 1;
        if (value > best) {
          best = value;
          found.item = item;
          found.index = j;
        }
      }
    }
    return found.item;
  }
  // Kademeli karar: saniyede en fazla bir boşta duran karakter harekete geçer.
  let cursor = 0,
    thoughtAt = 0;
  function think(now: number) {
    if (now - thoughtAt < 1500) return;
    thoughtAt = now;
    for (let n = 0; n < people.length; n++) {
      const person = people[(cursor + n) % people.length];
      if (person.route.length || person.pending || now < person.hold) continue;
      cursor = (cursor + n + 1) % people.length;
      const item = bestFor(person);
      if (item && !useItem(person, item, found.index)) person.hold = now + 5000;
      return;
    }
  }

  function clearPending(person: Person) {
    const item = person.pending?.item;
    person.pending = undefined;
    release(person);
    resetPose(person.rig, item);
    dirty = true;
    if (person !== selected) return;
    status.textContent = "";
    refreshUi();
  }
  function layoutRects(except?: Item) {
    return items
      .filter((item) => item !== except)
      .map(({ x, z, w, d }) => ({ x, z, w, d }));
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
    grid = rebuildGrid();
    walls.sync();
    syncInstances();
  }
  async function reloadFurnitureFromState() {
    for (const item of items.splice(0)) removeItem(scene, item);
    items.push(...(await loadItems(scene, CATALOG, worldState.instances)));
    for (const item of items) place(item);
    buildItem = undefined;
    refreshWorld();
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
      person.route = [cell];
      clearPending(person);
      person.rig.actor.position.set(cell[0] + 0.5, 0, cell[1] + 0.5);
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
  function moveDecor(item: Item, x: number, z: number) {
    const rect = { x, z, w: item.w, d: item.d };
    if (!fits(rect, layoutRects(item), fitOpts())) {
      notice("Buraya yerleştirilemez.");
      return false;
    }
    applyLayout(item, rect);
    notice(item.data.name + " taşındı.", 1200);
    return true;
  }
  function rotateDecor(item: Item) {
    const nextRot = item.rot ? 0 : 1;
    const [w, d] =
      nextRot === 1
        ? [item.d, item.w]
        : [item.data.size[0], item.data.size[1]];
    const rect = rotated({ x: item.x, z: item.z, w: item.w, d: item.d });
    const trial = { ...rect, w, d };
    if (!fits(trial, layoutRects(item), fitOpts())) {
      notice("Döndürülemez; yer yok.");
      return false;
    }
    item.rot = nextRot;
    applyLayout(item, { x: trial.x, z: trial.z, w, d });
    notice(item.data.name + " döndürüldü.", 1200);
    return true;
  }
  function halt(person: Person, message: string) {
    person.route = [];
    clearPending(person);
    if (person !== selected) return;
    target.visible = false;
    notice(message);
  }
  function stop() {
    const person = selected;
    if (!person) return;
    clearPending(person);
    person.route = person.route.slice(0, 1);
    person.hold = performance.now() + 15000;
    choosing = undefined;
    actions.hidden = true;
    target.visible = false;
    refreshUi();
    notice("İptal edildi.");
  }
  cancel.onclick = stop;
  window.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      !cancel.hidden &&
      !document.querySelector("dialog[open]")
    )
      stop();
  });

  const update = needsPanel((key) => {
    const person = selected;
    if (!person) return;
    const options = items.flatMap((item) =>
      item.data.interactions.map((action, index) => ({
        item,
        index,
        gain: effect(action, key),
      })),
    );
    const best = options.sort((a, b) => b.gain - a.gain)[0];
    if (!best || best.gain <= 0) return notice("Uygun eşya yok.");
    person.hold = performance.now() + 15000;
    useItem(person, best.item, best.index, true);
  });
  update(selected!.record.needs);

  function move(person: Person, goal: Cell) {
    const from = person.route[0] || person.record.cell;
    const path = pathTo(reservedFor(person), from, goal, pathCtx());
    if (!path.length) return false;
    person.route = person.route.length ? path : path.slice(1);
    dirty = true;
    if (person !== selected) return true;
    target.position.set(goal[0] + 0.5, 0.065, goal[1] + 0.5);
    target.visible = true;
    hover.visible = false;
    return true;
  }
  const isVisible = (object: THREE.Object3D) => {
    for (let node: THREE.Object3D | null = object; node; node = node.parent)
      if (!node.visible) return false;
    return true;
  };
  function personOf(object: THREE.Object3D) {
    for (let node: THREE.Object3D | null = object; node; node = node.parent)
      for (const person of people) if (person.rig.actor === node) return person;
  }
  function tap(event: PointerEvent) {
    const person = selected;
    if (!person) return;
    const goal = pick(event);
    // Karaktere ya da isim etiketine dokunmak onu seçer.
    const hit = ray
      .intersectObjects(
        people.map((p) => p.rig.actor),
        true,
      )
      .find((entry) => isVisible(entry.object));
    const owner = hit && personOf(hit.object);
    if (owner) {
      if (owner !== person) select(owner);
      return;
    }
    const hits = ray.intersectObjects(
      items.map((i) => i.model),
      true,
    );
    let node: THREE.Object3D | null = hits[0]?.object;
    while (node && node.parent !== scene) node = node.parent;
    const item =
      items.find((i) => i.model === node) ??
      (goal &&
        items.find(
          (i) =>
            goal[0] >= i.x &&
            goal[0] < i.x + i.w &&
            goal[1] >= i.z &&
            goal[1] < i.z + i.d,
        ));
    if (!item) {
      if (!goal) return;
      if (!grid.isWalkableAt(...goal) || occupied(person, goal))
        return notice("Bu kareye yol yok.");
      person.hold = performance.now() + 15000;
      if (!move(person, goal)) return notice("Bu kareye yol yok.");
      clearPending(person);
      choosing = undefined;
      actions.hidden = true;
      return;
    }
    person.hold = performance.now() + 15000;
    if (item.data.interactions.length <= 1)
      return useItem(person, item, 0, true);
    clearPending(person);
    person.route = person.route.slice(0, 1);
    target.visible = false;
    choosing = item;
    actions.replaceChildren();
    actions.hidden = false;
    status.textContent = item.data.name;
    item.data.interactions.forEach((action, index) => {
      const choice = document.createElement("button");
      choice.textContent = action.action + " · " + action.duration + " sn";
      choice.onclick = () => useItem(person, item, index, true);
      actions.append(choice);
    });
    refreshUi();
  }
  function findItem(event: PointerEvent) {
    const hits = ray.intersectObjects(
      items.map((i) => i.model),
      true,
    );
    let node: THREE.Object3D | null = hits[0]?.object;
    while (node && node.parent !== scene) node = node.parent;
    return items.find((i) => i.model === node);
  }
  async function buildTap(event: PointerEvent) {
    const goal = pick(event);
    const item = findItem(event);
    if (buildTool === "erase" && item) {
      removeItem(scene, item);
      items.splice(items.indexOf(item), 1);
      refreshWorld();
      saveSoon();
      notice(item.data.name + " kaldırıldı.");
      return;
    }
    if (buildTool === "move") {
      if (item) {
        buildItem = item;
        notice(item.data.name + " seçildi.", 1100);
        return;
      }
      if (!buildItem || !goal) return;
      const preview = anchorAt(buildItem, goal);
      moveDecor(buildItem, preview.x, preview.z);
      return;
    }
    if (buildTool === "place" && goal) {
      const def = CATALOG.find((entry) => entry.id === placeId);
      if (!def) return;
      const [w, d] = footprint(def, placeRot);
      const preview = anchorAt({ x: 0, z: 0, w, d }, goal);
      if (!fits(preview, layoutRects(), fitOpts())) {
        notice("Buraya yerleştirilemez.");
        return;
      }
      const uid = def.id + "-" + Math.random().toString(36).slice(2, 8);
      const created = await addItem(
        scene,
        CATALOG,
        def,
        preview.x,
        preview.z,
        placeRot,
        uid,
      );
      items.push(created);
      refreshWorld();
      saveSoon();
      notice(def.name + " yerleştirildi.");
      return;
    }
    const detail = pickDetail(event);
    if (!detail) return;
    const { cell, edge } = detail;
    if (buildTool === "wall") {
      if (skipWallTap) {
        skipWallTap = false;
        return;
      }
      rememberStructure();
      if (
        !toggleEdge(worldState.structure, edge, worldState.lotW, worldState.lotD)
      ) {
        notice("Duvar değiştirilemedi.");
        return;
      }
      refreshWorld();
      walls.sync();
      saveSoon();
      return;
    }
    if (buildTool === "window") {
      rememberStructure();
      if (
        !setOpeningOnEdge(
          worldState.structure,
          edge,
          "window",
          worldState.lotW,
          worldState.lotD,
        )
      )
        notice("Buraya pencere konamaz.");
      else {
        refreshWorld();
        walls.sync();
        saveSoon();
      }
      return;
    }
    if (buildTool === "door") {
      rememberStructure();
      if (
        !setOpeningOnEdge(
          worldState.structure,
          edge,
          "door",
          worldState.lotW,
          worldState.lotD,
        )
      )
        notice("Buraya kapı konamaz.");
      else {
        refreshWorld();
        walls.sync();
        saveSoon();
      }
      return;
    }
    if (buildTool === "floor") {
      setFloor(worldState, cell, floorPaint);
      walls.sync();
      saveSoon();
      return;
    }
    if (buildTool === "paint") {
      if (!worldState.structure.edges.has(edge)) {
        notice("Önce duvar olmalı.");
        return;
      }
      rememberStructure();
      setWallColor(worldState, edge, wallPaint);
      walls.sync();
      saveSoon();
    }
  }
  // `forced` oyuncu emridir: başka bir karakterin rezervasyonunu bozar.
  // Otonom istekler dolu eşyayı kullanmaz ve başarısız olursa false döner.
  function useItem(person: Person, item: Item, index: number, forced = false) {
    const mine = person === selected;
    const held = owner.get(item);
    if (held && held !== person) {
      if (!forced) return false;
      clearPending(held);
      held.route = held.route.slice(0, 1);
    }
    if (!item.data.interactions.length) {
      if (mine) notice(item.data.name);
      return false;
    }
    const { x, z, w, d } = item;
    const edges: Cell[] = [];
    for (let a = x; a < x + w; a++) edges.push([a, z - 1], [a, z + d]);
    for (let b = z; b < z + d; b++) edges.push([x - 1, b], [x + w, b]);
    const [cx, cz] = person.route[0] || person.record.cell;
    // Prefer the appliance front, keeping the other edges as fallbacks.
    const dist = ([a, b]: Cell) => {
      const fridge = item.data.model === "fridge";
      const front = fridge ? a === x + w : b === z + d;
      // Buzdolabı kapağı menteşe tarafına açılır; karakter onun karşısında durur.
      const hinge = fridge && b === z;
      return (
        Math.hypot(a - cx, b - cz) + (front ? 0 : 2 * N) + (hinge ? N : 0)
      );
    };
    if (
      !edges
        .sort((a, b) => dist(a) - dist(b))
        .some(
          (p) =>
            grid.isWalkableAt(...p) && !occupied(person, p) && move(person, p),
        )
    ) {
      if (mine) notice("Yol yok.");
      return false;
    }
    const action = item.data.interactions[index];
    clearPending(person);
    owner.set(item, person);
    person.pending = { item, index, remaining: action.duration };
    if (!mine) return true;
    choosing = undefined;
    actions.hidden = true;
    progress.max = action.duration;
    progress.value = 0;
    status.textContent =
      item.data.name + " · " + action.action + (person.route.length ? " …" : "");
    refreshUi();
    return true;
  }
  function interact(person: Person, dt: number) {
    const pending = person.pending;
    if (!pending) return;
    pending.remaining -= dt;
    const action = pending.item.data.interactions[pending.index];
    const mine = person === selected;
    if (pending.remaining > 0) {
      const value = action.duration - pending.remaining;
      if (mine) {
        progress.hidden = false;
        target.visible = false;
        progress.value = value;
      }
      pose(person.rig, pending.item, action.animation, value, pending.remaining);
      dirty = true;
      const text =
        action.action + " · " + Math.ceil(pending.remaining) + " sn";
      if (mine && status.textContent !== text) status.textContent = text;
      return;
    }
    apply(person.record.needs, action);
    clearPending(person);
    if (mine) {
      update(person.record.needs);
      status.textContent = "✓ " + action.action;
    }
    saveSoon();
  }

  // Arada en az bir hücre bırakarak geçitleri açık tut.
  shuffle.onclick = () => {
    const protectedCells = people.flatMap((p) =>
      [p.record.cell, p.route[0]].filter((cell): cell is Cell => !!cell),
    );
    const next = shuffleLayout(
      worldState.lotW,
      worldState.lotD,
      items,
      protectedCells,
    );
    if (!next) return notice("Yeni düzen için tekrar dene.");
    next.forEach((p, i) => {
      Object.assign(items[i], p);
      place(items[i]);
    });
    refreshWorld();
    for (const person of people) {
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
    const { actor, body, legs, arms } = person.rig;
    const route = person.route;
    if (route.length) {
      const [x, z] = route[0];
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
        if (!path.length) halt(person, "Yol kapandı.");
        else person.route = path.slice(1);
        return;
      }
      const dx = x + 0.5 - actor.position.x,
        dz = z + 0.5 - actor.position.z;
      const distance = Math.hypot(dx, dz),
        step = Math.min(distance, dt * 4);
      const angle = Math.atan2(dx, dz) - actor.rotation.y;
      actor.rotation.y +=
        Math.atan2(Math.sin(angle), Math.cos(angle)) * (1 - Math.exp(-19 * dt));
      if (step >= distance) {
        actor.position.set(x + 0.5, 0.05, z + 0.5);
        person.record.cell = route.shift()!;
      } else {
        actor.position.x += (step * dx) / distance;
        actor.position.z += (step * dz) / distance;
      }
      person.phase += step * 4.2;
      dirty = true;
    }
    const swing = person.route.length ? Math.sin(person.phase) * 0.55 : 0;
    legs[0].rotation.x = arms[1].rotation.x = swing;
    legs[1].rotation.x = arms[0].rotation.x = -swing;
    body.position.y = Math.abs(swing) * 0.11;
  }

  function createPerson(name: string, look: Look) {
    const reserved = people.flatMap((p) =>
      [p.record.cell, p.route.at(-1)].filter((cell): cell is Cell => !!cell),
    );
    const cell =
      people.length < MAX_CHARACTERS
        ? freeCell((a, b) => grid.isWalkableAt(a, b), reserved)
        : undefined;
    if (!cell) return notice("Oda dolu.");
    const record: CharacterRecord = {
      name: sanitizeName(name, "Sakin " + (people.length + 1)),
      look: normalizeLook(look),
      needs: initialNeeds(),
      cell,
      createdAt: Date.now(),
    };
    const person = spawn(record);
    people.push(person);
    select(person);
    void flush();
    notice(record.name + " odaya katıldı.");
  }
  function removeSelected() {
    const person = selected;
    if (!person || people.length <= 1) return;
    clearPending(person);
    scene.remove(person.rig.actor);
    person.tag.dispose();
    people.splice(people.indexOf(person), 1);
    selected = undefined;
    select(people[0]);
    void flush();
    notice(person.record.name + " silindi.");
  }
  async function newGame() {
    resetting = true;
    clearTimeout(saveTimer);
    try {
      await store.clear();
    } catch (error) {
      console.error(error);
      resetting = false;
      return notice("Sıfırlanamadı.");
    }
    location.reload();
  }
  let buildUi!: ReturnType<typeof openBuild>;
  function setBuilding(active: boolean) {
    building = active;
    if (!active) {
      buildItem = undefined;
      ghost.visible = false;
      hint.textContent = instruction;
    } else {
      choosing = undefined;
      actions.hidden = true;
      target.visible = false;
      for (const person of people) {
        clearPending(person);
        person.route = person.route.slice(0, 1);
      }
      hint.textContent = buildHint;
    }
    shuffle.disabled = active;
    refreshUi();
    buildUi.refresh();
    dirty = true;
  }
  const menu = openMenu({
    status: () => ({
      count: people.length,
      max: MAX_CHARACTERS,
      persistent: store.persistent,
    }),
    create: () => creator.open(),
    remove: removeSelected,
    reset: () => void newGame(),
  });
  buildUi = openBuild({
    isActive: () => building,
    setActive: (active) => {
      if (active) menu.close();
      setBuilding(active);
    },
    tool: () => buildTool,
    setTool: (tool) => {
      buildTool = tool;
      buildUi.refresh();
    },
    catalog: () => CATALOG,
    placeId: () => placeId,
    setPlaceId: (id) => {
      placeId = id;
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
      walls.sync();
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
      Object.assign(worldState, newParcel(id, CATALOG));
      await reloadFurnitureFromState();
      walls.sync();
      repositionPeople();
      saveSoon();
      buildUi.refresh();
      notice("Parsel güncellendi.");
    },
    undo: () => {
      if (undo.pop()) notice("Geri alındı.", 900);
      else notice("Geri alınacak adım yok.", 900);
    },
  });
  document.querySelector<HTMLButtonElement>("#build-rotate")!.onclick = () => {
    if (building && buildTool === "place" && !buildItem) {
      placeRot = placeRot ? 0 : 1;
      dirty = true;
      return;
    }
    if (buildItem) rotateDecor(buildItem);
  };
  const creator = openCreator({
    suggestName: () => "Sakin " + (people.length + 1),
    save: createPerson,
  });

  hint.textContent = instruction;
  shuffle.disabled = false;
  awayNotice(away);
  let last = performance.now();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      hiddenAt = Date.now();
      void flush();
      return;
    }
    // Sekme arka plandayken geçen süre de aynı kurala tabidir.
    const seconds = awaySeconds(hiddenAt);
    hiddenAt = 0;
    last = performance.now();
    for (const person of people) decay(person.record.needs, seconds);
    if (selected) update(selected.record.needs);
    dirty = true;
    awayNotice(seconds);
  });
  window.addEventListener("pagehide", () => void flush());
  setInterval(() => {
    if (!document.hidden) void flush();
  }, 3000);
  let elapsed = 0,
    skyClock = -1,
    skyAt = 0;
  const isSleeping = (person: Person) => {
    const pending = person.pending;
    return (
      !!pending &&
      !person.route.length &&
      pending.item.data.interactions[pending.index].animation === "sleep"
    );
  };
  function frame(now: number) {
    if (document.hidden) {
      last = now;
      requestAnimationFrame(frame);
      return;
    }
    const seconds = Math.max(0, (now - last) / 1000);
    const dt = Math.min(0.05, seconds);
    // Duraklatılmışsa hiçbir şey ilerlemez; uyurken yalnızca saat hızlanır.
    const rate = paused ? 0 : speed;
    elapsed += seconds;
    const napping = rate > 0 && people.some(isSleeping);
    if (napping !== sleeping) {
      sleeping = napping;
      syncSpeed();
    }
    clock = advance(clock, seconds, rate, sleeping);
    if (rate > 0 && !building) {
      think(now);
      for (const person of people) {
        decay(person.record.needs, seconds * rate);
        walk(person, dt * rate);
        if (!person.route.length) interact(person, seconds * rate);
      }
    }
    if (elapsed >= 0.2 && selected) {
      update(selected.record.needs);
      elapsed = 0;
    }
    showClock();
    // Işık yalnızca birkaç oyun dakikası ilerleyince yenilenir; boşta duran
    // sahnede kendiliğinden kare çizimi tetiklemez.
    if (Math.abs(clock - skyClock) >= 5 && now - skyAt > 120) {
      skyClock = clock;
      skyAt = now;
      paintSky(walls.update(clock));
      dirty = true;
    }
    last = now;
    if (dirty || (rate > 0 && people.some((person) => person.route.length))) {
      const person = selected;
      if (person) {
        marker.position.set(
          person.rig.actor.position.x,
          0.06,
          person.rig.actor.position.z,
        );
        target.scale.setScalar(
          person.route.length ? 0.94 + 0.07 * Math.sin(now * 0.006) : 1,
        );
      }
      renderer.render(scene, camera);
      dirty = false;
    }
    requestAnimationFrame(frame);
  }
  // Yeni arayüz parçaları yalnızca güncel paket çalışınca görünür.
  document.querySelector<HTMLElement>("#menu-button")!.hidden = false;
  document.querySelector<HTMLElement>("#decorate-toggle")!.hidden = false;
  document.querySelector<HTMLElement>("#time")!.hidden = false;
  syncSpeed();
  showClock();
  frame(last);
}
start().catch((error) => {
  console.error(error);
  hint.textContent = "Oda yüklenemedi.";
});