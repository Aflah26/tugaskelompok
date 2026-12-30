import * as THREE from "three";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js";

// ==========================================
// 1. SETUP SCENE, CAMERA, DAN RENDERER
// ==========================================

const viewport = document.getElementById("viewport");

const scene = new THREE.Scene();
scene.background = new THREE.Color("#f4e8f2");
scene.fog = new THREE.Fog("#f4e8f2", 24, 48);

const camera = new THREE.PerspectiveCamera(
  42,
  viewport.clientWidth / viewport.clientHeight,
  0.1,
  100,
);

camera.position.set(13, 10, 16);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: "high-performance",
});

renderer.setSize(viewport.clientWidth, viewport.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

viewport.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1.8, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI * 0.49;
controls.minDistance = 7;
controls.maxDistance = 30;

// ==========================================
// 2. MATERIAL DAN WARNA
// ==========================================

function material(color, roughness = 0.7, metalness = 0) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
  });
}

const M = {
  wall: material("#fff1f7"),
  wallPink: material("#f4d7e7"),
  floor: material("#d9c3bd"),
  white: material("#fffafd"),
  pink: material("#ed9fc5"),
  darkPink: material("#bc719e"),
  lavender: material("#b7a9d9"),
  purple: material("#655777"),
  wood: material("#c99a78"),
  woodLight: material("#e2bda2"),
  metal: material("#aaa6b8", 0.3, 0.65),
  dark: material("#373448", 0.35),
  black: material("#242536", 0.3),
  green: material("#78b28c"),
  greenLight: material("#a0cba6"),
  screen: material("#25374c", 0.25),
  cream: material("#f6e5dc"),
};

// ==========================================
// 3. FUNGSI MEMBUAT OBJEK
// ==========================================

const room = new THREE.Group();
scene.add(room);

function box(parent, name, w, h, d, mat, x, y, z) {
  const obj = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);

  obj.name = name;
  obj.position.set(x, y, z);
  obj.castShadow = true;
  obj.receiveShadow = true;

  parent.add(obj);
  return obj;
}

function cylinder(parent, name, r1, r2, h, mat, x, y, z) {
  const obj = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 24), mat);

  obj.name = name;
  obj.position.set(x, y, z);
  obj.castShadow = true;
  obj.receiveShadow = true;

  parent.add(obj);
  return obj;
}

function sphere(parent, name, radius, mat, x, y, z, sx = 1, sy = 1, sz = 1) {
  const obj = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 18), mat);

  obj.name = name;
  obj.position.set(x, y, z);
  obj.scale.set(sx, sy, sz);
  obj.castShadow = true;

  parent.add(obj);
  return obj;
}

function makeGroup(name, x = 0, y = 0, z = 0) {
  const group = new THREE.Group();
  group.name = name;
  group.position.set(x, y, z);
  room.add(group);
  return group;
}

// ==========================================
// 4. LIGHTING
// ==========================================

const ambientLight = new THREE.HemisphereLight("#fff5fa", "#9e8ba8", 1.8);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight("#ffe5f0", 2.2);
mainLight.position.set(-7, 12, 8);
mainLight.castShadow = true;
mainLight.shadow.mapSize.set(2048, 2048);
mainLight.shadow.camera.left = -15;
mainLight.shadow.camera.right = 15;
mainLight.shadow.camera.top = 15;
mainLight.shadow.camera.bottom = -15;
scene.add(mainLight);

const pinkLight = new THREE.PointLight("#ff9bcf", 25, 16);
pinkLight.position.set(4, 4, 2);
scene.add(pinkLight);

const purpleLight = new THREE.PointLight("#b9a3ff", 20, 15);
purpleLight.position.set(-4, 3, -2);
scene.add(purpleLight);

// ==========================================
// 5. MEMBUAT RUANGAN
// ==========================================

box(room, "Lantai utama", 20, 0.25, 17, M.floor, 0, -0.15, 0);

box(room, "Dinding belakang", 20, 8, 0.2, M.wall, 0, 3.85, -8.5);

box(room, "Dinding kiri", 0.2, 8, 17, M.wall, -10, 3.85, 0);

