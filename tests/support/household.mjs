// Run the actual game loop in an isolated Node realm. Replace display and
// storage adapters only. Do not reproduce gameplay decisions in the tests.
import { build } from "esbuild";
import { readFileSync, readdirSync } from "node:fs";
import { Script, createContext } from "node:vm";

export const catalog = readdirSync("items")
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((f) => JSON.parse(readFileSync("items/" + f, "utf8")));
const adapters = {
  confirm: "export const confirmDialog=async()=>true",
  log: "export const friendly={},report=noop,log=noop,blockGame=noop,isFailure=()=>false",
  journalView:
    "export const journalView=()=>({open:false,saved:noop,revision:0})",
  neighborhood: "export const neighborhood=()=>({open:false})",
  birds: "export const gardenBirds=()=>noop",
  store:
    "export const openStore=async()=>storage??({persistent:false,load:async()=>fixture,save:noop,neighborhood:async()=>hood,saveNeighborhood:noop,travel:noop})",
  render: `import {Scene,OrthographicCamera} from "three";
    export const createView=()=>({scene:new Scene(),camera:new OrthographicCamera(),
      renderer:{domElement:element()},target:{position:{set:noop}},hover:{},marker:{}})`,
  worldscene: "export const worldScene=()=>({sync:noop})",
  camera:
    "export const controls=()=>({state:()=>({}),restore:noop,setParcelCenter:noop,setEditing:noop})",
  labels:
    'import {Group} from "three";export const nameTag=()=>({sprite:new Group(),update:noop,dispose:noop});export const actionBar=()=>({sprite:new Group(),show:noop,hide:noop,dispose:noop})',
  socialBubble:
    'import {Group} from "three";export const socialBubble=()=>new Group()',
  socialPose: "export const animatePair=noop",
  poses: "export const pose=noop,resetPose=noop",
  motion: "export const locomotion=noop,motionState=()=>({weight:0})",
  timeControls:
    "export const timeControls=()=>({syncSpeed:noop,showClock:noop})",
  menu: "export const openMenu=()=>({close:noop})",
  hud: "export const needsPanel=()=>noop",
  guide:
    "export const guidePanel=()=>({render:noop,alerts:noop,summary:noop,hideSummary:noop})",
  build: "export const openBuild=()=>({refresh:noop})",
  socialDialog: "export const socialDialog=()=>noop",
  petCreator: "export const petCreator=()=>({active:false})",
  creator: "export const openCreator=()=>({})",
};
const result = await build({
  entryPoints: ["src/main.ts"],
  bundle: true,
  write: false,
  platform: "node",
  format: "cjs",
  define: { HEADLESS: "true", CATALOG: JSON.stringify(catalog), ASSETS: "{}" },
  plugins: [
    {
      name: "headless",
      setup(b) {
        b.onResolve({ filter: /^\.\// }, ({ path, importer }) => {
          const name = path.slice(2);
          if (
            importer.replaceAll("\\", "/").endsWith("/src/main.ts") &&
            Object.hasOwn(adapters, name)
          )
            return { path: name, namespace: "adapter" };
        });
        b.onLoad({ filter: /.*/, namespace: "adapter" }, ({ path }) => ({
          contents: adapters[path],
          resolveDir: process.cwd(),
        }));
      },
    },
  ],
});
const game = new Script(result.outputFiles[0].text);
// world: null loads a house that was never visited; hood is the saved street.
export async function household(
  seed = 1,
  world = {},
  characters = [],
  hood,
  storage,
  fixedNow,
) {
  const noop = () => {};
  const element = () => ({
    addEventListener: noop,
    toggleAttribute: noop,
    setAttribute: noop,
    replaceChildren: noop,
  });
  const nodes = new Map();
  const document = {
    hidden: false,
    body: { classList: { toggle: noop } },
    addEventListener: noop,
    createElement: element,
    querySelector(key) {
      if (!nodes.has(key)) nodes.set(key, element());
      return nodes.get(key);
    },
  };
  const math = Object.create(Math);
  math.random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32;
  const context = createContext({
    module: { exports: {} },
    structuredClone,
    console,
    Math: math,
    ...(fixedNow === undefined ? {} : { Date: class extends Date {
      constructor(...args) { super(...(args.length ? args : [fixedNow])); }
      static now() { return fixedNow; }
    } }),
    element,
    noop,
    document,
    window: { addEventListener: noop },
    performance: { now: () => 0 },
    setTimeout: noop,
    clearTimeout: noop,
    setInterval: noop,
    fixture: {
      world:
        world === null
          ? undefined
          : { clock: 480, calendarStart: "2026-01-01", ...world },
      characters,
    },
    hood,
    storage,
  });
  game.runInContext(context);
  return context.module.exports.start();
}
