import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Point = [number, number, number];
type Paint = THREE.MeshStandardMaterial;
type Parent = THREE.Object3D;
const pi = Math.PI;

function finish(color: number, metalness = 0.2, roughness = 0.48) {
  return new THREE.MeshStandardMaterial({ color, metalness, roughness });
}

function kit() {
  const shell = finish(0xebeef3, 0.34, 0.33);
  const carbon = finish(0x232a33, 0.58, 0.37);
  const trim = finish(0x48505c, 0.66, 0.29);
  const rubber = finish(0x16191e, 0.04, 0.83);
  const steel = finish(0xaab3be, 0.83, 0.28);
  const orange = finish(0xff5913, 0.22, 0.39);
  const glass = finish(0x082039, 0.6, 0.12);
  const led = finish(0x86efff);
  led.emissive.setHex(0x2dddfc);
  const amber = finish(0xff9226);
  amber.emissive.setHex(0xdb4100);
  return { shell, carbon, trim, rubber, steel, orange, glass, led, amber };
}

function add<T extends Parent>(parent: Parent, child: T, [x, y, z]: Point) {
  child.position.set(x, y, z);
  parent.add(child);
  return child;
}

function box(parent: Parent, mat: Paint, pos: Point, [w, h, d]: Point, r = 0) {
  const shape = r ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d);
  return add(parent, new THREE.Mesh(shape, mat), pos);
}

function cylinder(
  parent: Parent,
  mat: Paint,
  pos: Point,
  r: number,
  h: number,
  axis: "x" | "y" | "z" = "y",
  segments = 24,
) {
  const piece = add(parent, new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, segments), mat), pos);
  if (axis === "x") piece.rotation.z = pi / 2;
  if (axis === "z") piece.rotation.x = pi / 2;
  return piece;
}

function rod(parent: Parent, mat: Paint, a: Point, b: Point, r: number) {
  const start = new THREE.Vector3(...a),
    end = new THREE.Vector3(...b);
  const mid = start.clone().lerp(end, 0.5);
  const piece = cylinder(parent, mat, [mid.x, mid.y, mid.z], r, start.distanceTo(end), "y", 12);
  piece.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.sub(start).normalize());
}

// Connect corresponding points of successive cross sections into one smooth skin.
function loft(parent: Parent, mat: Paint, rings: Point[][]) {
  const positions: number[] = [],
    indices: number[] = [];
  const n = rings[0].length;
  rings.forEach((ring, j) =>
    ring.forEach((point, i) => {
      positions.push(...point);
      if (j === 0) return;
      const a = (j - 1) * n + i,
        b = (j - 1) * n + ((i + 1) % n);
      indices.push(a, b, b + n, a, b + n, a + n);
    }),
  );
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const paint = mat.clone();
  paint.side = THREE.DoubleSide;
  parent.add(new THREE.Mesh(geo, paint));
}

function body(parent: Parent, mat: Paint, sections: [number, number, number, number][]) {
  loft(
    parent,
    mat,
    sections.map(([z, y, w, h]) =>
      Array.from({ length: 32 }, (_, i) => {
        const t = (i * pi) / 16;
        return [Math.cos(t) * w, y + Math.sin(t) * h, z];
      }),
    ),
  );
}

// Elliptical aerofoil sections with an aft taper, swept leading edge and dihedral.
function wing(parent: Parent, mat: Paint, sections: [number, number, number, number][]) {
  loft(
    parent,
    mat,
    sections.map(([x, y, z, chord]) =>
      Array.from({ length: 28 }, (_, i) => {
        const t = (i * pi) / 14;
        return [
          x,
          y + Math.sin(t) * chord * 0.074 * (1 + 0.46 * Math.cos(t)),
          z + Math.cos(t) * chord * 0.5,
        ];
      }),
    ),
  );
}

