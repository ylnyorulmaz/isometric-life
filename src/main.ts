import { apply, decay, effect, initialNeeds } from "./needs";
import { needsPanel } from "./hud";
import * as THREE from "three";
import {
  approachCells,
  gridFor,
  pathTo,
  shuffleLayout,
  type PathContext,
} from "./navigation";
import { worldScene } from "./worldscene";
import { pose, resetPose } from "./poses";
import { character } from "./actor";
import { addItem, loadItems, removeItem, type Item, type Cell } from "./items";
import { type Definition } from "./catalog";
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
  type WorldState,
} from "./world";
import { confirmDialog } from "./confirm";
import {
  attachWallStroke,
  createBuildTap,
  edgePreviewForTool,
} from "./buildsession";
import { pickEdge, type Edge } from "./edges";
import { createUndo } from "./undo";
import {
  calendarOnGameDay,
  formatCalendarUi,
  seasonDecayModifiers,
  seasonForIsoDate,
} from "./season";
import { openStore } from "./store";
import { priority, tryActions } from "./ai";
import {
  activeRate,
  advance,
  formatClock,
  isNight,
  MINUTES_PER_DAY,
  sanitizeClock,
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
const who = document.querySelector<HTMLElement>("#who")!;
const instruction = "Zemine tıkla · Sürükleyerek kaydır";
const buildHint = "İnşaat: kenara tıkla/sürükle · Ctrl+Z geri al · D mod";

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
  const warning = document.querySelector<HTMLElement>("#save-warning")!;
  if (!store.persistent)
    warning.textContent =
      "Kalıcı kayıt kapalı. İlerleme yalnızca bu oturumda saklanır.";
  let clock = sanitizeClock(saved.world?.clock);
  let speed: Speed = sanitizeSpeed(saved.world?.speed);
  let paused = saved.world?.paused === true;
  let activeMs = 0,
    last = performance.now();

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
  let undo = createUndo();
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
    item.model.rotation.y = (item.rot * Math.PI) / 2;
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
        const ok = edgePreviewForTool(
          buildTool,
          detail.edge,
          worldState.lotW,
          worldState.lotD,
        );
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
      savedAt: Date.now(),
      paused,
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
      if (store.persistent) warning.textContent = "";
    } catch (error) {
      warning.textContent =
        "Kayıt başarısız. Tekrar denenecek. Sayfayı kapatmayın.";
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
    if (building) void buildTap(event);
    else tap(event);
  }
  let buildTap: (event: PointerEvent) => Promise<void> = async () => {};
  const cam = controls(renderer, camera, walls, handleTap, invalidate);
  function syncParcelCamera() {
    cam.setParcelCenter(worldState.lotW, worldState.lotD);
  }
  function seasonModifiers() {
    const gameDay = Math.floor(clock / MINUTES_PER_DAY);
    const iso = calendarOnGameDay(worldState.calendarStart, gameDay);
    return seasonDecayModifiers(seasonForIsoDate(iso));
  }

  let timer: number;
  function notice(message: string, ms = 1700) {
    clearTimeout(timer);
    hint.textContent = message;
    timer = setTimeout(() => (hint.textContent = instruction), ms);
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
    pace.textContent = building
      ? "inşaat — zaman durdu"
      : paused
        ? "duraklatıldı"
        : sleeping
          ? "uyurken zaman hızlandı"
          : "";
    dirty = true;
  }
  function setSpeed(next: Speed) {
    last = performance.now();
    speed = next;
    paused = false;
    syncSpeed();
    saveSoon();
  }
  function togglePause() {
    last = performance.now();
    paused = !paused;
    saveSoon();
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
  let shownDay = "";
  function showClock() {
    const { time } = formatClock(clock);
    const ui = formatCalendarUi(
      clock,
      worldState.calendarStart,
      time,
      worldState.timeZone,
    );
    if (ui.clockLine !== shownClock) {
      shownClock = ui.clockLine;
      clockText.textContent = ui.clockLine;
    }
    if (ui.dayLine !== shownDay) {
      shownDay = ui.dayLine;
      dayText.textContent = ui.dayLine;
    }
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
    cancel.hidden = !(choosing || person?.pending || person?.route.length);
    progress.hidden = !person?.pending || person.route.length > 0;
  }
  function select(person: Person) {
    if (selected === person) return;
    selected = person;
    person.hold = activeMs + 10000;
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
  select(
    people.find((p) => p.record.id === saved.world?.selected) ?? people[0],
  );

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
      const night = isNight(clock);
      const started = tryActions(
        items,
        (item, a) =>
          owner.has(item) ? 0 : priority(a, person.record.needs, night),
        (item, i) => useItem(person, item, i),
      );
      if (!started) person.hold = now + 1500;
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
    dirty = true;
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
      nextRot === 1 ? [item.d, item.w] : [item.data.size[0], item.data.size[1]];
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
    person.hold = activeMs + 15000;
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
    if (building) return;
    person.hold = activeMs + 15000;
    if (
      !tryActions(
        items,
        (item, a) =>
          owner.has(item) && owner.get(item) !== person ? 0 : effect(a, key),
        (item, i) => useItem(person, item, i),
      )
    )
      notice("Ulaşılabilir boş eşya yok.");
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
      person.hold = activeMs + 15000;
      if (!move(person, goal)) return notice("Bu kareye yol yok.");
      clearPending(person);
      choosing = undefined;
      actions.hidden = true;
      return;
    }
    person.hold = activeMs + 15000;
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
  const buildDeps = () => ({
    scene,
    catalog: CATALOG,
    world: worldState,
    items,
    undo,
    rememberStructure,
    getTool: () => buildTool,
    getPlaceId: () => placeId,
    getPlaceRot: () => placeRot,
    getFloorPaint: () => floorPaint,
    getWallPaint: () => wallPaint,
    getBuildItem: () => buildItem,
    setBuildItem: (item: Item | undefined) => {
      buildItem = item;
    },
    getSkipWallTap: () => skipWallTap,
    setSkipWallTap: (v: boolean) => {
      skipWallTap = v;
    },
    pick,
    pickDetail,
    findItem,
    layoutRects,
    fitOpts,
    moveDecor,
    refreshWorld,
    wallsSync: () => walls.sync(),
    saveSoon,
    notice,
    showEdgePreview: walls.showEdgePreview,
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
  // `forced` oyuncu emridir: başka bir karakterin rezervasyonunu bozar.
  // Otonom istekler dolu eşyayı kullanmaz ve başarısız olursa false döner.
  function useItem(person: Person, item: Item, index: number, forced = false) {
    const mine = person === selected;
    const held = owner.get(item);
    if (held && held !== person && !forced) return false;
    if (!item.data.interactions.length) {
      if (mine) notice(item.data.name);
      return false;
    }
    const edges = approachCells(
      item,
      person.route[0] || person.record.cell,
      pathCtx(),
    );
    if (
      !edges.some(
        (p) =>
          grid.isWalkableAt(...p) && !occupied(person, p) && move(person, p),
      )
    ) {
      if (mine && forced) notice("Yol yok.");
      return false;
    }
    if (held && held !== person) {
      clearPending(held);
      held.route = held.route.slice(0, 1);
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
      item.data.name +
      " · " +
      action.action +
      (person.route.length ? " …" : "");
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
      pose(
        person.rig,
        pending.item,
        action.animation,
        value,
        pending.remaining,
      );
      dirty = true;
      const text = action.action + " · " + Math.ceil(pending.remaining) + " sn";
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
    last = performance.now();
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
        person.route = [];
        const [x, z] = person.record.cell;
        person.rig.actor.position.set(x + 0.5, 0.05, z + 0.5);
      }
      hint.textContent = buildHint;
    }
    shuffle.disabled = active;
    syncSpeed();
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
      syncParcelCamera();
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
      undo = createUndo();
      Object.assign(worldState, newParcel(id, CATALOG));
      await reloadFurnitureFromState();
      syncParcelCamera();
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

  last = performance.now();
  document.addEventListener("visibilitychange", () => {
    last = performance.now();
    if (document.hidden) void flush();
    else dirty = true;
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
    const rate = activeRate(speed, paused, building, document.hidden);
    elapsed += seconds;
    const napping = rate > 0 && people.length > 0 && people.every(isSleeping);
    if (napping !== sleeping) {
      sleeping = napping;
      syncSpeed();
    }
    const mods = seasonModifiers();
    if (rate > 0) {
      activeMs += seconds * 1000;
      clock = advance(clock, seconds, rate, sleeping);
      think(activeMs);
      for (const person of people) {
        decay(person.record.needs, seconds * rate, mods);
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
  hint.textContent = "Oda veya kayıt yüklenemedi. Kayıt üzerine yazılmadı.";
});
