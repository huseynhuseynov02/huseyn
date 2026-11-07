import * as THREE from "three";

// Hero: a particle sculpture. ~14k glowing points flow between four forms
// (sphere → torus knot → double helix → cube lattice) on a timer, with a
// slow drift and an additive glow. No pointer tracking; it simply lives.

const COUNT = 14000;
const HOLD = 4200;   // ms a form is held
const MORPH = 2200;  // ms of travel between forms

export function mountPortrait(canvas) {
  if (canvas) mount(canvas);
}

/* ------------------------------------------------------------------ */
/* Target forms                                                         */
/* ------------------------------------------------------------------ */

function sphere(n, r = 1.25) {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    out[i * 3] = Math.cos(th) * rad * r;
    out[i * 3 + 1] = y * r;
    out[i * 3 + 2] = Math.sin(th) * rad * r;
  }
  return out;
}

function knot(n) {
  // Sample the surface of a (2,3) torus knot straight from three's geometry.
  const g = new THREE.TorusKnotGeometry(0.82, 0.24, 420, 34, 2, 3);
  const src = g.attributes.position.array;
  const verts = src.length / 3;
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const j = (i * 7919) % verts;                  // stride so neighbours differ
    out[i * 3] = src[j * 3];
    out[i * 3 + 1] = src[j * 3 + 1];
    out[i * 3 + 2] = src[j * 3 + 2];
  }
  g.dispose();
  return out;
}

function helix(n, height = 2.8, r = 0.62) {
  const out = new Float32Array(n * 3);
  const rungs = Math.floor(n * 0.3);
  const strand = n - rungs;
  for (let i = 0; i < strand; i++) {
    const k = i % 2;                               // two strands
    const p = Math.floor(i / 2) / (strand / 2);
    const a = p * Math.PI * 2 * 2.4 + k * Math.PI;
    out[i * 3] = Math.cos(a) * r;
    out[i * 3 + 1] = (p - 0.5) * height;
    out[i * 3 + 2] = Math.sin(a) * r;
  }
  for (let j = 0; j < rungs; j++) {
    const i = strand + j;
    const step = Math.floor(j / 60);               // ~60 points per rung
    const p = (step + 0.5) / Math.ceil(rungs / 60);
    const a = p * Math.PI * 2 * 2.4;
    const s = ((j % 60) / 59) * 2 - 1;             // -1..1 across the rung
    out[i * 3] = Math.cos(a) * r * s;
    out[i * 3 + 1] = (p - 0.5) * height;
    out[i * 3 + 2] = Math.sin(a) * r * s;
  }
  return out;
}