function camera(parent: Parent, k: ReturnType<typeof kit>, pos: Point) {
  const head = add(parent, new THREE.Group(), pos);
  box(head, k.carbon, [0, 0, 0], [0.48, 0.38, 0.38], 0.1);
  for (const side of [-1, 1]) cylinder(head, k.steel, [side * 0.245, 0.02, 0], 0.089, 0.05, "x");
  cylinder(head, k.trim, [0, 0, 0.18], 0.15, 0.14, "z");
  cylinder(head, k.rubber, [0, 0, 0.25], 0.126, 0.045, "z");
  cylinder(head, k.glass, [0, 0, 0.274], 0.095, 0.01, "z");
  cylinder(head, k.led, [0.04, 0.037, 0.28], 0.015, 0.008, "z");
}

function makeVTOL() {
  const root = new THREE.Group();
  const k = kit(),
    rotors: THREE.Group[] = [];
  body(root, k.shell, [
    [-2.09, 0.045, 0.01, 0.01],
    [-1.8, 0.03, 0.14, 0.145],
    [-0.85, 0.01, 0.245, 0.255],
    [-0.12, 0.01, 0.35, 0.35],
    [0.58, 0.015, 0.396, 0.39],
    [1.24, 0.01, 0.372, 0.355],
    [1.71, 0.002, 0.285, 0.25],
    [1.91, 0, 0.18, 0.18],
    [2, 0, 0.01, 0.01],
  ]);
  body(root, k.carbon, [
    [0.12, 0.31, 0.01, 0.01],
    [0.44, 0.34, 0.235, 0.14],
    [0.83, 0.33, 0.26, 0.16],
    [1.19, 0.28, 0.23, 0.12],
    [1.48, 0.22, 0.028, 0.015],
  ]);
  body(root, k.orange, [
    [1.51, 0.004, 0.332, 0.301],
    [1.62, 0.004, 0.312, 0.279],
  ]);
  body(root, k.trim, [
    [1.45, 0.005, 0.343, 0.317],
    [1.48, 0.005, 0.338, 0.311],
  ]);
  camera(root, k, [0, -0.33, 1.43]);
  for (const s of [-1, 1]) {
    const half = add(root, new THREE.Group(), [0, 0, 0]);
    half.scale.x = s;
    wing(half, k.shell, [
      [0.11, 0.095, 0, 1.26],
      [0.8, 0.12, -0.09, 1.07],
      [2.5, 0.2, -0.44, 0.73],
      [3.22, 0.24, -0.6, 0.55],
    ]);
    wing(half, k.carbon, [
      [2.9, 0.221, -0.526, 0.64],
      [2.985, 0.23, -0.545, 0.62],
    ]);
    wing(half, k.orange, [
      [3.22, 0.24, -0.6, 0.55],
      [3.53, 0.26, -0.68, 0.47],
      [3.65, 0.32, -0.702, 0.355],
      [3.68, 0.36, -0.71, 0.002],
    ]);
    // Control surfaces, panels and boom fairings.
    rod(half, k.trim, [1.57, 0.18, -0.525], [3.12, 0.258, -0.786], 0.008);
    for (const x of [1.77, 2.4, 2.99])
      box(half, k.trim, [x, 0.045 * x + 0.094, -0.217 * x - 0.168], [0.045, 0.042, 0.105], 0.01);
    cylinder(half, k.carbon, [1.26, 0.162, -0.34], 0.065, 3.94, "z");
    box(half, k.shell, [1.26, 0.156, -0.16], [0.255, 0.21, 1.32], 0.09);
    box(half, k.trim, [1.26, 0.245, -0.176], [0.16, 0.05, 0.55], 0.024);
    for (const z of [1.465, -1.6]) {
      const mount = add(half, new THREE.Group(), [1.26, 0.155, z]);
      box(mount, k.shell, [0, 0, 0], [0.255, 0.22, 0.48], 0.083);
      cylinder(mount, k.carbon, [0, 0.102, 0], 0.136, 0.165);
      cylinder(mount, k.orange, [0, 0.15, 0], 0.137, 0.033);
      cylinder(mount, k.steel, [0, 0.216, 0], 0.081, 0.074);
      const rotor = add(mount, new THREE.Group(), [0, 0.275, 0]);
      cylinder(rotor, k.carbon, [0, 0.012, 0], 0.085, 0.087);
      cylinder(rotor, k.steel, [0, 0.06, 0], 0.046, 0.026, "y", 6);
      for (const sign of [-1, 1]) {
        const blade = add(rotor, new THREE.Group(), [0, 0, 0]);
        blade.rotation.y = sign === 1 ? 0 : pi;
        blade.rotation.x = 0.14;
        wing(blade, k.carbon, [
          [0.02, 0, 0, 0.07],
          [0.28, 0, 0.01, 0.16],
          [0.62, 0.006, -0.01, 0.128],
          [0.865, 0.017, -0.06, 0.073],
        ]);
        wing(blade, k.orange, [
          [0.865, 0.017, -0.06, 0.073],
          [0.93, 0.019, -0.08, 0.055],
          [0.94, 0.02, -0.08, 0.001],
        ]);
      }
      rotor.rotation.y = z > 0 ? 0.52 : -0.42;
      rotors.push(rotor);
    }
    // Twin tail, landing rails and cooling vents.
    const fin = add(half, new THREE.Group(), [1.26, 0.14, -2.12]);
    fin.rotation.z = 1.27;
    wing(fin, k.shell, [
      [0, 0, 0, 0.76],
      [0.51, 0, -0.21, 0.5],
    ]);
    wing(fin, k.orange, [
      [0.51, 0, -0.21, 0.5],
      [0.69, 0, -0.31, 0.39],
      [0.705, 0, -0.325, 0.002],
    ]);
    wing(half, k.shell, [
      [0, 0.166, -2.06, 0.58],
      [1.28, 0.166, -2.1, 0.49],
      [1.38, 0.17, -2.14, 0.01],
    ]);
    cylinder(half, s === 1 ? k.led : k.amber, [1.47, 0.82, -2.43], 0.04, 0.054);
    for (const z of [-0.45, 0.79]) rod(half, k.trim, [0.16, -0.14, z], [0.49, -0.677, z + 0.04], 0.033);
    cylinder(half, k.carbon, [0.49, -0.682, 0.19], 0.042, 1.9, "z");
    rod(half, k.carbon, [0.49, -0.682, 1.139], [0.49, -0.595, 1.33], 0.042);
    for (let i = 0; i < 5; i++)
      box(
        half,
        k.carbon,
        [0.363 + i * 0.004, -0.042, 0.055 + i * 0.058],
        [0.023, 0.117, 0.025],
        0.008,
      ).rotation.x = 0.23;
  }
  return {
    root,
    spin: (seconds: number) =>
      rotors.forEach((r, i) => {
        r.rotation.y += (i % 2 ? 1 : -1) * seconds * 4.2;
      }),
  };
}

