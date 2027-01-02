import {modeltrain,drumkit,bathtub,birdfeeder,woodbench,icecream} from "./milestoneModels.ts";
import {tripodcamera,tavla,potterywheel,dogtoybox,pingpong} from "./playroomModels.ts";
import {piano,telescope,swing,turntable,yarnbasket} from "./leisureModels.ts";
import {computer, laundry, fireplace, sewing, vegetablebed} from "./hobbyModels.ts";
import {range, dining, chess, guitar, grill} from "./activityModels.ts";
import {tv, shower, aquarium, tea} from "./homeObjects.ts";
import * as THREE from "three";
import { ball, box, shape, group, oak, cream, dark } from "./shapes.ts";

// Etkileşim sırasında hareket eden parçalar. Eşya bunları kullanıcıya
// gösterir, poz sistemi de kullandıktan sonra yerine geri koyar.
export type Parts = {
  play?: (fraction: number, kind?: import("./catalog.ts").Activity, rig?: import("three").Object3D, guest?: import("three").Object3D) => void;
  animate?: (fraction: number) => void;
  television?: ReturnType<typeof tv>["television"];
  handset?: THREE.Object3D;
  book?: THREE.Object3D;
  magazine?: THREE.Object3D;
  door?: THREE.Object3D;
  food?: THREE.Object3D;
};

