import * as THREE from "three";

export function mountPortrait(canvas) {
  if (canvas) mount(canvas);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(src));
    image.src = src;
  });
}

async function mount(canvas) {
  let bust;
  try {
    bust = await loadImage(import.meta.env.BASE_URL + "portrait-bust.png");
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
  camera.position.set(0, -0.08, 6.55);
  camera.lookAt(0, -0.12, 0);

  const map = new THREE.Texture(bust);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  map.needsUpdate = true;

  const aspect = bust.naturalWidth / bust.naturalHeight;
  const height = 2.7;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(height * aspect, height),
    new THREE.MeshBasicMaterial({
      map,
      transparent: true,
      alphaTest: 0.12,
      toneMapped: false,
    })
  );

  const rig = new THREE.Group();
  rig.position.y = -0.12;
  rig.add(mesh);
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
    const heightPx = canvas.clientHeight;
    if (!width || !heightPx) return;
    camera.aspect = width / heightPx;
    camera.updateProjectionMatrix();
    renderer.setSize(width, heightPx, false);
  };
  resize();
  new ResizeObserver(resize).observe(canvas.parentElement || canvas);

  const render = () => {
    const t = clock.getElapsedTime();
    look.x += (aim.x - look.x) * 0.08;
    look.y += (aim.y - look.y) * 0.08;
    const scroll = Math.min(1, window.scrollY / (window.innerHeight * 0.85));
    if (!reduce) rig.position.y = -0.12 + Math.sin(t * 1.2) * 0.015;
    rig.rotation.y = look.x * 0.18 + scroll * 0.16;
    rig.rotation.x = look.y * -0.06;
    rig.position.x = scroll * 0.55;
    camera.position.x = look.x * 0.05;
    camera.lookAt(0, -0.12, 0);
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
