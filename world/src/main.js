import * as THREE from "three";

const CO = {
  ink: 0x04121d,
  water: 0x0c3a52,
  coral: 0xf0644f,
  mint: 0xb9e3d1,
  lavender: 0xcfc9f6,
  paper: 0xf6f2eb,
};

const PROJECTS = [
  { slug: "nutraize", name: "Nutraize", url: "https://nutraize.org" },
  { slug: "the-7-min-workout", name: "7 Min Workout", url: "https://github.com/Ajaysingh76/7-Minute-workout" },
  { slug: "yoga", name: "Yoga", url: "https://github.com/Ajaysingh76/Yoga" },
  { slug: "foodie-flow", name: "Foodie Flow", url: "https://github.com/Ajaysingh76/food-order" },
  { slug: "tic-tac-toe", name: "Tic Tac Toe", url: "https://github.com/Ajaysingh76/mini-tic-tac-toe" },
  { slug: "sell-gaming-gear", name: "Sell Gaming Gear", url: "https://github.com/Ajaysingh76/SellGamingGear" },
  { slug: "the-lab", name: "The Lab", url: "https://github.com/Ajaysingh76" },
];

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
document.getElementById("stage").appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(CO.ink);
scene.fog = new THREE.FogExp2(CO.ink, 0.0075);

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 800);
camera.position.set(0, 16, 30);

function makeWindowTexture(warm) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d");
  x.fillStyle = "#051018";
  x.fillRect(0, 0, 128, 128);
  for (let j = 0; j < 8; j++) {
    for (let i = 0; i < 8; i++) {
      if ((i * 37 + j * 53) % 10 < 5) {
        x.fillStyle = warm
          ? `hsl(${(i * 47 + j * 29) % 46 + 14} 92% 64%)`
          : "#8fb7c9";
        x.fillRect(9 + i * 14, 9 + j * 14, 8, 12);
      }
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const winTex = makeWindowTexture(false);
const neonTex = makeWindowTexture(true);

const buildings = [];

function addTower(x, z, w, h, tint) {
  const group = new THREE.Group();
  const d = w * 0.8;
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshLambertMaterial({ color: 0x0d2a3c, emissive: 0x071421, emissiveMap: winTex })
  );
  const core = new THREE.Mesh(
    new THREE.BoxGeometry(w * 0.5, h * 0.94, d * 0.5),
    new THREE.MeshLambertMaterial({ color: 0x0d2a3c, emissive: tint, emissiveMap: neonTex, emissiveIntensity: 1.7 })
  );
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(w * 0.36, w * 0.36, 0.6, 14),
    new THREE.MeshLambertMaterial({ color: 0x0d2a3c, emissive: tint, emissiveIntensity: 0.5 })
  );
  body.position.y = h / 2;
  core.position.y = h / 2;
  cap.position.y = h + 0.3;
  group.add(body, core, cap);
  group.position.set(x, 0, z);
  group.userData.tint = tint;
  scene.add(group);
  buildings.push(group);
}

const TINT = [CO.coral, CO.mint, CO.lavender, CO.paper];

function layoutCity() {
  const tiles = 7;
  const tile = 18;
  const hub = -((tiles - 1) / 2) * tile;
  for (let j = 0; j < tiles; j++) {
    for (let i = 0; i < tiles; i++) {
      if ((i * 7 + j * 3) % 5 === 2) continue;
      if (i === 3 && j === 3) continue;
      const h = 5 + Math.round(Math.random() * 11);
      const w = 4.5 + Math.round(Math.random() * 3.5);
      addTower(hub + i * tile, hub + j * tile, w, h, TINT[(i + j * 2) % TINT.length]);
    }
  }
}

function addWater() {
  const geo = new THREE.PlaneGeometry(1600, 1600, 120, 120);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshPhongMaterial({
    color: CO.water,
    transparent: true,
    opacity: 0.88,
    shininess: 150,
    specular: 0x9fd8ff,
  });
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);
  return mesh;
}

