import type { Turn } from "./rotation.ts";
// İnşaat modu: duvar/eşya araçları ve kenar sürükleme.
import { money, purchase, sell, type Wallet } from "./economy.ts";
import type { BuildTool } from "./build.ts";
import type { Definition } from "./catalog.ts";
import type { Edge } from "./edges.ts";
import { isPerimeterEdge, pickEdge } from "./edges.ts";
import {
  addItem,
  removeItem,
  type Cell,
  type Item,
  type Rect,
} from "./items.ts";
import { anchorAt, fits } from "./placement.ts";
import { paintRun, setOpeningOnEdge, toggleEdge } from "./structure.ts";

import { footprint, setFloor, setWallColor, type WorldState } from "./world.ts";

export type BuildPickDetail = { cell: Cell; edge: Edge };

export type BuildSessionDeps = {
  wallet: Wallet;
  day: () => number;
  scene: THREE.Scene;
  catalog: Definition[];
  world: WorldState;
  items: Item[];

  getTool: () => BuildTool;
  getPlaceId: () => string;
  getPlaceRot: () => Turn;
  getFloorPaint: () => string;
  getWallPaint: () => string;
  getBuildItem: () => Item | undefined;
  setBuildItem: (item: Item | undefined) => void;

  pick: (e: { clientX: number; clientY: number }) => Cell | undefined;
  pickDetail: (e: {
    clientX: number;
    clientY: number;
  }) => BuildPickDetail | undefined;
  findItem: (e: PointerEvent) => Item | undefined;
  layoutRects: (
    except?: Item,
  ) => { x: number; z: number; w: number; d: number }[];
  fitOpts: () => object;
  placeable?: (def: Definition, rect: Rect, except?: Item) => boolean;
  moveDecor: (item: Item, x: number, z: number) => boolean;
  refreshWorld: () => void;
  wallsSync: () => void;
  saveSoon: () => void;
  notice: (msg: string, ms?: number) => void;
  showEdgePreview: (edge: Edge | undefined, ok: boolean) => void;
  // Yeni bir eşya yerleştirildiğinde günlük hedefi ilerletir.
  onPlace?: (def: Definition, item: Item) => void;
  accessBlock?: (def: Definition, rect: Rect, rot: Turn) => string | undefined;
  accessWarning?: (item: Item) => string | undefined;
};

export function attachWallStroke(
  canvas: HTMLCanvasElement,
  deps: BuildSessionDeps & {
    isBuilding: () => boolean;
    getTool: () => BuildTool;
    getWallStroke: () => Edge | undefined;
    setWallStroke: (e: Edge | undefined) => void;
  },
) {
  canvas.addEventListener("lostpointercapture", () =>
    deps.setWallStroke(undefined),
  );
  canvas.addEventListener("pointercancel", () => deps.setWallStroke(undefined));
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (!deps.isBuilding() || deps.getTool() !== "wall" || e.button !== 0)
        return;
      // A second finger hands control to the camera and cancels the stroke.
      if (!e.isPrimary || deps.getWallStroke() !== undefined) {
        deps.setWallStroke(undefined);
        return;
      }
      const detail = deps.pickDetail(e);
      if (detail && e.isPrimary) {
        canvas.setPointerCapture(e.pointerId);
        deps.setWallStroke(detail.edge);
      }
    },
    true,
  );
  canvas.addEventListener(
    "pointerup",
    (e) => {
      if (!deps.isBuilding() || deps.getTool() !== "wall") return;
      if (!e.isPrimary) return;
      const start = deps.getWallStroke();
      if (start === undefined) return;
      const detail = deps.pickDetail(e);
      deps.setWallStroke(undefined);
      if (!detail) return;
      const erase =
        e.altKey ||
        document.querySelector("#wall-erase")?.getAttribute("aria-pressed") ===
          "true";
      if (detail.edge === start) {
        if (
          erase &&
          !deps.world.structure.edges.has(start) &&
          !deps.world.structure.openings.some((o) => o.edge === start)
        )
          return;
        if (
          toggleEdge(
            deps.world.structure,
            start,
            deps.world.lotW,
            deps.world.lotD,
          )
        ) {
          deps.refreshWorld();
          deps.saveSoon();
        }
        return;
      }

      paintRun(
        deps.world.structure,
        start,
        detail.edge,
        deps.world.lotW,
        deps.world.lotD,
        !erase,
      );
      deps.refreshWorld();
      deps.saveSoon();
    },
    true,
  );
}

