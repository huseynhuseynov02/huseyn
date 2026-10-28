import * as THREE from "./vendor/three.module.js";

const canvas = document.getElementById("hero3d");
if (canvas) mount(canvas);

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(src));
    image.src = src;
  });
}

function imagePixels(image) {
  const scratch = document.createElement("canvas");
  scratch.width = image.naturalWidth;
  scratch.height = image.naturalHeight;
  const ctx = scratch.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(image, 0, 0);
  return ctx.getImageData(0, 0, scratch.width, scratch.height).data;
}

function sample(data, width, height, u, v) {
  const x = Math.min(width - 1, Math.max(0, u * (width - 1)));
  const y = Math.min(height - 1, Math.max(0, (1 - v) * (height - 1)));
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = Math.min(width - 1, x0 + 1);
  const y1 = Math.min(height - 1, y0 + 1);
  const tx = x - x0;
  const ty = y - y0;
  const at = (px, py) => data[(py * width + px) * 4] / 255;
  return (
    at(x0, y0) * (1 - tx) * (1 - ty) +
    at(x1, y0) * tx * (1 - ty) +
    at(x0, y1) * (1 - tx) * ty +
    at(x1, y1) * tx * ty
  );
}

function reliefGeometry(depthImg) {
  const width = depthImg.naturalWidth;
  const height = depthImg.naturalHeight;
  const data = imagePixels(depthImg);
  const aspect = width / height;
  const planeH = 2.62;
  const planeW = planeH * aspect;
  const geo = new THREE.PlaneGeometry(planeW, planeH, 150, 188);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i += 1) {
    const depth = sample(data, width, height, uv.getX(i), uv.getY(i));
    pos.setZ(i, Math.pow(depth, 1.15) * 0.46);
  }
  geo.computeVertexNormals();
  return geo;
}

async function mount(canvas) {
  let colorImg;
  let depthImg;
  try {
    [colorImg, depthImg] = await Promise.all([
      loadImage("portrait-cut.png"),
      loadImage("portrait-depth.png"),
    ]);
  } catch (err) {
    return;
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: "high-performance",
    });
  } catch (err) {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 30);
  camera.position.set(0, -0.16, 6.9);
  camera.lookAt(0, -0.2, 0);

  const colorTex = new THREE.Texture(colorImg);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.anisotropy = 8;
  colorTex.needsUpdate = true;

  const frontGeo = reliefGeometry(depthImg);
  const front = new THREE.Mesh(
    frontGeo,
    new THREE.MeshBasicMaterial({
      map: colorTex,
      transparent: true,
      alphaTest: 0.22,
      toneMapped: false,
    })
  );

  const backGeo = frontGeo.clone();
  const backPos = backGeo.attributes.position;
  for (let i = 0; i < backPos.count; i += 1) backPos.setZ(i, backPos.getZ(i) - 0.055);
  const back = new THREE.Mesh(
    backGeo,
    new THREE.MeshBasicMaterial({
      map: colorTex,
      color: 0x1a0828,
      transparent: true,
      alphaTest: 0.35,
      side: THREE.BackSide,
      toneMapped: false,
    })
  );

  const rig = new THREE.Group();
  rig.position.y = -0.2;
  rig.add(back);
  rig.add(front);
  scene.add(rig);

  const look = { x: 0, y: 0 };
  const aim = { x: 0, y: 0 };
  window.addEventListener("pointermove", (event) => {
    aim.x = (event.clientX / window.innerWidth) * 2 - 1;
    aim.y = (event.clientY / window.innerHeight) * 2 - 1;
  });

  const clock = new THREE.Clock();
  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  resize();
  new ResizeObserver(resize).observe(canvas.parentElement || canvas);

  const render = () => {
    const t = clock.getElapsedTime();
    look.x += (aim.x - look.x) * 0.08;
    look.y += (aim.y - look.y) * 0.08;
    const scroll = Math.min(1, window.scrollY / (window.innerHeight * 0.85));
    if (!reduce) rig.position.y = -0.2 + Math.sin(t * 1.2) * 0.02;
    rig.rotation.y = look.x * 0.38 + scroll * 0.28;
    rig.rotation.x = look.y * -0.12;
    rig.position.x = scroll * 0.7;
    camera.position.x = look.x * 0.08;
    camera.lookAt(0, -0.2, 0);
    renderer.render(scene, camera);
  };

  if (reduce) {
    render();
    window.addEventListener("pointermove", render);
    window.addEventListener("scroll", render, { passive: true });
    return;
  }
  renderer.setAnimationLoop(render);
}