box(room, "Dinding kanan", 0.2, 8, 17, M.wall, 10, 3.85, 0);

// List dekorasi dinding
box(room, "Lis dinding belakang", 20, 0.15, 0.25, M.pink, 0, 0.15, -8.3);

// Karpet besar
const rug = makeGroup("Karpet fluffy", 0, 0, 2);

box(rug, "Karpet dasar", 9, 0.08, 6, material("#efcfe0"), 0, 0.02, 0);

box(
  rug,
  "Motif karpet tengah",
  6.8,
  0.025,
  4.3,
  material("#f8e7ef"),
  0,
  0.075,
  0,
);

// ==========================================
// 6. JENDELA DAN TIRAI
// ==========================================

const windowGroup = makeGroup("Jendela besar", -3.6, 3.8, -8.32);

box(windowGroup, "Bingkai jendela", 5.2, 3.4, 0.2, M.white, 0, 0, 0);

box(
  windowGroup,
  "Kaca jendela",
  4.8,
  3,
  0.04,
  material("#a9d8e9", 0.2),
  0,
  0,
  0.12,
);

box(windowGroup, "Palang vertikal jendela", 0.1, 3, 0.1, M.white, 0, 0, 0.18);

box(
  windowGroup,
  "Palang horizontal jendela",
  4.8,
  0.1,
  0.1,
  M.white,
  0,
  0,
  0.18,
);

for (const side of [-1, 1]) {
  const curtain = box(
    windowGroup,
    "Tirai pink",
    0.65,
    3.8,
    0.22,
    M.pink,
    side * 2.9,
    0,
    0.35,
  );

  curtain.rotation.z = side * 0.04;
}

// ==========================================
// 7. MEJA KERJA BESAR
// ==========================================

const desk = makeGroup("Meja kerja", 0, 0, -1.4);

box(desk, "Top meja", 6.8, 0.22, 2.6, M.woodLight, 0, 1.75, 0);

box(desk, "Bagian depan meja", 6.5, 0.22, 0.12, M.wood, 0, 1.57, 1.22);

for (const x of [-2.9, 2.9]) {
  for (const z of [-0.95, 0.95]) {
    box(desk, "Kaki meja", 0.18, 1.7, 0.18, M.purple, x, 0.83, z);
  }
}

// Laci meja
box(desk, "Laci kiri", 1.15, 0.5, 1.4, M.cream, -2, 1.35, 0);

box(desk, "Laci kanan", 1.15, 0.5, 1.4, M.cream, 2, 1.35, 0);

for (const x of [-2, 2]) {
  box(desk, "Handle laci", 0.38, 0.05, 0.06, M.metal, x, 1.38, 0.73);
}

// ==========================================
// 8. DUAL MONITOR
// ==========================================

const monitors = makeGroup("Dual Monitor", 0, 0, -2.05);

function createMonitor(parent, x, color) {
  const monitor = new THREE.Group();
  monitor.position.set(x, 1.9, 0);
  parent.add(monitor);

  box(monitor, "Bodi monitor", 1.85, 1.3, 0.15, M.dark, 0, 0.65, 0);

  box(monitor, "Layar monitor", 1.67, 1.1, 0.025, M.screen, 0, 0.65, 0.09);

  const display = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.85),
    new THREE.MeshBasicMaterial({ color }),
  );

  display.position.set(0, 0.65, 0.11);
  monitor.add(display);

  box(monitor, "Tiang monitor", 0.13, 0.45, 0.14, M.metal, 0, 0.08, 0);

  box(monitor, "Kaki monitor", 0.7, 0.08, 0.42, M.metal, 0, -0.16, 0);

  return monitor;
}

createMonitor(monitors, -1.05, "#a5c7ed");
createMonitor(monitors, 1.05, "#d9a9d5");

// ==========================================
// 9. KEYBOARD DAN MOUSE
// ==========================================

const keyboard = makeGroup("Keyboard", 0, 1.9, -0.35);

box(keyboard, "Bodi keyboard", 1.85, 0.08, 0.65, M.dark, 0, 0, 0);