function makeRover() {
  const root = new THREE.Group();
  const k = kit(),
    yellow = finish(0xffaa11, 0.31, 0.36);
  const tires: THREE.Group[] = [];
  box(root, k.carbon, [0, -0.12, 0], [1.92, 0.74, 3.04], 0.15);
  box(root, yellow, [0, 0.235, 0], [2, 0.47, 3.12], 0.1);
  box(root, k.trim, [0, 0.495, 0], [1.78, 0.085, 2.84], 0.04);
  box(root, k.carbon, [0, 0.56, -0.68], [1.4, 0.08, 1.12], 0.035);
  for (let i = 0; i < 9; i++)
    box(root, k.trim, [0, 0.61, -1.12 + i * 0.11], [1.17, 0.036, 0.055], 0.013);
  box(root, k.carbon, [0, 0.15, 1.563], [1.75, 0.35, 0.07], 0.032);
  for (let i = -4; i <= 4; i++) box(root, k.trim, [i * 0.084, 0.14, 1.61], [0.03, 0.237, 0.035], 0.01);
  for (const side of [-1, 1]) {
    box(root, k.trim, [side * 0.69, 0.16, 1.61], [0.46, 0.199, 0.067], 0.032);
    for (let i = -1; i <= 1; i++)
      cylinder(root, k.led, [side * 0.69 + i * 0.125, 0.16, 1.65], 0.05, 0.041, "z");
    rod(root, k.steel, [side * 0.83, 0.57, -1.19], [side * 0.83, 0.57, 1.22], 0.039);
    for (const z of [-1.18, 1.2]) cylinder(root, k.trim, [side * 0.83, 0.512, z], 0.057, 0.143);
    for (const z of [-1.19, 0, 1.19]) {
      cylinder(root, k.steel, [side * 1, -0.356, z], 0.115, 0.59, "x");
      const tire = add(root, new THREE.Group(), [side * 1.194, -0.36, z]);
      tires.push(tire);
      cylinder(tire, k.rubber, [0, 0, 0], 0.49, 0.52, "x", 36);
      for (let i = 0; i < 22; i++) {
        const tread = add(tire, new THREE.Group(), [0, 0, 0]);
        tread.rotation.x = (i * pi) / 11;
        box(tread, k.rubber, [0, 0.491, 0], [0.545, 0.078, 0.11]).rotation.y = (i % 2 ? 1 : -1) * 0.135;
      }
      cylinder(tire, k.trim, [side * 0.267, 0, 0], 0.343, 0.069, "x");
      cylinder(tire, yellow, [side * 0.307, 0, 0], 0.278, 0.024, "x");
      cylinder(tire, k.carbon, [side * 0.329, 0, 0], 0.207, 0.042, "x");
      cylinder(tire, k.steel, [side * 0.37, 0, 0], 0.098, 0.078, "x", 8);
      for (let i = 0; i < 6; i++)
        cylinder(
          tire,
          k.steel,
          [side * 0.355, 0.15 * Math.cos((i * pi) / 3), 0.15 * Math.sin((i * pi) / 3)],
          0.026,
          0.031,
          "x",
          6,
        );
    }
    rod(root, k.carbon, [side * 0.77, 0.58, -1.17], [side * 0.84, 1.33, -1.34], 0.021);
    cylinder(root, k.rubber, [side * 0.771, 0.66, -1.17], 0.049, 0.205);
    cylinder(root, k.amber, [side * 0.839, 1.34, -1.341], 0.025, 0.066);
  }
  box(root, k.trim, [0, -0.28, 1.575], [2.1, 0.18, 0.22], 0.05);
  camera(root, k, [0, 0.669, 1.01]);
  cylinder(root, k.trim, [0, 0.626, 0.13], 0.37, 0.18);
  cylinder(root, k.steel, [0, 1.005, 0.13], 0.116, 0.725);
  cylinder(root, k.carbon, [0, 0.816, 0.13], 0.148, 0.25);
  box(root, k.carbon, [0, 1.432, 0.13], [1.21, 0.449, 0.527], 0.096);
  box(root, yellow, [0, 1.64, 0.13], [1.255, 0.12, 0.55], 0.056);
  for (const side of [-1, 1]) {
    cylinder(root, k.steel, [side * 0.326, 1.425, 0.38], 0.157, 0.097, "z");
    cylinder(root, k.carbon, [side * 0.326, 1.425, 0.449], 0.132, 0.082, "z");
    cylinder(root, k.glass, [side * 0.326, 1.425, 0.491], 0.095, 0.014, "z");
    cylinder(root, k.led, [side * 0.326 + 0.042, 1.46, 0.5], 0.017, 0.009, "z");
  }
  cylinder(root, k.carbon, [0, 1.75, 0.08], 0.193, 0.136);
  cylinder(root, k.led, [0, 1.783, 0.08], 0.197, 0.032);
  root.position.y = -0.36;
  return {
    root,
    spin: (seconds: number) =>
      tires.forEach((t) => {
        t.rotation.x += seconds * 0.52;
      }),
  };
}

export function buildModel(name: "vtol" | "minex") {
  return name === "vtol" ? makeVTOL() : makeRover();
}