const water = addWater();
const waterPos = water.geometry.attributes.position;

function addSky() {
  const stars = new THREE.BufferGeometry();
  const count = 240;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 300 + Math.random() * 350;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.5;
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.cos(phi);
    pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  stars.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0x8fb7c9, size: 2.2, transparent: true, opacity: 0.8 });
  scene.add(new THREE.Points(stars, starMat));
}

function addLights() {
  scene.add(new THREE.AmbientLight(0x2a4a63, 0.9));
  const key = new THREE.DirectionalLight(0xe8f4ff, 1.4);
  key.position.set(-30, 60, 20);
  scene.add(key);
  const warm = new THREE.PointLight(CO.coral, 260, 220, 2);
  scene.add(warm);
  return warm;
}

const warmLight = addLights();

const diver = new THREE.Group();
{
  const cap = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.42, 0.72, 5, 16),
    new THREE.MeshLambertMaterial({ color: CO.paper })
  );
  cap.position.y = 0.85;
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 20, 16),
    new THREE.MeshLambertMaterial({ color: CO.paper })
  );
  head.position.y = 1.62;
  const visor = new THREE.Mesh(
    new THREE.SphereGeometry(0.175, 20, 12),
    new THREE.MeshLambertMaterial({ color: CO.coral, emissive: CO.coral, emissiveIntensity: 0.35 })
  );
  visor.position.set(0, 1.6, 0.2);
  visor.scale.set(1, 0.62, 1);
  const fin = new THREE.Mesh(
    new THREE.ConeGeometry(0.34, 0.7, 4),
    new THREE.MeshLambertMaterial({ color: CO.coral })
  );
  fin.rotation.x = Math.PI / 2;
  fin.position.y = 0.05;
  diver.add(cap, head, visor, fin);
  diver.position.set(0, 1.05, 0);
}
scene.add(diver);

const BUBBLE_COUNT = 80;
const bubbleGeo = new THREE.SphereGeometry(0.07, 8, 8);
const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xbfe0f5, transparent: true, opacity: 0.55 });
const bubbles = new THREE.InstancedMesh(bubbleGeo, bubbleMat, BUBBLE_COUNT);
{
  const dummy = new THREE.Object3D();
  dummy.position.copy(diver.position).y -= 1;
  dummy.updateMatrix();
  for (let i = 0; i < BUBBLE_COUNT; i++) bubbles.setMatrixAt(i, dummy.matrix);
}
const bubblePos = Array.from({ length: BUBBLE_COUNT }, () => new THREE.Vector3().copy(diver.position));
scene.add(bubbles);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(1600, 1600),
  new THREE.MeshBasicMaterial({ visible: false })
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

layoutCity();
addSky();

const ray = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const target = new THREE.Vector3(0, 0, 0);
const keys = {};
let moving = false;
let glide = 0;
let hovered = null;
const clock = new THREE.Clock();
const dummy2 = new THREE.Object3D();

const caption = document.getElementById("caption");
const captionName = document.getElementById("caption-name");
const captionLink = document.getElementById("caption-link");

function projectFor(building) {
  const idx = buildings.indexOf(building);
  return PROJECTS[idx % PROJECTS.length];
}

function setCaption(building) {
  const project = building ? projectFor(building) : null;
  if (project) {
    captionName.textContent = project.name;
    captionLink.href = project.url;
    caption.hidden = false;
  } else {
    caption.hidden = true;
  }
}

function setCursorFor(hit) {
  renderer.domElement.style.cursor = hit ? "pointer" : "default";
}

renderer.domElement.addEventListener("pointermove", (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  ray.setFromCamera(pointer, camera);
  const hit = ray.intersectObjects(buildings, false)[0] ?? null;
  if (hit !== hovered) {
    hovered = hit;
    setCursorFor(hovered);
    setCaption(hovered);
  }
});