for (let row = 0; row < 4; row++) {
  for (let col = 0; col < 13; col++) {
    box(
      keyboard,
      "Tombol keyboard",
      0.105,
      0.035,
      0.105,
      M.white,
      -0.82 + col * 0.137,
      0.055,
      -0.22 + row * 0.14,
    );
  }
}

// Mouse
const mouseGroup = makeGroup("Mouse gaming", 1.35, 1.93, -0.3);

sphere(mouseGroup, "Mouse body", 0.2, M.white, 0, 0, 0, 0.75, 0.45, 1.1);

box(mouseGroup, "Mouse wheel", 0.06, 0.025, 0.12, M.dark, 0, 0.085, -0.04);

// ==========================================
// 10. PC GAMING RGB
// ==========================================

const pc = makeGroup("PC Gaming RGB", 2.65, 0, -1.2);

box(pc, "Casing PC", 0.95, 2.3, 1.1, M.dark, 0, 1.2, 0);

box(
  pc,
  "Panel kaca PC",
  0.72,
  1.95,
  0.035,
  material("#566078", 0.2, 0.2),
  0,
  1.2,
  0.57,
);

// RGB fan
for (let i = 0; i < 3; i++) {
  const fan = cylinder(
    pc,
    "RGB fan",
    0.25,
    0.25,
    0.04,
    material(["#f2a2d1", "#a8a4ed", "#83d3d0"][i], 0.3),
    0,
    0.55 + i * 0.62,
    0.62,
  );

  fan.rotation.x = Math.PI / 2;
}

// ==========================================
// 11. SPEAKER DAN HEADSET
// ==========================================

const speaker = makeGroup("Speaker", -2.7, 1.9, -0.7);

for (const x of [-0.3, 0.3]) {
  box(speaker, "Speaker box", 0.42, 0.75, 0.35, M.dark, x, 0.25, 0);

  cylinder(speaker, "Speaker driver", 0.13, 0.13, 0.04, M.pink, x, 0.3, 0.2);
}

const headset = makeGroup("Headset", -2.5, 2.3, 0.2);

const band = new THREE.Mesh(
  new THREE.TorusGeometry(0.3, 0.055, 12, 32, Math.PI),
  M.dark,
);

band.name = "Headset band";
band.position.y = 0.25;
headset.add(band);

for (const x of [-0.3, 0.3]) {
  box(headset, "Earphone", 0.17, 0.35, 0.2, M.pink, x, 0.03, 0);
}

// ==========================================
// 12. KURSI GAMING
// ==========================================

const chair = makeGroup("Kursi gaming", 0, 0, 2.6);

cylinder(chair, "Tiang kursi", 0.09, 0.09, 0.75, M.metal, 0, 0.55, 0);

box(chair, "Dudukan kursi", 1.5, 0.25, 1.4, M.pink, 0, 1, 0);

box(chair, "Sandaran kursi", 1.45, 1.9, 0.3, M.pink, 0, 2, -0.55);

box(chair, "Bantalan sandaran", 1.05, 1.3, 0.12, M.darkPink, 0, 2, -0.35);

for (const x of [-0.58, 0.58]) {
  box(chair, "Armrest", 0.18, 0.15, 1.1, M.purple, x, 1.45, 0.05);
  box(chair, "Armrest support", 0.12, 0.5, 0.12, M.metal, x, 1.2, 0.1);
}

// Roda kursi
for (let i = 0; i < 5; i++) {
  const angle = (i * Math.PI * 2) / 5;

  const x = Math.cos(angle) * 0.65;
  const z = Math.sin(angle) * 0.65;

  box(chair, "Kaki roda kursi", 0.12, 0.12, 0.75, M.metal, x / 2, 0.18, z / 2);

  cylinder(chair, "Roda kursi", 0.13, 0.13, 0.12, M.dark, x, 0.1, z);
}

// ==========================================
// 13. SOFA SANTAI
// ==========================================

const sofa = makeGroup("Sofa santai", -6, 0, 2.3);

box(sofa, "Badan sofa", 3.2, 0.7, 1.4, M.pink, 0, 0.65, 0);

box(sofa, "Sandaran sofa", 3.2, 1.25, 0.35, M.pink, 0, 1.2, -0.55);