const foliage = new THREE.DodecahedronGeometry(1);
export const builders = {
  modeltrain,drumkit,bathtub,birdfeeder,woodbench,icecream,
  range, dining, chess, guitar, grill,
  computer, laundry, fireplace, sewing, vegetablebed,
  piano,telescope,swing,turntable,yarnbasket,
  tripodcamera,tavla,potterywheel,dogtoybox,pingpong,
  tv, shower, aquarium, tea,
  stereo(g:THREE.Group): Parts {
    for(const x of [-.76,.76])box(g,dark,x,.23,0,.12,.46,.58);
    box(g,oak,0,.51,0,1.94,.2,.82);
    box(g,0x734631,0,.98,0,1.86,.77,.68);
    box(g,0x254844,0,.98,.35,1.76,.67,.04);
    for(const x of [-.56,.56]){
      ball(g,0xd79952,x,.98,.38,.27,.27,.03);
      ball(g,dark,x,.98,.4,.225,.225,.04);
      ball(g,cream,x,.98,.44,.08,.08,.025);
    }
    box(g,0xa3ddbc,0,1.1,.39,.43,.12,.05);
    for(const x of [-.13,.13])ball(g,cream,x,.88,.4,.07,.07,.04);
    return {};
  },
  orchard(g: THREE.Group): Parts {
    box(g, 0x885437, 0, 1, 0, 0.34, 2, 0.35);
    for (const side of [-1, 1])
      box(g, oak, side * 0.33, 1.48, 0, 0.19, 1.2, 0.21).rotation.z =
        -side * 0.63;
    for (const [x, y, z, color] of [
      [-0.65, 2.07, 0, 0x528550],
      [0.56, 2.25, -0.24, 0x60944e],
      [0.19, 2, 0.58, 0x729f4c],
      [-0.17, 2.84, 0.03, 0x88b554],
    ])
      shape(g, foliage, color, x, y, z, 0.98, 0.91, 0.94);
    for (const [x, y, z] of [
      [0.57, 2.2, 1.32],
      [-1.39, 2, 0.28],
      [0.74, 2.95, 0.1],
      [-0.29, 2.77, 0.81],
      [1.35, 2.1, -0.16],
      [-0.82, 2.15, 0.81],
    ])
      ball(g, 0xe86037, x, y, z, 0.124, 0.14, 0.124);
    return {};
  },
  lavender(g: THREE.Group): Parts {
    for (let i = 0; i < 5; i++) {
      const x = 0.24 * Math.cos(i * 1.257),
        z = 0.23 * Math.sin(i * 1.257);
      shape(
        g,
        foliage,
        i % 2 ? 0x45846a : 0x629761,
        x,
        0.21,
        z,
        0.25,
        0.31,
        0.23,
      );
      shape(
        g,
        foliage,
        i % 2 ? 0x9771be : 0xc596dd,
        x,
        0.48 + 0.07 * (i % 3),
        z,
        0.085,
        0.2,
        0.085,
      );
    }
    return {};
  },
  gardenbench(g: THREE.Group): Parts {
    for (const x of [-1.12, 1.12]) {
      for (const z of [-0.31, 0.31])
        box(g, 0x33594b, x, 0.28, z, 0.12, 0.56, 0.12);
      box(g, 0x33594b, x, 0.78, -0.34, 0.12, 0.8, 0.11);
    }
    for (let i = 0; i < 3; i++)
      box(g, 0xcd8650, 0, 0.56, i * 0.28 - 0.28, 2.9, 0.1, 0.24);
    for (const y of [0.85, 1.13])
      box(g, 0xd69457, 0, y, -0.28, 2.9, 0.22, 0.11);
    return {};
  },
  // Single bed, two cells wide and four deep. The headboard is at -z.
  bed(bed: THREE.Group): Parts {
    for (const x of [-0.86, 0.86])
      for (const z of [-1.82, 1.82])
        box(bed, dark, x, 0.08, z, 0.14, 0.16, 0.14);
    box(bed, oak, 0, 0.3, 0, 1.92, 0.28, 3.8);
    box(bed, oak, 0, 0.86, -1.9, 1.96, 1.4, 0.16);
    box(bed, oak, 0, 0.58, 1.92, 1.96, 0.56, 0.12);
    box(bed, cream, 0, 0.6, -0.02, 1.8, 0.32, 3.6);
    box(bed, 0xfff6e8, 0, 0.84, -1.42, 1.3, 0.16, 0.52);
    box(bed, 0x4f7fa8, 0, 0.8, 0.6, 1.86, 0.1, 2.36);
    box(bed, 0xf1e2c8, 0, 0.82, -0.46, 1.86, 0.08, 0.3);
    for(const x of [-.83,.83])box(bed,0x7c9db6,x,.855,.67,.026,.015,2.16);
    for(const z of [.20,.86,1.52])box(bed,0x608eb2,0,.855,z,1.62,.012,.024);
    return {};
  },
  // The console is at -z. The runner faces it.
  treadmill(g: THREE.Group): Parts {
    const metal = 0x9aa3a8;
    box(g, dark, 0, 0.12, 0.2, 1.3, 0.2, 2.5);
    box(g, 0x2f3437, 0, 0.24, 0.2, 1.1, 0.04, 2.36);
    for (const x of [-0.58, 0.58]) {
      box(g, metal, x, 0.78, -1.08, 0.08, 1.16, 0.08);
      box(g, metal, x, 1.2, -0.72, 0.06, 0.06, 0.78);
    }
    box(g, 0x3c4a52, 0, 1.4, -1.12, 1.24, 0.3, 0.26);
    box(g, 0x7fc4a3, 0, 1.45, -0.98, 0.5, 0.14, 0.02);
    return {};
  },
  // Canvas on a three-legged stand, painted side towards +z.
  easel(g: THREE.Group): Parts {
    for (const s of [-1, 1])
      box(g, oak, s * 0.42, 0.86, 0.12, 0.07, 1.72, 0.07).rotation.z = s * 0.13;
    box(g, oak, 0, 0.8, -0.36, 0.07, 1.62, 0.07).rotation.x = 0.36;
    box(g, oak, 0, 0.86, 0.18, 1.16, 0.06, 0.16);
    const canvas = group(g, 0, 1.38, 0.13);
    canvas.rotation.x = -0.12;
    box(canvas, cream, 0, 0, 0, 1.12, 0.86, 0.05);
    for (const [x, y, w, h, color] of [
      [-0.2, 0.18, 0.5, 0.3, 0x7fb5d6],
      [0.22, -0.12, 0.4, 0.34, 0x6fa86a],
      [-0.24, -0.2, 0.3, 0.2, 0xe29442],
      [0.28, 0.24, 0.16, 0.16, 0xffd166],
    ] as const)
      box(canvas, color, x, y, 0.03, w, h, 0.01);
    return {};
  },
  sofa(sofa: THREE.Group): Parts {
    for(const x of [-1.64,1.64])for(const z of [-.72,.72])
      box(sofa,0x654638,x,.10,z,.20,.20,.19);
    box(sofa, 0xc5543b, 0, 0.5, 0, 3.94, 0.74, 1.88);
    box(sofa, 0xd56649, 0, 1.18, -0.73, 3.9, 1.25, 0.45);
    for (const s of [-1, 1]) {
      box(sofa, 0xf18a61, s * 0.81, 0.92, 0.2, 1.58, 0.32, 1.35);
      // Thin upholstery piping reads at close zoom without a new texture.
      box(sofa,0xe77853,s*.81,1.075,.865,1.50,.033,.035);
      box(sofa,0xe77853,s*.81,1.075,-.465,1.50,.033,.035);
      box(sofa, 0xde694b, s * 1.78, 0.96, 0.12, 0.36, 0.78, 1.62);
      box(
        sofa,
        s === 1 ? cream : 0xffbf4b,
        s * 1.07,
        1.4,
        -0.24,
        0.78,
        0.73,
        0.33,
      ).rotation.z = s * 0.16;
    }
    return {};
  },
  table(table: THREE.Group): Parts {
    box(table, oak, 0, 0.81, 0, 2.88, 0.2, 1.82);
    for(const z of [-.59,0,.59])box(table,0xb67d55,0,.915,z,2.72,.012,.024);
    for(const x of [-1.35,1.35])box(table,0x895339,x,.79,0,.06,.12,1.71);
    for (const x of [-1.2, 1.2])
      for (const z of [-0.68, 0.68])
        box(table, dark, x, 0.38, z, 0.15, 0.76, 0.15);
    const magazine = group(table, 0.52, 0.98, 0.15);
    box(magazine, 0x367c79, 0, 0, 0, 0.78, 0.14, 0.96);
    box(magazine, cream, 0, 0.012, 0.01, 0.79, 0.07, 0.96);
    return { magazine };
  },
  shelf(shelf: THREE.Group): Parts {
    box(shelf, 0x704633, 0, 1.32, -0.41, 2.96, 2.64, 0.14);
    for (const x of [-1.4, 1.4]) box(shelf, oak, x, 1.32, 0, 0.14, 2.64, 0.93);
    const parts: Parts = {};
    for (let i = 0; i < 4; i++) {
      box(shelf, oak, 0, 0.13 + i * 0.83, 0, 2.96, 0.15, 0.96);
      if (i < 3)
        for (let j = 0; j < 9; j++) {
          const h = 0.38 + ((i + j * 3) % 5) * 0.065;
          const color = [cream, 0x368882, 0xe29442, 0xb44e38][(i + j) % 4];
          const x = j * 0.28 - 1.12,
            y = 0.21 + i * 0.83 + h / 2;
          // Ortadaki kitap okumak için raftan alınır.
          if (i === 1 && j === 4) {
            const book = group(shelf, x, y, 0);
            box(book, color, 0, 0, 0, 0.24, h, 0.63);
            parts.book = book;
          } else box(shelf, color, x, y, 0, 0.24, h, 0.63);
        }
    }
    return parts;
  },
  plant(plant: THREE.Group): Parts {
    shape(
      plant,
      new THREE.CylinderGeometry(0.64, 0.44, 1, 16),
      0xc06643,
      0,
      0.5,
      0,
      1,
      1,
      1,
    );
    for (let i = 0; i < 9; i++) {
      const stem = group(plant);
      stem.rotation.y = i * 2.4;
      ball(
        stem,
        i % 2 ? 0x458660 : 0x27694e,
        0.35,
        1.52 + i * 0.082,
        0,
        0.27,
        0.81,
        0.22,
      ).rotation.z = -0.49;
    }
    return {};
  },
  stool(stool: THREE.Group): Parts {
    box(stool, 0x245453, 0, 0.31, 0, 1.58, 0.52, 1.58);
    box(stool, 0x499e99, 0, 0.75, 0, 1.85, 0.58, 1.85);
    box(stool, 0x6dbab0, 0, 1.06, 0, 1.78, 0.09, 1.78);
    for(const side of [-1,1]){
      box(stool,0x438c84,side*.86,1.105,0,.025,.019,1.7);
      box(stool,0x438c84,0,1.105,side*.86,1.7,.019,.025);
    }
    return {};
  },
  fridge(g: THREE.Group): Parts {
    g.rotation.y = Math.PI / 2;
    box(g, 0x447972, 0, 1.44, 0, 1.64, 2.86, 1.42);
    // Kapak açılınca görünen iç kısım: raflar ve yiyecekler.
    box(g, 0x2c5a55, 0, 1, 0.72, 1.44, 1.7, 0.03);
    for (const y of [0.55, 1.05, 1.5])
      box(g, cream, 0, y, 0.76, 1.4, 0.04, 0.08);
    const food = group(g, -0.4, 0.7, 0.76);
    ball(food, 0xce4936, 0, 0, 0, 0.11, 0.11, 0.05);
    box(g, 0xffd06a, 0.1, 0.72, 0.76, 0.3, 0.28, 0.08);
    ball(g, 0x397546, 0.45, 0.68, 0.76, 0.1, 0.1, 0.06);
    box(g, 0xf18a61, -0.2, 1.22, 0.76, 0.34, 0.26, 0.08);
    box(g, 0x8ccabd, 0.35, 1.2, 0.76, 0.26, 0.22, 0.08);
    // Kapaklar menteşeden döner. Alt kapak yemek yenirken açılır.
    const parts: Parts = { food };
    for (const [index, [y, h]] of [
      [1, 1.87],
      [2.42, 0.86],
    ].entries()) {
      const hinge = group(g, 0.8, y, 0.73);
      box(hinge, 0x8ccabd, -0.8, 0, 0, 1.6, h, 0.17);
      box(hinge, cream, -1.39, 0, 0.15, 0.09, 0.54, 0.09);
      if (index === 0) parts.door = hinge;
      else
        box(hinge, 0xffd06a, -0.59, -0.05, 0.11, 0.38, 0.35, 0.04).rotation.z =
          0.2;
    }
    return parts;
  },
  sink(g: THREE.Group): Parts {
    box(g, oak, 0, 0.51, 0, 1.76, 1, 0.84);
    for (const x of [-0.44, 0.44]) {
      box(g, 0x548579, x, 0.53, 0.42, 0.83, 0.85, 0.05);
      ball(g, cream, x, 0.78, 0.47, 0.06, 0.06, 0.06);
    }
    box(g, cream, 0, 1.08, 0, 1.94, 0.18, 0.98);
    ball(g, 0x86bacc, 0, 1.17, 0, 0.64, 0.03, 0.34);
    box(g, dark, 0, 1.41, -0.36, 0.07, 0.54, 0.07);
    box(g, dark, 0, 1.66, -0.22, 0.07, 0.07, 0.32);
    return {};
  },
  toilet(g: THREE.Group): Parts {
    box(g, cream, 0, 0.97, -0.6, 0.94, 1.6, 0.53);
    box(g, 0x568984, 0, 1.8, -0.6, 0.99, 0.09, 0.59);
    box(g, cream, 0, 0.31, 0.18, 0.62, 0.6, 0.79);
    ball(g, cream, 0, 0.67, 0.21, 0.49, 0.39, 0.72);
    ball(g, 0x7da9a5, 0, 0.9, 0.21, 0.48, 0.14, 0.7);
    ball(g, cream, 0, 0.96, 0.21, 0.45, 0.12, 0.65);
    return {};
  },
  // Wall decorations: built facing +z with the back against the wall at -z.
  painting(g: THREE.Group): Parts {
    box(g, 0x8a5a33, 0, 1.55, -0.41, 0.86, 0.66, 0.05);
    box(g, 0x9fd3e6, 0, 1.62, -0.38, 0.74, 0.34, 0.02);
    box(g, 0x5d9a5b, 0, 1.38, -0.38, 0.74, 0.2, 0.02);
    box(g, 0x3f7a4c, -0.18, 1.5, -0.37, 0.3, 0.16, 0.02);
    ball(g, 0xffd36b, 0.22, 1.7, -0.37, 0.07, 0.07, 0.01);
    return {};
  },
  photos(g: THREE.Group): Parts {
    for (const [x, y, w, h, c] of [
      [-0.22, 1.6, 0.3, 0.38, 0xd9a35f],
      [0.18, 1.68, 0.36, 0.28, 0xb05e43],
      [0.14, 1.36, 0.26, 0.22, 0x6f8f7a],
    ] as const) {
      box(g, dark, x, y, -0.42, w, h, 0.04);
      box(g, c, x, y, -0.395, w - 0.07, h - 0.07, 0.02);
    }
    return {};
  },
  mirror(g: THREE.Group): Parts {
    box(g, 0xe6b365, 0, 1.6, -0.42, 0.5, 0.78, 0.04);
    box(g, 0xcfe7ef, 0, 1.6, -0.395, 0.42, 0.7, 0.02);
    box(g, 0xf4fbfd, -0.09, 1.7, -0.383, 0.05, 0.36, 0.005);
    return {};
  },
  phone(g: THREE.Group): Parts {
    box(g, oak, 0, 0.55, 0, 0.84, 1.1, 0.83);
    box(g, 0xedc892, 0, 1.12, 0, 0.98, 0.1, 0.98);
    box(g, 0xcc4630, 0, 1.32, 0, 0.69, 0.31, 0.62);
    ball(g, cream, 0, 1.49, 0.1, 0.19, 0.03, 0.19);
    // Ahize arama sırasında karakterin eline geçer.
    const handset = group(g, 0, 1.65, -0.15);
    box(handset, 0xa82a26, 0, 0, 0, 0.87, 0.16, 0.19);
    for (const x of [-0.33, 0.33])
      ball(handset, 0xb33327, x, -0.06, 0, 0.14, 0.15, 0.16);
    return { handset };
  },
};