renderer.domElement.addEventListener("pointerdown", (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  ray.setFromCamera(pointer, camera);
  const hit = ray.intersectObjects([floor], false)[0];
  if (hit) {
    target.set(hit.point.x, 0, hit.point.z);
    moving = true;
  }
});

window.addEventListener("keydown", (e) => { keys[e.key.toLowerCase()] = true; });
window.addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function updateWater(t) {
  for (let i = 0; i < waterPos.count; i++) {
    const x = waterPos.getX(i);
    const z = waterPos.getZ(i);
    waterPos.setY(
      i,
      Math.sin(x * 0.12 + t * 0.9) * 0.7 +
        Math.sin(z * 0.09 - t * 0.7) * 0.7 +
        Math.sin((x + z) * 0.05 + t * 0.35) * 1.1
    );
  }
  waterPos.needsUpdate = true;
  water.geometry.computeVertexNormals();
}

function pushDiver(dt) {
  const step = new THREE.Vector3();
  if (keys["w"] || keys["arrowup"]) step.z -= 1;
  if (keys["s"] || keys["arrowdown"]) step.z += 1;
  if (keys["a"] || keys["arrowleft"]) step.x -= 1;
  if (keys["d"] || keys["arrowright"]) step.x += 1;

  let desired = null;
  if (step.lengthSq() > 0) {
    step.normalize();
    desired = step;
  } else if (moving) {
    const dx = target.x - diver.position.x;
    const dz = target.z - diver.position.z;
    if (dx * dx + dz * dz < 0.09) {
      moving = false;
    } else {
      desired = new THREE.Vector3(dx, 0, dz).normalize();
      step.copy(desired);
    }
  }

  if (desired) {
    const speed = 5.2;
    diver.position.x += step.x * speed * dt;
    diver.position.z += step.z * speed * dt;
    glide = 1;
    const yaw = Math.atan2(step.x, step.z);
    let delta = yaw - diver.rotation.y;
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;
    diver.rotation.y += delta * Math.min(1, dt * 7);
    diver.rotation.x = THREE.MathUtils.lerp(diver.rotation.x, 0, dt * 4);
    diver.rotation.z = THREE.MathUtils.lerp(diver.rotation.z, -0.12, dt * 4);
  } else {
    diver.rotation.x = THREE.MathUtils.lerp(diver.rotation.x, 0, dt * 4);
    diver.rotation.z = THREE.MathUtils.lerp(diver.rotation.z, 0, dt * 4);
    glide = 0;
  }
  diver.position.y = 1.05 + Math.sin(clock.elapsed * 2.2) * 0.09 * glide;
}

function bloomParticles(dt) {
  for (let i = 0; i < BUBBLE_COUNT; i++) {
    const p = bubblePos[i];
    p.y += dt * 1.1;
    if (p.y > diver.position.y + 1.2) {
      p.copy(diver.position);
      p.y -= 0.4;
      p.x += (Math.random() - 0.5) * 0.5;
      p.z += (Math.random() - 0.5) * 0.5;
    }
    dummy2.position.copy(p);
    dummy2.updateMatrix();
    bubbles.setMatrixAt(i, dummy2.matrix);
  }
  bubbles.instanceMatrix.needsUpdate = true;
}

function followCamera(dt) {
  const yaw = diver.rotation.y;
  const dirX = Math.sin(yaw);
  const dirZ = Math.cos(yaw);
  const behind = new THREE.Vector3(
    diver.position.x - dirX * 9,
    4.6,
    diver.position.z - dirZ * 9
  );
  camera.position.lerp(behind, 1 - Math.exp(-3.2 * dt));
  camera.lookAt(diver.position.x, 1.7, diver.position.z);
}

function animate() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsed;
  pushDiver(dt);
  updateWater(t);
  bloomParticles(dt);
  warmLight.position.copy(diver.position).add(new THREE.Vector3(0, 2.4, 0));
  followCamera(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();