for (const x of [-1.35, 1.35]) {
  box(sofa, "Sandaran tangan sofa", 0.45, 0.85, 1.3, M.lavender, x, 0.8, 0);
}

for (const x of [-0.8, 0.8]) {
  const pillow = box(
    sofa,
    "Bantal sofa",
    0.75,
    0.65,
    0.3,
    M.white,
    x,
    1.2,
    -0.25,
  );
  pillow.rotation.z = -0.08;
}

// ==========================================
// 14. MEJA SAMPING
// ==========================================

const sideTable = makeGroup("Meja samping", -6, 0, 0);

cylinder(sideTable, "Meja bundar", 0.75, 0.75, 0.15, M.woodLight, 0, 1.15, 0);

cylinder(sideTable, "Kaki meja samping", 0.12, 0.12, 1.1, M.metal, 0, 0.55, 0);

// ==========================================
// 15. RAK BUKU
// ==========================================

const shelf = makeGroup("Rak buku", -8.7, 0, -5.7);

box(shelf, "Sisi kiri rak", 0.18, 4.1, 1, M.wood, -0.85, 2, 0);

box(shelf, "Sisi kanan rak", 0.18, 4.1, 1, M.wood, 0.85, 2, 0);

for (const y of [0.2, 1.3, 2.4, 3.5, 4.1]) {
  box(shelf, "Papan rak", 1.9, 0.15, 1.1, M.woodLight, 0, y, 0);
}

const bookColors = ["#e89cbd", "#9fa8d5", "#e5c08a", "#91bba1", "#bd9bd1"];

for (let level = 0; level < 3; level++) {
  for (let i = 0; i < 5; i++) {
    const book = box(
      shelf,
      "Buku dekorasi",
      0.22,
      0.8,
      0.7,
      material(bookColors[i]),
      -0.65 + i * 0.28,
      0.75 + level * 1.1,
      0,
    );

    book.rotation.z = (i - 2) * 0.025;
  }
}

// ==========================================
// 16. TANAMAN HIAS
// ==========================================

function createPlant(name, x, z, size = 1) {
  const plant = makeGroup(name, x, 0, z);
  plant.scale.setScalar(size);

  cylinder(plant, "Pot tanaman", 0.4, 0.3, 0.65, M.pink, 0, 0.35, 0);

  cylinder(plant, "Batang tanaman", 0.055, 0.055, 1, M.green, 0, 1, 0);

  for (let i = 0; i < 9; i++) {
    const angle = (i * Math.PI * 2) / 9;

    sphere(
      plant,
      "Daun tanaman",
      0.28,
      i % 2 ? M.green : M.greenLight,
      Math.cos(angle) * 0.35,
      1.3 + (i % 3) * 0.15,
      Math.sin(angle) * 0.35,
      0.7,
      1.5,
      0.6,
    );
  }

  return plant;
}

createPlant("Tanaman besar", 7.8, -5.8, 1.3);
createPlant("Tanaman kecil", -5.5, -4.4, 0.8);
createPlant("Tanaman meja", -3.3, -1.2, 0.55);

// ==========================================
// 17. LAMPU MEJA
// ==========================================

const deskLamp = makeGroup("Lampu meja", -2.6, 1.9, -0.4);

cylinder(deskLamp, "Alas lampu", 0.3, 0.3, 0.1, M.metal, 0, 0, 0);

cylinder(deskLamp, "Tiang lampu", 0.05, 0.05, 0.7, M.metal, 0, 0.4, 0);

const shade = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.45, 24), M.pink);

shade.name = "Kap lampu";
shade.position.set(0, 0.85, 0);
shade.rotation.x = Math.PI;
deskLamp.add(shade);

const deskLight = new THREE.PointLight("#ffd4eb", 25, 6);
deskLight.position.set(0, 0.9, 0);
deskLamp.add(deskLight);

// ==========================================
// 18. LAMPU GANTUNG
// ==========================================

const pendant = makeGroup("Lampu gantung", 0, 0, -0.5);

cylinder(pendant, "Kabel lampu", 0.025, 0.025, 2.3, M.metal, 0, 6.2, 0);