export function createBuildTap(deps: BuildSessionDeps) {
  let placing=false;
  return async function buildTap(event: PointerEvent) {
    if(placing)return;
    const goal = deps.pick(event);
    const item = deps.findItem(event);
    const buildTool = deps.getTool();
    if (buildTool === "erase" && item) {
      const refund = sell(deps.wallet, deps.day(), item);
      removeItem(deps.scene, item);
      deps.items.splice(deps.items.indexOf(item), 1);
      deps.refreshWorld();
      deps.saveSoon();
      deps.notice(
        item.data.name +
          (refund ? " satıldı · +" + money(refund) : " kaldırıldı."),
      );
      return;
    }
    if (buildTool === "move") {
      if (item) {
        deps.setBuildItem(item);
        deps.notice(item.data.name + " seçildi.", 1100);
        return;
      }
      const buildItem = deps.getBuildItem();
      if (!buildItem || !goal) return;
      const preview = anchorAt(buildItem, goal);
      deps.moveDecor(buildItem, preview.x, preview.z);
      return;
    }
    if (buildTool === "place" && goal) {
      const def = deps.catalog.find((entry) => entry.id === deps.getPlaceId());
      if (!def) return;
      const [w, d] = footprint(def, deps.getPlaceRot());
      const preview = anchorAt({ x: 0, z: 0, w, d }, goal);
      const ok = deps.placeable
        ? deps.placeable(def, preview)
        : fits(preview, deps.layoutRects(), deps.fitOpts());
      if (!ok) {
        deps.notice(
          def.wall
            ? "Duvar süsleri bir duvarın yanındaki kareye asılır."
            : "Buraya yerleştirilemez.",
        );
        return;
      }
      if (!deps.wallet.sandbox && Math.ceil(def.price) > deps.wallet.balance)
        return deps.notice("Bütçe yetersiz · " + money(Math.ceil(def.price)));
      const rotation=deps.getPlaceRot();
      const blocked=deps.accessBlock?.(def,preview,rotation);
      if(blocked)return deps.notice(blocked);
      const uid = def.id + "-" + Math.random().toString(36).slice(2, 8);
      placing=true;
      try {
        const created = await addItem(
          deps.scene,
          deps.catalog,
          def,
          preview.x,
          preview.z,
          rotation,
          uid,
        );
        if (!purchase(deps.wallet, deps.day(), created)) {
          removeItem(deps.scene, created);
          return;
        }
        deps.items.push(created);
        deps.refreshWorld();
        deps.onPlace?.(def, created);
        deps.saveSoon();
        deps.notice(deps.accessWarning?.(created) ?? def.name + " yerleştirildi.");
      } finally { placing=false; }
      return;
    }
    const detail = deps.pickDetail(event);
    if (!detail) return;
    const { cell, edge } = detail;
    if (buildTool === "wall") {
      return;
    }
    if (
      buildTool !== "floor" &&
      deps.world.garden &&
      isPerimeterEdge(edge, deps.world.lotW, deps.world.lotD)
    )
      return;
    if (buildTool === "window") {
      if (
        !setOpeningOnEdge(
          deps.world.structure,
          edge,
          "window",
          deps.world.lotW,
          deps.world.lotD,
        )
      )
        deps.notice("Buraya pencere konamaz.");
      else {
        deps.refreshWorld();
        deps.wallsSync();
        deps.saveSoon();
      }
      return;
    }
    if (buildTool === "door") {
      if (
        !setOpeningOnEdge(
          deps.world.structure,
          edge,
          "door",
          deps.world.lotW,
          deps.world.lotD,
        )
      )
        deps.notice("Buraya kapı konamaz.");
      else {
        deps.refreshWorld();
        deps.wallsSync();
        deps.saveSoon();
      }
      return;
    }
    if (buildTool === "floor") {
      setFloor(deps.world, cell, deps.getFloorPaint());
      deps.wallsSync();
      deps.saveSoon();
      return;
    }
    if (buildTool === "paint") {
      if (!deps.world.structure.edges.has(edge)) {
        deps.notice("Önce duvar olmalı.");
        return;
      }

      setWallColor(deps.world, edge, deps.getWallPaint());
      deps.wallsSync();
      deps.saveSoon();
    }
  };
}

export function edgePreviewForTool(
  tool: BuildTool,
  edge: Edge,
  lotW: number,
  lotD: number,
) {
  if (tool === "wall") return !isPerimeterEdge(edge, lotW, lotD);
  if (tool === "window" || tool === "door" || tool === "paint")
    return !isPerimeterEdge(edge, lotW, lotD);
  return false;
}
