// İnşaat modu: duvar/eşya araçları ve kenar sürükleme.
import type { BuildTool } from "./build.ts";
import type { Definition } from "./catalog.ts";
import type { Edge } from "./edges.ts";
import { isPerimeterEdge, pickEdge } from "./edges.ts";
import { addItem, removeItem, type Cell, type Item } from "./items.ts";
import { anchorAt, fits } from "./placement.ts";
import { paintRun, setOpeningOnEdge, toggleEdge } from "./structure.ts";
import type { UndoStack } from "./undo.ts";
import {
  footprint,
  setFloor,
  setWallColor,
  type WorldState,
} from "./world.ts";

export type BuildPickDetail = { cell: Cell; edge: Edge };

export type BuildSessionDeps = {
  scene: THREE.Scene;
  catalog: Definition[];
  world: WorldState;
  items: Item[];
  undo: UndoStack;
  rememberStructure: () => void;
  getTool: () => BuildTool;
  getPlaceId: () => string;
  getPlaceRot: () => 0 | 1;
  getFloorPaint: () => string;
  getWallPaint: () => string;
  getBuildItem: () => Item | undefined;
  setBuildItem: (item: Item | undefined) => void;
  getSkipWallTap: () => boolean;
  setSkipWallTap: (v: boolean) => void;
  pick: (e: { clientX: number; clientY: number }) => Cell | undefined;
  pickDetail: (e: { clientX: number; clientY: number }) => BuildPickDetail | undefined;
  findItem: (e: PointerEvent) => Item | undefined;
  layoutRects: (except?: Item) => { x: number; z: number; w: number; d: number }[];
  fitOpts: () => object;
  moveDecor: (item: Item, x: number, z: number) => boolean;
  refreshWorld: () => void;
  wallsSync: () => void;
  saveSoon: () => void;
  notice: (msg: string, ms?: number) => void;
  showEdgePreview: (edge: Edge | undefined, ok: boolean) => void;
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
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (!deps.isBuilding() || deps.getTool() !== "wall" || e.button !== 0) return;
      const detail = deps.pickDetail(e);
      if (detail) deps.setWallStroke(detail.edge);
    },
    true,
  );
  canvas.addEventListener(
    "pointerup",
    (e) => {
      if (!deps.isBuilding() || deps.getTool() !== "wall") return;
      const start = deps.getWallStroke();
      if (start === undefined) return;
      const detail = deps.pickDetail(e);
      deps.setWallStroke(undefined);
      if (!detail || detail.edge === start) return;
      deps.rememberStructure();
      paintRun(
        deps.world.structure,
        start,
        detail.edge,
        deps.world.lotW,
        deps.world.lotD,
        !e.altKey,
      );
      deps.refreshWorld();
      deps.saveSoon();
      deps.setSkipWallTap(true);
    },
    true,
  );
}

export function createBuildTap(deps: BuildSessionDeps) {
  return async function buildTap(event: PointerEvent) {
    const goal = deps.pick(event);
    const item = deps.findItem(event);
  const buildTool = deps.getTool();
    if (buildTool === "erase" && item) {
      removeItem(deps.scene, item);
      deps.items.splice(deps.items.indexOf(item), 1);
      deps.refreshWorld();
      deps.saveSoon();
      deps.notice(item.data.name + " kaldırıldı.");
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
      if (!fits(preview, deps.layoutRects(), deps.fitOpts())) {
        deps.notice("Buraya yerleştirilemez.");
        return;
      }
      const uid = def.id + "-" + Math.random().toString(36).slice(2, 8);
      const created = await addItem(
        deps.scene,
        deps.catalog,
        def,
        preview.x,
        preview.z,
        deps.getPlaceRot(),
        uid,
      );
      deps.items.push(created);
      deps.refreshWorld();
      deps.saveSoon();
      deps.notice(def.name + " yerleştirildi.");
      return;
    }
    const detail = deps.pickDetail(event);
    if (!detail) return;
    const { cell, edge } = detail;
    if (buildTool === "wall") {
      if (deps.getSkipWallTap()) {
        deps.setSkipWallTap(false);
        return;
      }
      deps.rememberStructure();
      if (
        !toggleEdge(
          deps.world.structure,
          edge,
          deps.world.lotW,
          deps.world.lotD,
        )
      ) {
        deps.notice("Duvar değiştirilemedi.");
        return;
      }
      deps.refreshWorld();
      deps.wallsSync();
      deps.saveSoon();
      return;
    }
    if (buildTool === "window") {
      deps.rememberStructure();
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
      deps.rememberStructure();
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
      deps.rememberStructure();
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
  if (tool === "wall")
    return !isPerimeterEdge(edge, lotW, lotD);
  if (tool === "window" || tool === "door" || tool === "paint")
    return isPerimeterEdge(edge, lotW, lotD);
  return false;
}