sphere(pendant, "Kap lampu gantung", 0.65, M.pink, 0, 5, 0, 1.2, 0.65, 1.2);

const pendantLight = new THREE.PointLight("#ffcae4", 35, 13);
pendantLight.position.set(0, 4.7, 0);
pendant.add(pendantLight);

// ==========================================
// 19. POSTER DAN FOTO ANGGOTA
// ==========================================

const poster = makeGroup("Poster motivasi", 4, 0, -8.25);

box(poster, "Bingkai poster", 1.8, 2.2, 0.15, M.woodLight, 0, 4.5, 0);

const posterCanvas = document.createElement("canvas");
posterCanvas.width = 512;
posterCanvas.height = 640;

const pctx = posterCanvas.getContext("2d");

pctx.fillStyle = "#f8dfec";
pctx.fillRect(0, 0, 512, 640);

pctx.fillStyle = "#9c6485";
pctx.textAlign = "center";
pctx.font = "bold 55px sans-serif";
pctx.fillText("DREAM", 256, 220);
pctx.fillText("BIG", 256, 290);

pctx.font = "130px sans-serif";
pctx.fillText("✿", 256, 470);

const posterTexture = new THREE.CanvasTexture(posterCanvas);
posterTexture.colorSpace = THREE.SRGBColorSpace;

const posterImage = new THREE.Mesh(
  new THREE.PlaneGeometry(1.55, 1.95),
  new THREE.MeshBasicMaterial({ map: posterTexture }),
);

posterImage.name = "Poster artwork";
posterImage.position.set(0, 4.5, 0.09);
poster.add(posterImage);

// Bingkai foto
const photoFrame = makeGroup("Foto anggota", 6.8, 0, -8.25);

box(photoFrame, "Bingkai foto", 1.7, 1.45, 0.15, M.wood, 0, 3.5, 0);

const photoCanvas = document.createElement("canvas");
photoCanvas.width = 512;
photoCanvas.height = 420;

const photoContext = photoCanvas.getContext("2d");
photoContext.fillStyle = "#f3dce8";
photoContext.fillRect(0, 0, 512, 420);
photoContext.fillStyle = "#8c6380";
photoContext.textAlign = "center";
photoContext.font = "bold 35px sans-serif";
photoContext.fillText("YOUR PHOTO", 256, 210);

const photoTexture = new THREE.CanvasTexture(photoCanvas);
photoTexture.colorSpace = THREE.SRGBColorSpace;

const photoSurface = new THREE.Mesh(
  new THREE.PlaneGeometry(1.45, 1.2),
  new THREE.MeshBasicMaterial({ map: photoTexture }),
);

photoSurface.name = "Photo surface";
photoSurface.position.set(0, 3.5, 0.09);
photoFrame.add(photoSurface);

// ==========================================
// 20. DEKORASI KECIL
// ==========================================

// Jam dinding
const clock = makeGroup("Jam dinding", -7, 0, -8.25);

cylinder(clock, "Jam dinding body", 0.65, 0.65, 0.15, M.white, 0, 4.6, 0);

const clockFace = new THREE.Mesh(
  new THREE.CircleGeometry(0.55, 32),
  material("#fff9f5"),
);

clockFace.position.set(0, 4.6, 0.09);
clock.add(clockFace);

box(clock, "Jarum jam", 0.045, 0.4, 0.03, M.dark, 0, 4.75, 0.12);

// Dekorasi bola pada meja samping
sphere(sideTable, "Dekorasi bola", 0.23, M.lavender, 0, 1.65, 0);

// ==========================================
// 21. DAFTAR OBJEK YANG BISA DIUBAH
// ==========================================

const editableObjects = [
  desk,
  monitors,
  keyboard,
  mouseGroup,
  pc,
  speaker,
  headset,
  chair,
  sofa,
  sideTable,
  shelf,
  windowGroup,
  poster,
  photoFrame,
  clock,
  deskLamp,
  pendant,
];

const defaultTransforms = new Map();

