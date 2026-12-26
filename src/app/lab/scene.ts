import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { buildModel } from "./models";

export function createScene(canvas: HTMLCanvasElement, name: "vtol" | "minex", stopSpin: () => void) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.91;
  const scene = new THREE.Scene();
  const room = new RoomEnvironment();
  const env = new THREE.PMREMGenerator(renderer);
  const reflection = env.fromScene(room, 0.045);
  room.dispose();
  env.dispose();
  scene.environment = reflection.texture;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight(0xfff2df, 2.18);
  key.position.set(4, 7, 4);
  const rim = new THREE.DirectionalLight(0xbbd6ff, 2.7);
  rim.position.set(-4, 3, -5);
  scene.add(new THREE.HemisphereLight(0xe5ebff, 0xa7a9b5, 1.05), key, rim);

  const plane = name === "vtol";
  const { root, spin } = buildModel(name);
  scene.add(root);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.autoRotateSpeed = 0.5;
  controls.minPolarAngle = 0.12;
  controls.maxPolarAngle = Math.PI - 0.12;
  controls.addEventListener("start", stopSpin);
  const home = plane ? new THREE.Vector3(0.76, 0.74, 1) : new THREE.Vector3(0.91, 0.54, 1);
  let zoom = 1;
  let running = false,
    last = 0,
    frame = 0,
    active = true,
    dirty = true,
    disposed = false;
  const wire = new THREE.MeshBasicMaterial({
    wireframe: true,
    color: 0x92bcdd,
    transparent: true,
    opacity: 0.38,
  });
  const groundY = plane ? -0.98 : -1.253;
  const axes = new THREE.Group();
  axes.position.y = groundY;
  const line = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.21 });
  const radius = plane ? 3.36 : 2.32;
  for (const r of [radius * 0.54, radius, radius * 1.036]) {
    const pts = Array.from(
      { length: 160 },
      (_, i) => new THREE.Vector3(Math.sin((i * Math.PI) / 80) * r, 0, Math.cos((i * Math.PI) / 80) * r),
    );
    axes.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), line));
  }
  const ticks: THREE.Vector3[] = [];
  for (let i = 0; i < 96; i++) {
    const angle = (i * Math.PI) / 48;
    for (const r of [radius * 1.036, radius * (i % 8 === 0 ? 1.097 : 1.057)])
      ticks.push(new THREE.Vector3(Math.cos(angle) * r, 0, Math.sin(angle) * r));
  }
  axes.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ticks), line));
  scene.add(axes);
  const texture = document.createElement("canvas");
  texture.width = texture.height = 128;
  const context = texture.getContext("2d")!;
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(0,0,0,.65)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  const map = new THREE.CanvasTexture(texture);
  const shade = new THREE.Mesh(
    new THREE.PlaneGeometry(plane ? 6 : 4.5, plane ? 3.7 : 5),
    new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  shade.rotation.x = -Math.PI / 2;
  shade.position.y = groundY + 0.01;
  scene.add(shade);

  function syncTheme() {
    const light = document.documentElement.dataset.theme === "light";
    line.color.set(light ? 0x737981 : 0x9096a1);
    wire.color.set(light ? 0x193963 : 0xa1cdff);
    shade.material.opacity = light ? 0.56 : 1;
    dirty = true;
  }
  function fit() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Fit both the span and the projected depth, including the nose when turned.
    const length = plane ? Math.max(11.6, 14.7 / camera.aspect) : Math.max(9.65, 10.2 / camera.aspect);
    camera.position.setLength(length / zoom);
    camera.updateProjectionMatrix();
    controls.update();
    dirty = true;
  }
  function reset() {
    zoom = 1;
    camera.position.copy(home);
    fit();
  }
  function draw(now: number) {
    if (disposed || !active) return;
    frame = requestAnimationFrame(draw);
    if (!dirty && (!running || now - last < 32)) return;
    const elapsed = Math.min(0.06, (now - last) / 1000);
    last = now;
    if (running) {
      spin(elapsed);
      controls.update(elapsed);
    }
    renderer.render(scene, camera);
    dirty = false;
  }
  function invalidate() {
    dirty = true;
  }
  controls.addEventListener("change", invalidate);
  const theme = new MutationObserver(syncTheme);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const resize = new ResizeObserver(fit);
  resize.observe(canvas);
  const view = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    cancelAnimationFrame(frame);
    if (active) {
      dirty = true;
      frame = requestAnimationFrame(draw);
    }
  });
  view.observe(canvas);
  syncTheme();
  reset();
  draw(performance.now());
  return {
    reset,
    zoom(delta: number) {
      zoom = THREE.MathUtils.clamp(zoom + delta, 0.72, 1.75);
      fit();
    },
    orbit(direction: number) {
      camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), (direction * Math.PI) / 8);
      controls.update();
      dirty = true;
    },
    options(play: boolean, mesh: boolean) {
      running = play;
      controls.autoRotate = play;
      scene.overrideMaterial = mesh ? wire : null;
      axes.visible = !mesh;
      shade.visible = !mesh;
      dirty = true;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      theme.disconnect();
      controls.dispose();
      scene.traverse((item) => {
        if (item instanceof THREE.Mesh || item instanceof THREE.Line) {
          item.geometry.dispose();
          for (const material of [item.material].flat()) material.dispose();
        }
      });
      wire.dispose();
      map.dispose();
      reflection.dispose();
      renderer.dispose();
    },
  };
}