function lattice(n, size = 1.9) {
  const out = new Float32Array(n * 3);
  const per = Math.ceil(Math.cbrt(n / 12));        // points along one edge
  const edges = [];
  const c = [-1, 1];
  // 12 cube edges
  c.forEach((y) => c.forEach((z) => edges.push([[-1, y, z], [1, y, z]])));
  c.forEach((x) => c.forEach((z) => edges.push([[x, -1, z], [x, 1, z]])));
  c.forEach((x) => c.forEach((y) => edges.push([[x, y, -1], [x, y, 1]])));
  const half = size / 2;
  let i = 0;
  const perEdge = Math.floor(n * 0.55 / 12);
  edges.forEach(([a, b]) => {
    for (let k = 0; k < perEdge && i < n; k++, i++) {
      const t = k / (perEdge - 1);
      out[i * 3] = (a[0] + (b[0] - a[0]) * t) * half;
      out[i * 3 + 1] = (a[1] + (b[1] - a[1]) * t) * half;
      out[i * 3 + 2] = (a[2] + (b[2] - a[2]) * t) * half;
    }
  });
  // inner grid cloud
  for (; i < n; i++) {
    const g = per;
    const q = i % (g * g * g);
    const x = (q % g) / (g - 1) - 0.5;
    const y = (Math.floor(q / g) % g) / (g - 1) - 0.5;
    const z = Math.floor(q / (g * g)) / (g - 1) - 0.5;
    out[i * 3] = x * size * 0.78;
    out[i * 3 + 1] = y * size * 0.78;
    out[i * 3 + 2] = z * size * 0.78;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Shaders                                                              */
/* ------------------------------------------------------------------ */

const VERT = /* glsl */ `
  attribute vec3 posA;
  attribute vec3 posB;
  attribute float seed;
  uniform float uMix;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vGlow;
  varying float vDepth;

  float ease(float t) { return t * t * (3.0 - 2.0 * t); }

  void main() {
    // Each point starts its journey a little later than its neighbour and
    // takes a curved path (bulging outwards) rather than a straight line.
    float t = clamp((uMix - seed * 0.35) / 0.65, 0.0, 1.0);
    float e = ease(t);
    vec3 p = mix(posA, posB, e);
    float arc = sin(e * 3.14159) * (0.35 + seed * 0.5);
    p += normalize(p + 0.0001) * arc;
    // Breathing / shimmer
    p += 0.018 * vec3(
      sin(uTime * 1.3 + seed * 40.0),
      cos(uTime * 1.1 + seed * 31.0),
      sin(uTime * 0.9 + seed * 57.0));

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = (1.6 + seed * 2.2) * uPixelRatio;
    gl_PointSize = size * (5.2 / -mv.z);
    vGlow = 0.55 + 0.45 * sin(uTime * 2.0 + seed * 80.0);
    vDepth = clamp((-mv.z - 4.5) / 4.0, 0.0, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vGlow;
  varying float vDepth;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float a = smoothstep(0.5, 0.05, r);
    vec3 col = mix(uColorA, uColorB, vDepth);
    gl_FragColor = vec4(col * (0.7 + 0.6 * vGlow), a * (1.0 - vDepth * 0.55));
  }
`;

/* ------------------------------------------------------------------ */
/* Scene                                                                */
/* ------------------------------------------------------------------ */

function mount(canvas) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
      powerPreference: "high-performance",
    });
  } catch (err) {
    return;
  }

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 40);
  camera.position.set(0, -0.08, 6.55);
  camera.lookAt(0, -0.12, 0);

  const rig = new THREE.Group();
  rig.position.y = -0.12;
  scene.add(rig);

  const forms = [sphere(COUNT), knot(COUNT), helix(COUNT), lattice(COUNT)];
  const seeds = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) seeds[i] = Math.random();

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(COUNT * 3), 3));
  const attrA = new THREE.BufferAttribute(forms[0].slice(), 3);
  const attrB = new THREE.BufferAttribute(forms[1].slice(), 3);
  geo.setAttribute("posA", attrA);
  geo.setAttribute("posB", attrB);
  geo.setAttribute("seed", new THREE.BufferAttribute(seeds, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3);

  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uMix: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uColorA: { value: new THREE.Color(0xdff4ff) },
      uColorB: { value: new THREE.Color(0x1a6cff) },
    },
  });
  const points = new THREE.Points(geo, material);
  rig.add(points);

  // Faint core so the sculpture has a centre of gravity.
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 32, 24),
    new THREE.MeshBasicMaterial({ color: 0x3ec8ff, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending })
  );
  rig.add(core);

  let formIndex = 0;
  let phase = "hold";
  let phaseStart = performance.now();

  const step = (now) => {
    const elapsed = now - phaseStart;
    if (phase === "hold" && elapsed > HOLD) {
      phase = "morph";
      phaseStart = now;
    } else if (phase === "morph") {
      const p = Math.min(1, elapsed / MORPH);
      material.uniforms.uMix.value = p;
      if (p >= 1) {
        formIndex = (formIndex + 1) % forms.length;
        attrA.array.set(forms[formIndex]);
        attrB.array.set(forms[(formIndex + 1) % forms.length]);
        attrA.needsUpdate = true;
        attrB.needsUpdate = true;
        material.uniforms.uMix.value = 0;
        phase = "hold";
        phaseStart = now;
      }
    }
  };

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
    if (!reduce) step(performance.now());
    material.uniforms.uTime.value = t;

    const scroll = Math.min(1, window.scrollY / (window.innerHeight * 0.9));
    const s = scroll * scroll * (3 - 2 * scroll);
    rig.rotation.y = t * 0.22 + s * 0.9;
    rig.rotation.x = Math.sin(t * 0.35) * 0.18 + s * 0.2;
    rig.rotation.z = Math.sin(t * 0.21) * 0.08;
    rig.position.y = -0.12 + Math.sin(t * 0.8) * 0.04 - s * 0.22;
    rig.position.x = -s * 0.42;
    rig.scale.setScalar(1 - s * 0.25);
    core.scale.setScalar(1 + Math.sin(t * 2.4) * 0.15);
    camera.position.z = 6.55 + s * 1.6;
    camera.lookAt(-s * 0.2, -0.12, 0);
    renderer.render(scene, camera);
  };

  if (reduce) {
    material.uniforms.uMix.value = 0;
    render();
    window.addEventListener("scroll", render, { passive: true });
    return;
  }
  renderer.setAnimationLoop(render);
}