editableObjects.forEach((obj) => {
  defaultTransforms.set(obj.name, {
    position: obj.position.clone(),
    rotation: obj.rotation.clone(),
    scale: obj.scale.clone(),
  });
});

// ==========================================
// 22. KONTROL TRANSFORMASI OBJEK
// ==========================================

const objectSelect = document.getElementById("objectSelect");

editableObjects.forEach((obj) => {
  const option = document.createElement("option");
  option.value = obj.name;
  option.textContent = obj.name;
  objectSelect.appendChild(option);
});

let selectedObject = desk;

const selectionBox = new THREE.BoxHelper(selectedObject, "#e879b1");
scene.add(selectionBox);

const sliderIds = ["posX", "posY", "posZ", "rotY", "scale"];

function updateLabels() {
  const values = {
    posX: selectedObject.position.x,
    posY: selectedObject.position.y,
    posZ: selectedObject.position.z,
    rotY: THREE.MathUtils.radToDeg(selectedObject.rotation.y),
    scale: selectedObject.scale.x,
  };

  sliderIds.forEach((id) => {
    document.getElementById(id).value = values[id];
  });

  updateOutputs();
}

function updateOutputs() {
  sliderIds.forEach((id) => {
    const value = Number(document.getElementById(id).value);

    document.getElementById(id + "Out").textContent =
      id === "rotY"
        ? Math.round(value) + "°"
        : id === "scale"
          ? value.toFixed(2) + "×"
          : value.toFixed(1);
  });
}

function selectObject(name) {
  selectedObject = editableObjects.find((obj) => obj.name === name) || desk;
  objectSelect.value = selectedObject.name;
  selectionBox.setFromObject(selectedObject);
  updateLabels();
}

objectSelect.addEventListener("change", () => {
  selectObject(objectSelect.value);
});

sliderIds.forEach((id) => {
  document.getElementById(id).addEventListener("input", (event) => {
    const value = Number(event.target.value);

    if (id === "posX") selectedObject.position.x = value;
    if (id === "posY") selectedObject.position.y = value;
    if (id === "posZ") selectedObject.position.z = value;

    if (id === "rotY") {
      selectedObject.rotation.y = THREE.MathUtils.degToRad(value);
    }

    if (id === "scale") {
      selectedObject.scale.setScalar(value);
    }

    selectionBox.setFromObject(selectedObject);
    updateOutputs();
  });
});

document.getElementById("resetObjectBtn").addEventListener("click", () => {
  const original = defaultTransforms.get(selectedObject.name);

  selectedObject.position.copy(original.position);
  selectedObject.rotation.copy(original.rotation);
  selectedObject.scale.copy(original.scale);

  updateLabels();
  selectionBox.setFromObject(selectedObject);
});

// ==========================================
// 23. PILIH OBJEK DENGAN MOUSE
// ==========================================

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

renderer.domElement.addEventListener("click", (event) => {
  const rect = renderer.domElement.getBoundingClientRect();

  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);

  const intersections = raycaster.intersectObjects(editableObjects, true);

  if (intersections.length) {
    let object = intersections[0].object;

    while (object.parent && !editableObjects.includes(object)) {
      object = object.parent;
    }

    if (editableObjects.includes(object)) {
      selectObject(object.name);
    }
  }
});

// ==========================================
// 24. KONTROL KAMERA
// ==========================================

function cameraView(type) {
  document.querySelectorAll(".camera-buttons button").forEach((btn) => {
    btn.classList.remove("active");
  });

  const button = document.getElementById(type + "Btn");
  if (button) button.classList.add("active");

  if (type === "front") {
    camera.position.set(0, 4, 21);
    controls.target.set(0, 2, 0);
  }

  if (type === "top") {
    camera.position.set(0, 23, 0.01);
    controls.target.set(0, 0, 0);
  }

  if (type === "iso") {
    camera.position.set(13, 10, 16);
    controls.target.set(0, 1.8, 0);
  }

  controls.update();
}

document
  .getElementById("frontBtn")
  .addEventListener("click", () => cameraView("front"));
document
  .getElementById("topBtn")
  .addEventListener("click", () => cameraView("top"));
document
  .getElementById("isoBtn")
  .addEventListener("click", () => cameraView("iso"));

// ==========================================
// 25. MODE SIANG DAN MALAM
// ==========================================

let nightMode = false;

document.getElementById("dayNightBtn").addEventListener("click", () => {
  nightMode = !nightMode;

  if (nightMode) {
    scene.background.set("#252238");
    scene.fog.color.set("#252238");

    mainLight.color.set("#aab8ff");
    mainLight.intensity = 0.45;

    ambientLight.intensity = 0.55;
    pinkLight.intensity = 45;
    purpleLight.intensity = 40;
    pendantLight.intensity = 60;
    deskLight.intensity = 45;

    document.getElementById("dayNightBtn").textContent = "☀ Day Mode";
  } else {
    scene.background.set("#f4e8f2");
    scene.fog.color.set("#f4e8f2");

    mainLight.color.set("#ffe5f0");
    mainLight.intensity = Number(
      document.getElementById("lightIntensity").value,
    );

    ambientLight.intensity = 1.8;
    pinkLight.intensity = 25;
    purpleLight.intensity = 20;
    pendantLight.intensity = 35;
    deskLight.intensity = 25;

    document.getElementById("dayNightBtn").textContent = "☾ Night Mode";
  }
});

// ==========================================
// 26. PENGATURAN CAHAYA
// ==========================================

const lightSlider = document.getElementById("lightIntensity");

lightSlider.addEventListener("input", (event) => {
  const value = Number(event.target.value);

  document.getElementById("lightOut").textContent = value.toFixed(1);

  if (!nightMode) {
    mainLight.intensity = value;
  }
});

document.getElementById("lightColor").addEventListener("input", (event) => {
  mainLight.color.set(event.target.value);
});

// ==========================================
// 27. UPLOAD FOTO ANGGOTA
// ==========================================

document.getElementById("photoUpload").addEventListener("change", (event) => {
  const file = event.target.files?.[0];

  if (!file) return;

  const url = URL.createObjectURL(file);

  const loader = new THREE.TextureLoader();

  loader.load(
    url,
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;

      photoSurface.material.map = texture;
      photoSurface.material.color.set("#ffffff");
      photoSurface.material.needsUpdate = true;

      document.getElementById("uploadStatus").textContent =
        "✓ Your photo has been added successfully!";

      URL.revokeObjectURL(url);
    },
    undefined,
    () => {
      document.getElementById("uploadStatus").textContent =
        "Photo could not be loaded. Please try another image.";
      URL.revokeObjectURL(url);
    },
  );
});

// ==========================================
// 28. RESET SELURUH RUANGAN
// ==========================================

document.getElementById("resetBtn").addEventListener("click", () => {
  editableObjects.forEach((obj) => {
    const original = defaultTransforms.get(obj.name);

    obj.position.copy(original.position);
    obj.rotation.copy(original.rotation);
    obj.scale.copy(original.scale);
  });

  nightMode = false;

  scene.background.set("#f4e8f2");
  scene.fog.color.set("#f4e8f2");

  mainLight.color.set("#ffe5f0");
  mainLight.intensity = 2.2;
  ambientLight.intensity = 1.8;
  pinkLight.intensity = 25;
  purpleLight.intensity = 20;
  pendantLight.intensity = 35;
  deskLight.intensity = 25;

  document.getElementById("dayNightBtn").textContent = "☾ Night Mode";
  document.getElementById("lightIntensity").value = 2.2;
  document.getElementById("lightOut").textContent = "2.2";
  document.getElementById("lightColor").value = "#ffe3f2";

  selectObject("Meja kerja");
  cameraView("iso");
});

// ==========================================
// 29. RESPONSIVE CANVAS
// ==========================================

function resizeScene() {
  const width = viewport.clientWidth;
  const height = viewport.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
}

window.addEventListener("resize", resizeScene);

// ==========================================
// 30. ANIMATION LOOP
// ==========================================

function animate() {
  requestAnimationFrame(animate);

  controls.update();
  selectionBox.setFromObject(selectedObject);

  renderer.render(scene, camera);
}

selectObject("Meja kerja");
animate();

document.getElementById("loading").classList.add("hidden");
