import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/* ===================== PLANET DATA ===================== */

const SUN_DATA = {
  id: 'sun', nameCn: '太阳', nameEn: 'Sun',
  radius: 4, color1: '#ffdd44', color2: '#ffaa00', color3: '#ff8800',
  info: {
    diameter: '1,392,700 km', distance: '太阳系中心',
    orbitalPeriod: '2.5 亿年（银河公转）', rotationPeriod: '25.4 天',
    moons: '8 颗行星', temperature: '5,500°C（表面）',
    description: '太阳是太阳系的中心天体，一颗黄矮星（G2V型），占太阳系总质量的 99.86%。核心温度高达 1,500万°C，每秒钟将 6.2亿吨氢转化为氦，释放巨大能量。太阳的磁场活动产生黑子、耀斑和日冕物质抛射，影响着整个太阳系的空间天气。预计约 50 亿年后将膨胀为红巨星。'
  }
};

const PLANET_DATA = [
  {
    id: 'mercury', nameCn: '水星', nameEn: 'Mercury',
    radius: 0.4, orbitRadius: 11, tilt: 0.03,
    orbitalSpeed: 0.045, rotationSpeed: 0.005, angle: 0,
    color1: '#b5b5b5', color2: '#8a8a8a', color3: '#6b6b6b',
    info: {
      diameter: '4,879 km', distance: '5,790 万 km',
      orbitalPeriod: '88 天', rotationPeriod: '58.6 天',
      moons: '0', temperature: '167°C',
      description: '水星是太阳系中最小且离太阳最近的行星。其表面布满陨石坑，外观类似月球，昼夜温差极大，白天可达 430°C，夜晚骤降至 -180°C。水星几乎没有大气层，因此无法保留热量。它的铁核占体积的 42%，使其成为太阳系中密度第二高的行星。'
    }
  },
  {
    id: 'venus', nameCn: '金星', nameEn: 'Venus',
    radius: 0.7, orbitRadius: 16, tilt: 2.64,
    orbitalSpeed: 0.028, rotationSpeed: -0.002, angle: Math.PI / 3,
    color1: '#e8c87a', color2: '#d4a854', color3: '#c4953a',
    info: {
      diameter: '12,104 km', distance: '10,820 万 km',
      orbitalPeriod: '225 天', rotationPeriod: '243 天（逆向）',
      moons: '0', temperature: '462°C',
      description: '金星是太阳系中最热的行星，浓厚的二氧化碳大气层引发强烈温室效应。它是唯一逆向自转的行星——太阳从西方升起。金星常被称为地球的"姊妹星"，大小和密度相近。其表面被硫酸云层笼罩，雷达才能穿透云层绘制地貌。'
    }
  },
  {
    id: 'earth', nameCn: '地球', nameEn: 'Earth',
    radius: 0.75, orbitRadius: 21, tilt: 0.41,
    orbitalSpeed: 0.02, rotationSpeed: 0.02, angle: Math.PI / 4,
    color1: '#4a8fe0', color2: '#2d6b3f', color3: '#1a4a2e',
    info: {
      diameter: '12,756 km', distance: '14,960 万 km',
      orbitalPeriod: '365.25 天', rotationPeriod: '24 小时',
      moons: '1（月球）', temperature: '15°C',
      description: '地球是太阳系中唯一已知存在生命的行星。液态水覆盖 71% 表面，适宜的大气层和磁场保护着生物圈。地球的大气成分（氮 78%、氧 21%）为复杂生命提供了理想的生存条件。板块运动维持碳循环，稳定了数亿年的气候。'
    }
  },
  {
    id: 'mars', nameCn: '火星', nameEn: 'Mars',
    radius: 0.48, orbitRadius: 26, tilt: 0.44,
    orbitalSpeed: 0.014, rotationSpeed: 0.019, angle: Math.PI / 6,
    color1: '#d4734a', color2: '#b85c38', color3: '#8a3e20',
    info: {
      diameter: '6,792 km', distance: '22,790 万 km',
      orbitalPeriod: '687 天', rotationPeriod: '24.6 小时',
      moons: '2（火卫一、火卫二）', temperature: '-65°C',
      description: '火星因表面富含氧化铁而呈红色，被称为"红色星球"。拥有太阳系最高峰奥林匹斯山（21.9 km）和最大峡谷水手号峡谷。科学家认为火星远古时期曾存在液态水和更浓厚的大气，寻找生命痕迹是当前探测的核心目标。'
    }
  },
  {
    id: 'jupiter', nameCn: '木星', nameEn: 'Jupiter',
    radius: 1.8, orbitRadius: 35, tilt: 0.05,
    orbitalSpeed: 0.005, rotationSpeed: 0.04, angle: Math.PI / 2,
    color1: '#d4a06a', color2: '#c4955a', color3: '#e8c89a',
    info: {
      diameter: '142,984 km', distance: '77,830 万 km',
      orbitalPeriod: '11.86 年', rotationPeriod: '9.9 小时',
      moons: '95+', temperature: '-110°C',
      description: '木星是太阳系最大的行星，质量是其他所有行星总和的 2.5 倍。大红斑是一个持续数百年的巨型风暴，可容纳整个地球。木星强大的磁场是地球的 20,000 倍，拥有至少 95 颗已知卫星，其中木卫二（Europa）被认为可能存在地下海洋。'
    }
  },
  {
    id: 'saturn', nameCn: '土星', nameEn: 'Saturn',
    radius: 1.5, orbitRadius: 44, tilt: 0.47,
    orbitalSpeed: 0.003, rotationSpeed: 0.038, angle: Math.PI,
    color1: '#e8d4a0', color2: '#d4c08a', color3: '#c0ac74',
    hasRings: true,
    info: {
      diameter: '120,536 km', distance: '142,700 万 km',
      orbitalPeriod: '29.46 年', rotationPeriod: '10.7 小时',
      moons: '146+', temperature: '-140°C',
      description: '土星以壮观的环系统闻名，环由数十亿冰粒和岩石碎片组成，跨度达 282,000 km 但厚度仅约 10 米。土星密度低于水，若有足够大的海洋它将会漂浮。其卫星土卫六（泰坦）拥有浓厚大气和液态甲烷湖泊，被视为探索地外生命的重要目标。'
    }
  },
  {
    id: 'uranus', nameCn: '天王星', nameEn: 'Uranus',
    radius: 0.95, orbitRadius: 53, tilt: 1.71,
    orbitalSpeed: 0.0015, rotationSpeed: -0.03, angle: 3 * Math.PI / 2,
    color1: '#7ec8d4', color2: '#6ab8c4', color3: '#5aa0b0',
    info: {
      diameter: '51,118 km', distance: '287,100 万 km',
      orbitalPeriod: '84 年', rotationPeriod: '17.2 小时（侧向）',
      moons: '27', temperature: '-195°C',
      description: '天王星最独特之处在于"侧躺"公转——自转轴倾斜约 98°，仿佛滚着绕太阳运动。大气中的甲烷吸收红光使其呈现蓝绿色。它是第一颗通过望远镜发现的行星（1781 年），也是太阳系中风速最慢的气态巨行星。'
    }
  },
  {
    id: 'neptune', nameCn: '海王星', nameEn: 'Neptune',
    radius: 0.9, orbitRadius: 61, tilt: 0.49,
    orbitalSpeed: 0.0008, rotationSpeed: 0.032, angle: 5 * Math.PI / 4,
    color1: '#3050d4', color2: '#2840b8', color3: '#1e3090',
    info: {
      diameter: '49,528 km', distance: '449,800 万 km',
      orbitalPeriod: '164.8 年', rotationPeriod: '16.1 小时',
      moons: '16', temperature: '-200°C',
      description: '海王星是距离太阳最远的行星，也是风速最快的行星，最高风速达 2,100 km/h。鲜艳的蓝色来自大气中甲烷吸收红光。海王星是唯一通过数学计算而非直接观测预言其存在的行星（1846 年），标志着天体力学的巨大胜利。'
    }
  }
];

/* ===================== MOON DATA ===================== */

const MOON_DATA = [
  // Earth
  { parent: 'earth', nameCn: '月球', nameEn: 'Moon',
    radius: 0.12, orbitRadius: 1.3, orbitalSpeed: 0.8, color: '#cccccc', angle: 0 },
  // Jupiter — Galilean moons
  { parent: 'jupiter', nameCn: '木卫一', nameEn: 'Io',
    radius: 0.14, orbitRadius: 2.9, orbitalSpeed: 0.9, color: '#ddbb44', angle: 0.5 },
  { parent: 'jupiter', nameCn: '木卫二', nameEn: 'Europa',
    radius: 0.12, orbitRadius: 3.6, orbitalSpeed: 0.6, color: '#d4c8b8', angle: 2.0 },
  { parent: 'jupiter', nameCn: '木卫三', nameEn: 'Ganymede',
    radius: 0.20, orbitRadius: 4.4, orbitalSpeed: 0.42, color: '#bbbbbb', angle: 3.5 },
  { parent: 'jupiter', nameCn: '木卫四', nameEn: 'Callisto',
    radius: 0.18, orbitRadius: 5.3, orbitalSpeed: 0.3, color: '#888888', angle: 5.0 },
  // Saturn
  { parent: 'saturn', nameCn: '土卫六', nameEn: 'Titan',
    radius: 0.18, orbitRadius: 3.2, orbitalSpeed: 0.35, color: '#d4a855', angle: 1.5 },
];

/* ===================== SCENE SETUP ===================== */

const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 35, 55);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.setClearColor(0x05080f, 1);
container.appendChild(renderer.domElement);
scene.background = new THREE.Color(0x05080f);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 4;
controls.maxDistance = 150;
controls.target.set(0, 0, 0);
controls.autoRotate = true;
controls.autoRotateSpeed = 0.6;

/* ===================== LIGHTING ===================== */

const ambientLight = new THREE.AmbientLight(0x8899bb, 0.6);
scene.add(ambientLight);

const sunLight = new THREE.PointLight(0xffeedd, 2.5, 200);
sunLight.position.set(0, 0, 0);
scene.add(sunLight);

const hemiLight = new THREE.HemisphereLight(0x99aacc, 0x223355, 0.4);
scene.add(hemiLight);

/* ===================== STAR FIELD ===================== */

// --- Glow sprite texture for stars ---
function makeGlowSprite(size) {
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.15, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.4, 'rgba(255,255,255,0.35)');
  g.addColorStop(0.7, 'rgba(255,255,255,0.08)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}
const glowTexture = makeGlowSprite(128);

// --- Build star field ---
const starCount = 6000;
const starGeo = new THREE.BufferGeometry();
const starPos = new Float32Array(starCount * 3);
const starSizes = new Float32Array(starCount);
const starAlphas = new Float32Array(starCount);
const starColors = new Float32Array(starCount * 3);

for (let i = 0; i < starCount; i++) {
  // Distribute in a sphere shell
  const r = 250 + Math.random() * 500;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
  starPos[i * 3 + 1] = r * Math.cos(phi);
  starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

  // Varying sizes: mostly small, some medium, few large
  const sr = Math.random();
  if (sr < 0.55) {
    starSizes[i] = 0.2 + Math.random() * 0.5;     // 55% tiny
  } else if (sr < 0.82) {
    starSizes[i] = 0.7 + Math.random() * 1.0;     // 27% small
  } else if (sr < 0.95) {
    starSizes[i] = 1.8 + Math.random() * 1.5;     // 13% medium
  } else {
    starSizes[i] = 3.5 + Math.random() * 3.0;     // 5% large / bright
  }

  // Per-star opacity (glow intensity) — tiny stars dimmer, large stars brighter
  starAlphas[i] = Math.min(1, (0.25 + Math.random() * 0.75) * (starSizes[i] / 4 + 0.3));

  // Realistic star color variety
  const ct = Math.random();
  if (ct < 0.50) {
    // White / pure (class A/F)
    const b = 0.85 + Math.random() * 0.15;
    starColors[i*3] = b; starColors[i*3+1] = b; starColors[i*3+2] = b;
  } else if (ct < 0.70) {
    // Blue-white / blue (class O/B)
    starColors[i*3] = 0.45 + Math.random() * 0.15;
    starColors[i*3+1] = 0.55 + Math.random() * 0.20;
    starColors[i*3+2] = 0.85 + Math.random() * 0.15;
  } else if (ct < 0.85) {
    // Yellow / G-type (like Sun)
    starColors[i*3] = 0.95 + Math.random() * 0.05;
    starColors[i*3+1] = 0.75 + Math.random() * 0.15;
    starColors[i*3+2] = 0.40 + Math.random() * 0.15;
  } else {
    // Red / orange (class M/K)
    starColors[i*3] = 0.85 + Math.random() * 0.15;
    starColors[i*3+1] = 0.40 + Math.random() * 0.15;
    starColors[i*3+2] = 0.15 + Math.random() * 0.10;
  }
}

starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
starGeo.setAttribute('size', new THREE.BufferAttribute(starSizes, 1));
starGeo.setAttribute('alpha', new THREE.BufferAttribute(starAlphas, 1));
starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

const starMat = new THREE.ShaderMaterial({
  uniforms: { uTexture: { value: glowTexture } },
  vertexShader: `
    attribute float size;
    attribute float alpha;
    attribute vec3 color;
    varying float vAlpha;
    varying vec3 vColor;
    void main() {
      vAlpha = alpha;
      vColor = color;
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = size * (280.0 / -mvPos.z);
      gl_Position = projectionMatrix * mvPos;
    }
  `,
  fragmentShader: `
    uniform sampler2D uTexture;
    varying float vAlpha;
    varying vec3 vColor;
    void main() {
      vec4 tex = texture2D(uTexture, gl_PointCoord);
      if (tex.a < 0.01) discard;
      gl_FragColor = vec4(vColor * tex.rgb, vAlpha * tex.a);
    }
  `,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending
});

const stars = new THREE.Points(starGeo, starMat);
scene.add(stars);

/* ===================== TEXTURE GENERATION ===================== */

function generateTexture(width, height, drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function noise(ctx, x, y, scale) {
  return Math.sin(x * 12.9898 + y * 78.233) * 43758.5453 % 1;
}

function fbm(ctx, x, y, octaves) {
  let value = 0, amplitude = 1, frequency = 1, maxVal = 0;
  for (let i = 0; i < octaves; i++) {
    value += amplitude * (Math.sin(x * frequency * 3.7 + y * frequency * 5.3) * 0.5 + 0.5);
    maxVal += amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }
  return value / maxVal;
}

function rockyTexture(ctx, w, h, colors) {
  const gradient = ctx.createLinearGradient(0, 0, 0, h);
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(0.5, colors[1]);
  gradient.addColorStop(1, colors[2]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 200; i++) {
    const x = Math.random() * w, y = Math.random() * h;
    const r = 1 + Math.random() * 4;
    const b = Math.random() * 40 - 20;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,0,0,${0.05 + Math.random() * 0.15})`;
    ctx.fill();
  }
}

function bandedTexture(ctx, w, h, colors, count) {
  for (let i = 0; i < count; i++) {
    const y = (i / count) * h + (Math.random() - 0.5) * (h / count) * 0.3;
    const height = (h / count) * (0.5 + Math.random() * 0.6);
    const c = colors[i % colors.length];
    const grad = ctx.createLinearGradient(0, y - height / 2, 0, y + height / 2);
    grad.addColorStop(0, c);
    grad.addColorStop(0.3, c);
    grad.addColorStop(0.7, c);
    grad.addColorStop(1, c);
    ctx.fillStyle = c;
    ctx.fillRect(0, y - height / 2, w, height);
  }
  // Wavy distortion
  for (let x = 0; x < w; x += 2) {
    for (let y = 0; y < h; y += 2) {
      const n = Math.sin(x * 0.02 + y * 0.03) * Math.cos(y * 0.01) * 8;
      if (Math.abs(n) > 4) {
        ctx.fillStyle = `rgba(255,255,255,${Math.abs(n) * 0.005})`;
        ctx.fillRect(x, y, 2, 2);
      }
    }
  }
}

function earthTexture(ctx, w, h) {
  // Ocean gradient
  const ocean = ctx.createLinearGradient(0, 0, 0, h);
  ocean.addColorStop(0, '#1a3a6a');
  ocean.addColorStop(0.3, '#2a5a9a');
  ocean.addColorStop(0.5, '#3a7ac8');
  ocean.addColorStop(0.7, '#2a5a9a');
  ocean.addColorStop(1, '#1a3a6a');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, w, h);
  // Simplified continent shapes
  const continents = [
    { x: 0.5, y: 0.28, rx: 0.08, ry: 0.12, color: '#2d6b3f' }, // Europe
    { x: 0.52, y: 0.40, rx: 0.15, ry: 0.18, color: '#3a7a4a' }, // Africa
    { x: 0.38, y: 0.35, rx: 0.10, ry: 0.06, color: '#2d6b3f' }, // S America
    { x: 0.35, y: 0.28, rx: 0.12, ry: 0.08, color: '#3a7a4a' }, // N America
    { x: 0.72, y: 0.30, rx: 0.14, ry: 0.10, color: '#2d6b3f' }, // Asia
    { x: 0.78, y: 0.50, rx: 0.12, ry: 0.08, color: '#4a8a4a' }, // Australia
    { x: 0.55, y: 0.15, rx: 0.15, ry: 0.06, color: '#e8e8e8' }, // Arctic
  ];
  continents.forEach(c => {
    ctx.save();
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.ellipse(c.x * w, c.y * h, c.rx * w, c.ry * h, 0, 0, Math.PI * 2);
    ctx.fill();
    // Rough edges
    for (let i = 0; i < 60; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * Math.min(c.rx * w, c.ry * h) * 0.3;
      const ex = c.x * w + Math.cos(angle) * (c.rx * w + dist);
      const ey = c.y * h + Math.sin(angle) * (c.ry * h + dist);
      ctx.beginPath();
      ctx.arc(ex, ey, 3 + Math.random() * 8, 0, Math.PI * 2);
      ctx.fillStyle = c.color;
      ctx.fill();
    }
    ctx.restore();
  });
  // Cloud wisps
  for (let i = 0; i < 80; i++) {
    const x = Math.random() * w, y = Math.random() * h;
    ctx.fillStyle = `rgba(255,255,255,${0.02 + Math.random() * 0.06})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 10 + Math.random() * 40, 2 + Math.random() * 6, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
}

function gasGiantTexture(ctx, w, h, baseColors, bandCount) {
  bandedTexture(ctx, w, h, baseColors, bandCount);
  // Add swirls
  for (let s = 0; s < 30; s++) {
    const sx = Math.random() * w, sy = Math.random() * h;
    const sr = 5 + Math.random() * 20;
    const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr);
    const alpha = 0.02 + Math.random() * 0.05;
    grad.addColorStop(0, `rgba(255,255,255,${alpha})`);
    grad.addColorStop(0.5, `rgba(255,200,150,${alpha * 0.5})`);
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(sx - sr, sy - sr, sr * 2, sr * 2);
  }
}

function getPlanetTexture(planet) {
  const w = 512, h = 256;
  switch (planet.id) {
    case 'mercury': return generateTexture(w, h, ctx => rockyTexture(ctx, w, h, [planet.color1, planet.color2, planet.color3]));
    case 'venus': return generateTexture(w, h, ctx => {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#c8a050'); grad.addColorStop(0.3, '#e8c87a');
      grad.addColorStop(0.5, '#d4a854'); grad.addColorStop(0.7, '#e8c87a');
      grad.addColorStop(1, '#c8a050');
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 60; i++) {
        const y = Math.random() * h;
        ctx.fillStyle = `rgba(255,255,200,${0.03 + Math.random() * 0.05})`;
        ctx.fillRect(0, y, w, 2 + Math.random() * 4);
      }
    });
    case 'earth': return generateTexture(w, h, earthTexture);
    case 'mars': return generateTexture(w, h, ctx => {
      rockyTexture(ctx, w, h, ['#c46030', '#d47040', '#b05028']);
      // Polar caps
      ctx.fillStyle = 'rgba(240,240,240,0.5)';
      ctx.fillRect(0, 0, w, 15);
      ctx.fillStyle = 'rgba(240,240,240,0.3)';
      ctx.fillRect(0, h - 10, w, 10);
    });
    case 'jupiter': return generateTexture(w, h, ctx => gasGiantTexture(ctx, w, h, ['#d4a06a', '#c4955a', '#b8854a', '#e8d4a0', '#a07040', '#d4b890'], 24));
    case 'saturn': return generateTexture(w, h, ctx => gasGiantTexture(ctx, w, h, ['#e8d4a0', '#d4c08a', '#c0ac74', '#f0e0b0', '#b09860'], 20));
    case 'uranus': return generateTexture(w, h, ctx => {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#5aa0b0'); grad.addColorStop(0.3, '#7ec8d4');
      grad.addColorStop(0.5, '#8ad4e0'); grad.addColorStop(0.7, '#7ec8d4');
      grad.addColorStop(1, '#5aa0b0');
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 40; i++) {
        const y = Math.random() * h;
        ctx.fillStyle = `rgba(255,255,255,${0.02 + Math.random() * 0.03})`;
        ctx.fillRect(0, y, w, 1 + Math.random() * 3);
      }
    });
    case 'neptune': return generateTexture(w, h, ctx => {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#1e3090'); grad.addColorStop(0.3, '#3050d4');
      grad.addColorStop(0.5, '#4060e0'); grad.addColorStop(0.7, '#3050d4');
      grad.addColorStop(1, '#1e3090');
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 30; i++) {
        const y = Math.random() * h;
        ctx.fillStyle = `rgba(100,150,255,${0.02 + Math.random() * 0.04})`;
        ctx.fillRect(0, y, w, 1 + Math.random() * 3);
      }
    });
    default: return generateTexture(w, h, ctx => { ctx.fillStyle = '#888'; ctx.fillRect(0, 0, w, h); });
  }
}

/* ===================== REAL TEXTURES (NASA-BASED) ===================== */

const textureLoader = new THREE.TextureLoader();

const REAL_TEXTURE_URLS = {
  sun: 'https://www.solarsystemscope.com/textures/download/2k_sun.jpg',
  mercury: 'https://www.solarsystemscope.com/textures/download/2k_mercury.jpg',
  venus: 'https://www.solarsystemscope.com/textures/download/2k_venus_atmosphere.jpg',
  earth: 'https://www.solarsystemscope.com/textures/download/2k_earth_atmos_2048.jpg',
  mars: 'https://www.solarsystemscope.com/textures/download/2k_mars.jpg',
  jupiter: 'https://www.solarsystemscope.com/textures/download/2k_jupiter.jpg',
  saturn: 'https://www.solarsystemscope.com/textures/download/2k_saturn.jpg',
  uranus: 'https://www.solarsystemscope.com/textures/download/2k_uranus.jpg',
  neptune: 'https://www.solarsystemscope.com/textures/download/2k_neptune.jpg',
};

function loadRealTexture(planetId) {
  const url = REAL_TEXTURE_URLS[planetId];
  if (!url) return null;
  const tex = textureLoader.load(url);
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}

/* ===================== SUN ===================== */

const sunGeo = new THREE.SphereGeometry(4, 64, 64);
const sunMat = new THREE.MeshBasicMaterial({ color: 0xffdd44 });
const sunMesh = new THREE.Mesh(sunGeo, sunMat);
const sunTex = loadRealTexture('sun');
if (sunTex) {
  sunTex.addEventListener('load', () => {
    sunMat.map = sunTex;
    sunMat.color.set(0xffffff);
    sunMat.needsUpdate = true;
  });
}
scene.add(sunMesh);
sunMesh.userData.isSun = true;

const sunGlowCanvas = document.createElement('canvas');
sunGlowCanvas.width = 256;
sunGlowCanvas.height = 256;
const sctx = sunGlowCanvas.getContext('2d');
const grad = sctx.createRadialGradient(128, 128, 0, 128, 128, 128);
grad.addColorStop(0, 'rgba(255,220,80,1)');
grad.addColorStop(0.1, 'rgba(255,200,50,0.8)');
grad.addColorStop(0.3, 'rgba(255,160,30,0.3)');
grad.addColorStop(0.6, 'rgba(255,100,0,0.08)');
grad.addColorStop(1, 'rgba(255,50,0,0)');
sctx.fillStyle = grad;
sctx.fillRect(0, 0, 256, 256);
const glowTex = new THREE.CanvasTexture(sunGlowCanvas);
const glowMat = new THREE.SpriteMaterial({
  map: glowTex, blending: THREE.AdditiveBlending,
  transparent: true, opacity: 0.7, depthWrite: false
});
const glowSprite = new THREE.Sprite(glowMat);
glowSprite.scale.set(28, 28, 1);
scene.add(glowSprite);

const sunGlow2 = glowSprite.clone();
sunGlow2.material = glowMat.clone();
sunGlow2.material.opacity = 0.15;
sunGlow2.scale.set(40, 40, 1);
scene.add(sunGlow2);

/* ===================== ASTEROID BELT ===================== */

const asteroidCount = 3000;
const asteroidGeo = new THREE.BufferGeometry();
const asteroidPos = new Float32Array(asteroidCount * 3);
const asteroidSizes = new Float32Array(asteroidCount);
const asteroidColors = new Float32Array(asteroidCount * 3);

const beltInner = 27;   // just outside Mars orbit (26)
const beltOuter = 34;   // just inside Jupiter orbit (35)

for (let i = 0; i < asteroidCount; i++) {
  const t = Math.random();
  const r = beltInner + (beltOuter - beltInner) * (0.3 * t + 0.7 * Math.pow(t, 0.6));
  const angle = Math.random() * Math.PI * 2;
  const y = (Math.random() - 0.5) * 1.6 * (0.3 + 0.7 * (Math.abs(r - (beltInner + beltOuter) / 2) / ((beltOuter - beltInner) / 2)));

  asteroidPos[i * 3] = r * Math.cos(angle);
  asteroidPos[i * 3 + 1] = y;
  asteroidPos[i * 3 + 2] = r * Math.sin(angle);

  const sr = Math.random();
  if (sr < 0.60) asteroidSizes[i] = 0.15 + Math.random() * 0.35;
  else if (sr < 0.83) asteroidSizes[i] = 0.5 + Math.random() * 0.7;
  else if (sr < 0.95) asteroidSizes[i] = 1.2 + Math.random() * 1.3;
  else asteroidSizes[i] = 2.5 + Math.random() * 2.5;

  const brightness = 0.4 + Math.random() * 0.45;
  asteroidColors[i*3] = brightness;
  asteroidColors[i*3+1] = brightness * (0.85 + Math.random() * 0.15);
  asteroidColors[i*3+2] = brightness * (0.75 + Math.random() * 0.15);
}

asteroidGeo.setAttribute('position', new THREE.BufferAttribute(asteroidPos, 3));
asteroidGeo.setAttribute('size', new THREE.BufferAttribute(asteroidSizes, 1));
asteroidGeo.setAttribute('color', new THREE.BufferAttribute(asteroidColors, 3));

const rockGlow = makeGlowSprite(64);
const asteroidMat = new THREE.ShaderMaterial({
  uniforms: { uTexture: { value: rockGlow } },
  vertexShader: `
    attribute float size;
    attribute vec3 color;
    varying vec3 vColor;
    void main() {
      vColor = color;
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = size * (200.0 / -mvPos.z);
      gl_Position = projectionMatrix * mvPos;
    }
  `,
  fragmentShader: `
    uniform sampler2D uTexture;
    varying vec3 vColor;
    void main() {
      vec4 tex = texture2D(uTexture, gl_PointCoord);
      if (tex.a < 0.01) discard;
      gl_FragColor = vec4(vColor * tex.rgb, tex.a * 0.45);
    }
  `,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending
});

const asteroidBelt = new THREE.Points(asteroidGeo, asteroidMat);
asteroidBelt.rotation.x = 0.03; // slight tilt from ecliptic
scene.add(asteroidBelt);

/* ===================== ORBIT PATHS ===================== */

function createOrbitPath(radius) {
  const segments = 128;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array((segments + 1) * 3);
  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    pos[i * 3] = radius * Math.cos(theta);
    pos[i * 3 + 1] = 0;
    pos[i * 3 + 2] = radius * Math.sin(theta);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.LineBasicMaterial({
    color: 0x8899bb, transparent: true, opacity: 0.08, depthWrite: false
  });
  return new THREE.Line(geo, mat);
}

/* ===================== PLANETS ===================== */

const planets = [];
const raycasterTargets = [];
if (sunMesh) raycasterTargets.push(sunMesh);
const labelsContainer = document.getElementById('labels-container');
const labelElements = [];

PLANET_DATA.forEach((data, index) => {
  const texture = getPlanetTexture(data);
  const geo = new THREE.SphereGeometry(data.radius, 48, 48);
  const mat = new THREE.MeshStandardMaterial({
    map: texture, roughness: 0.8, metalness: 0.1
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.planetId = data.id;
  mesh.userData.planetIndex = index;
  // Load real NASA-based texture asynchronously
  const realTex = loadRealTexture(data.id);
  if (realTex) {
    realTex.addEventListener('load', () => {
      mat.map = realTex;
      mat.needsUpdate = true;
    });
  }
  const angle = data.angle || 0;
  mesh.position.x = data.orbitRadius * Math.cos(angle);
  mesh.position.z = data.orbitRadius * Math.sin(angle);
  if (data.tilt) mesh.rotation.z = data.tilt;
  scene.add(mesh);
  raycasterTargets.push(mesh);

  // Saturn rings
  let ringMesh = null;
  if (data.hasRings) {
    const ringGeo = new THREE.RingGeometry(data.radius * 1.4, data.radius * 2.4, 64);
    const ringCanvas = document.createElement('canvas');
    ringCanvas.width = 512; ringCanvas.height = 64;
    const rctx = ringCanvas.getContext('2d');
    for (let x = 0; x < 512; x++) {
      const t = x / 512;
      let alpha = 0;
      if (t < 0.1) alpha = t / 0.1 * 0.5;
      else if (t < 0.3) alpha = 0.4 + Math.random() * 0.4;
      else if (t < 0.4) alpha = 0.1 + Math.random() * 0.2;
      else if (t < 0.7) alpha = 0.3 + Math.random() * 0.5;
      else alpha = 0.1 + Math.random() * 0.3;
      const brightness = 160 + Math.random() * 80;
      rctx.fillStyle = `rgba(${brightness},${brightness - 20},${brightness - 40},${alpha})`;
      rctx.fillRect(x, 0, 1, 64);
    }
    const ringTex = new THREE.CanvasTexture(ringCanvas);
    const ringMat = new THREE.MeshBasicMaterial({
      map: ringTex, side: THREE.DoubleSide, transparent: true, depthWrite: false
    });
    ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.5;
    mesh.add(ringMesh);
  }

  // Orbit path
  const orbitPath = createOrbitPath(data.orbitRadius);
  scene.add(orbitPath);

  // Label
  const label = document.createElement('div');
  label.className = 'planet-label';
  label.textContent = data.nameCn;
  labelsContainer.appendChild(label);
  labelElements.push({ el: label, mesh: mesh, offset: data.radius + 0.8 });

  // Moons
  const planetMoons = [];
  MOON_DATA.filter(m => m.parent === data.id).forEach(moonData => {
    const moonGeo = new THREE.SphereGeometry(moonData.radius, 24, 24);
    const moonMat = new THREE.MeshStandardMaterial({
      color: moonData.color, roughness: 0.7, metalness: 0.05
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonMesh.position.set(
      moonData.orbitRadius * Math.cos(moonData.angle),
      0,
      moonData.orbitRadius * Math.sin(moonData.angle)
    );
    mesh.add(moonMesh); // child of planet, automatically follows
    planetMoons.push({ data: moonData, mesh: moonMesh, angle: moonData.angle });
  });

  planets.push({
    data, mesh, mat, texture, angle, ringMesh,
    currentAngle: angle, moons: planetMoons
  });
});

/* ===================== HIGHLIGHT RING ===================== */

const highlightRingGeo = new THREE.RingGeometry(0.8, 1.0, 32);
const highlightRingMat = new THREE.MeshBasicMaterial({
  color: 0x00f0ff, transparent: true, opacity: 0,
  side: THREE.DoubleSide, depthWrite: false
});
const highlightRing = new THREE.Mesh(highlightRingGeo, highlightRingMat);
highlightRing.rotation.x = -Math.PI / 2;
scene.add(highlightRing);

/* ===================== RAYCASTER ===================== */

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let hoveredPlanet = null;
let selectedPlanet = null;
let isDetailMode = false;
let isAnimatingCamera = false;

/* ===================== UI REFS ===================== */

const detailOverlay = document.getElementById('detail-overlay');
const closeBtn = document.getElementById('close-btn');
const controlsHint = document.getElementById('controls-hint');
const loading = document.getElementById('loading');
const planetImageCanvas = document.getElementById('planet-image');
const imageViewport = document.getElementById('image-viewport');

const nameCnEl = document.getElementById('planet-name-cn');
const nameEnEl = document.getElementById('planet-name-en');
const statsEl = document.getElementById('planet-stats');
const descEl = document.getElementById('planet-description');

/* ===================== IMAGE VIEWER (ZOOM & PAN) ===================== */

class ImageViewer {
  constructor(viewport, canvas) {
    this.viewport = viewport;
    this.canvas = canvas;
    this.scale = 1;
    this.minScale = 0.5;
    this.maxScale = 6;
    this.dx = 0;
    this.dy = 0;
    this.dragging = false;
    this.lastX = 0;
    this.lastY = 0;
    this.bindEvents();
  }

  update() {
    this.canvas.style.transform = `translate(${this.dx}px, ${this.dy}px) scale(${this.scale})`;
  }

  bindEvents() {
    this.viewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      const rect = this.viewport.getBoundingClientRect();
      const mx = e.clientX - rect.left - rect.width / 2;
      const my = e.clientY - rect.top - rect.height / 2;
      const old = this.scale;
      this.scale = Math.max(this.minScale, Math.min(this.maxScale, this.scale + (e.deltaY > 0 ? -0.12 : 0.12)));
      const ratio = this.scale / old;
      this.dx = mx - ratio * (mx - this.dx);
      this.dy = my - ratio * (my - this.dy);
      this.update();
    }, { passive: false });

    this.viewport.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      this.dragging = true;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.viewport.classList.add('dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.dragging) return;
      this.dx += e.clientX - this.lastX;
      this.dy += e.clientY - this.lastY;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.update();
    });

    window.addEventListener('mouseup', () => {
      if (!this.dragging) return;
      this.dragging = false;
      this.viewport.classList.remove('dragging');
    });
  }

  reset() {
    this.scale = 1;
    this.dx = 0;
    this.dy = 0;
    this.update();
  }
}

let imageViewer = null;

/* ===================== CAMERA ANIMATION ===================== */

const cameraState = {
  position: new THREE.Vector3(),
  target: new THREE.Vector3(),
  currentPosition: new THREE.Vector3(),
  currentTarget: new THREE.Vector3(),
  animating: false,
  progress: 0
};

function animateCameraTo(targetPos, targetLookAt) {
  cameraState.position.copy(targetPos);
  cameraState.target.copy(targetLookAt);
  cameraState.currentPosition.copy(camera.position);
  cameraState.currentTarget.copy(controls.target);
  cameraState.progress = 0;
  cameraState.animating = true;
  isAnimatingCamera = true;
  controls.enabled = false;
}

function startDetailView(planet) {
  if (isDetailMode && selectedPlanet === planet) return;
  selectedPlanet = planet;
  isDetailMode = true;

  const pos = planet.mesh.position.clone();
  const dist = planet.data.radius * 6 + 3;
  const camPos = new THREE.Vector3(pos.x + dist * 0.6, Math.max(pos.y + dist * 0.5, 1), pos.z + dist);

  animateCameraTo(camPos, pos);
  showDetailPanel(planet.data);
  controlsHint.classList.add('hidden');
  controls.autoRotate = false;
  labelElements.forEach(({ el }) => el.classList.add('dim'));
  if (planet.data) {
    document.querySelectorAll('.planet-label').forEach(el => {
      if (el.textContent === planet.data.nameCn) el.classList.remove('dim');
    });
  }
}

function startSunDetailView() {
  if (isDetailMode && selectedPlanet && selectedPlanet.isSun) return;
  selectedPlanet = { isSun: true, data: SUN_DATA, mesh: sunMesh };
  isDetailMode = true;

  const pos = new THREE.Vector3(0, 0, 0);
  const dist = SUN_DATA.radius * 4 + 5;
  const camPos = new THREE.Vector3(dist * 0.6, dist * 0.4, dist);

  animateCameraTo(camPos, pos);
  showDetailPanel(SUN_DATA);
  controlsHint.classList.add('hidden');
  controls.autoRotate = false;
  labelElements.forEach(({ el }) => el.classList.add('dim'));
}

function exitDetailView() {
  if (!isDetailMode) return;
  isDetailMode = false;
  selectedPlanet = null;

  animateCameraTo(new THREE.Vector3(0, 35, 55), new THREE.Vector3(0, 0, 0));
  detailOverlay.classList.remove('active');
  setTimeout(() => {
    controlsHint.classList.remove('hidden');
    controls.autoRotate = true;
  }, 400);
  labelElements.forEach(({ el }) => el.classList.remove('dim'));
  highlightRingMat.opacity = 0;
  if (imageViewer) imageViewer.reset();
}

/* ===================== DETAIL PANEL ===================== */

function showDetailPanel(data) {
  const d = data.info;
  nameCnEl.textContent = data.nameCn;
  nameEnEl.textContent = data.nameEn;

  statsEl.innerHTML = `
    <div class="stat-item"><div class="stat-label">直径</div><div class="stat-value">${d.diameter}</div></div>
    <div class="stat-item"><div class="stat-label">距太阳</div><div class="stat-value">${d.distance}</div></div>
    <div class="stat-item"><div class="stat-label">公转周期</div><div class="stat-value">${d.orbitalPeriod}</div></div>
    <div class="stat-item"><div class="stat-label">自转周期</div><div class="stat-value">${d.rotationPeriod}</div></div>
    <div class="stat-item"><div class="stat-label">卫星数量</div><div class="stat-value">${d.moons}</div></div>
    <div class="stat-item"><div class="stat-label">平均温度</div><div class="stat-value">${d.temperature}</div></div>
  `;

  descEl.innerHTML = `<p>${d.description}</p>`;

  generatePlanetImage(data);
  if (!imageViewer) imageViewer = new ImageViewer(imageViewport, planetImageCanvas);
  imageViewer.reset();
  detailOverlay.classList.add('active');
}

function drawClippedCircle(ctx, cx, cy, r, drawFn) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  drawFn();
  ctx.restore();
}

function drawMercuryImage(ctx, cx, cy, r) {
  const grad = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.3, 0, cx, cy, r);
  grad.addColorStop(0, '#c8c8c8'); grad.addColorStop(0.6, '#a0a0a0'); grad.addColorStop(1, '#686868');
  ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 120; i++) {
    const x = cx + (Math.random() - 0.5) * r * 1.8, y = cy + (Math.random() - 0.5) * r * 1.8;
    const cr = 1 + Math.random() * (i < 20 ? 12 : 5);
    ctx.fillStyle = `rgba(40,40,50,${0.08 + Math.random() * 0.2})`;
    ctx.beginPath(); ctx.arc(x, y, cr, 0, Math.PI * 2); ctx.fill();
    if (cr > 6) { ctx.fillStyle = `rgba(100,100,110,${0.1 + Math.random() * 0.15})`; ctx.beginPath(); ctx.arc(x, y, cr * 0.5, 0, Math.PI * 2); ctx.fill(); }
  }
}

function drawVenusImage(ctx, cx, cy, r) {
  const grad = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.2, 0, cx, cy, r);
  grad.addColorStop(0, '#f0d890'); grad.addColorStop(0.5, '#d4a854'); grad.addColorStop(1, '#b89040');
  ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 50; i++) {
    const y = cy + (Math.random() - 0.5) * r * 1.6;
    const bandH = 4 + Math.random() * 14;
    const alpha = 0.04 + Math.random() * 0.08;
    ctx.fillStyle = `rgba(255,220,160,${alpha})`;
    ctx.fillRect(cx - r, y - bandH / 2, r * 2, bandH);
  }
}

function drawEarthImage(ctx, cx, cy, r) {
  const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 0, cx, cy, r);
  grad.addColorStop(0, '#4a8fe0'); grad.addColorStop(0.6, '#2a6ab0'); grad.addColorStop(1, '#1a3a6a');
  ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  const continents = [
    [0.48, 0.28, 0.10, 0.14, '#3a8a4a'],[0.50, 0.42, 0.16, 0.20, '#2d7a3f'],[0.36, 0.36, 0.11, 0.08, '#3a8a4a'],
    [0.34, 0.26, 0.13, 0.10, '#4a9a5a'],[0.64, 0.28, 0.16, 0.12, '#3a8a4a'],[0.76, 0.52, 0.10, 0.07, '#4a9a5a'],
  ];
  continents.forEach(([rx, ry, rw, rh, color]) => {
    ctx.fillStyle = color; ctx.globalAlpha = 0.8;
    ctx.beginPath(); ctx.ellipse(cx + (rx - 0.5) * r * 2, cy + (ry - 0.5) * r * 2, rw * r * 1.5, rh * r * 1.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  });
  for (let i = 0; i < 40; i++) {
    const x = cx + (Math.random() - 0.5) * r * 1.6, y = cy + (Math.random() - 0.5) * r * 1.6;
    ctx.fillStyle = `rgba(255,255,255,${0.03 + Math.random() * 0.06})`;
    ctx.beginPath(); ctx.ellipse(x, y, 6 + Math.random() * 18, 2 + Math.random() * 4, Math.random() * Math.PI, 0, Math.PI * 2); ctx.fill();
  }
}

function drawMarsImage(ctx, cx, cy, r) {
  const grad = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.3, 0, cx, cy, r);
  grad.addColorStop(0, '#d47040'); grad.addColorStop(0.5, '#c46030'); grad.addColorStop(1, '#9a4820');
  ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 80; i++) {
    const x = cx + (Math.random() - 0.5) * r * 1.8, y = cy + (Math.random() - 0.5) * r * 1.8;
    const cr = 2 + Math.random() * 10;
    ctx.fillStyle = `rgba(60,30,10,${0.06 + Math.random() * 0.15})`;
    ctx.beginPath(); ctx.arc(x, y, cr, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(240,235,230,0.5)';
  ctx.fillRect(cx - r * 1.1, cy - r * 1.15, r * 2.2, r * 0.15);
  ctx.fillStyle = 'rgba(240,235,230,0.3)';
  ctx.fillRect(cx - r * 1.1, cy + r * 0.85, r * 2.2, r * 0.1);
}

function drawJupiterImage(ctx, cx, cy, r) {
  const bandColors = ['#d4a06a','#c4955a','#b8854a','#e8d4a0','#a07040','#d4b890','#c89050','#e0c090'];
  const bandH = r * 2 / 20;
  for (let i = 0; i < 20; i++) {
    const y = cy - r + i * bandH;
    const color = bandColors[i % bandColors.length];
    const h = bandH * (0.5 + Math.random() * 0.6);
    ctx.fillStyle = color;
    ctx.fillRect(cx - r, y - h / 2 + (Math.random() - 0.5) * 3, r * 2, h);
  }
  // Great Red Spot
  const gx = cx + r * 0.3, gy = cy - r * 0.15;
  ctx.fillStyle = '#c06030';
  ctx.beginPath(); ctx.ellipse(gx, gy, r * 0.18, r * 0.10, 0.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d48050';
  ctx.beginPath(); ctx.ellipse(gx - r * 0.02, gy - r * 0.01, r * 0.12, r * 0.06, 0.1, 0, Math.PI * 2); ctx.fill();
}

function drawSaturnImage(ctx, cx, cy, r) {
  const bandColors = ['#e8d4a0','#d4c08a','#c0ac74','#f0e0b0','#b09860','#ddd0a0'];
  const bandH = r * 2 / 16;
  for (let i = 0; i < 16; i++) {
    const y = cy - r + i * bandH;
    const h = bandH * (0.5 + Math.random() * 0.6);
    ctx.fillStyle = bandColors[i % bandColors.length];
    ctx.fillRect(cx - r, y - h / 2 + (Math.random() - 0.5) * 2, r * 2, h);
  }
  // Rings (in front)
  ctx.strokeStyle = 'rgba(200,180,140,0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const rr = r * (1.25 + i * 0.12);
    ctx.globalAlpha = 0.1 + Math.random() * 0.15;
    ctx.beginPath(); ctx.ellipse(cx, cy + r * 0.1, rr, rr * 0.3, 0.3, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawUranusImage(ctx, cx, cy, r) {
  const grad = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.3, 0, cx, cy, r);
  grad.addColorStop(0, '#8ad4e0'); grad.addColorStop(0.5, '#7ec8d4'); grad.addColorStop(1, '#5aa0b0');
  ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 20; i++) {
    const y = cy + (Math.random() - 0.5) * r * 1.6;
    ctx.fillStyle = `rgba(255,255,255,${0.015 + Math.random() * 0.025})`;
    ctx.fillRect(cx - r, y - 1, r * 2, 1 + Math.random() * 2);
  }
}

function drawNeptuneImage(ctx, cx, cy, r) {
  const grad = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.3, 0, cx, cy, r);
  grad.addColorStop(0, '#4060e0'); grad.addColorStop(0.5, '#3050d4'); grad.addColorStop(1, '#1e3090');
  ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 15; i++) {
    const y = cy + (Math.random() - 0.5) * r * 1.6;
    ctx.fillStyle = `rgba(100,150,255,${0.02 + Math.random() * 0.03})`;
    ctx.fillRect(cx - r, y - 1, r * 2, 1 + Math.random() * 3);
  }
  // Dark spot
  ctx.fillStyle = 'rgba(20,30,60,0.4)';
  ctx.beginPath(); ctx.ellipse(cx + r * 0.25, cy + r * 0.2, r * 0.15, r * 0.10, 0.2, 0, Math.PI * 2); ctx.fill();
}

function drawSunImage(ctx, cx, cy, r) {
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  grad.addColorStop(0, '#fff8e0'); grad.addColorStop(0.3, '#ffdd44'); grad.addColorStop(0.7, '#ffaa00'); grad.addColorStop(1, '#ff6600');
  ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  // Surface granulation
  for (let i = 0; i < 200; i++) {
    const x = cx + (Math.random() - 0.5) * r * 1.8, y = cy + (Math.random() - 0.5) * r * 1.8;
    const cr = 2 + Math.random() * 14;
    const bright = Math.random() > 0.5 ? 0.05 : -0.05;
    ctx.fillStyle = `rgba(255,200,50,${Math.abs(bright)})`;
    ctx.beginPath(); ctx.arc(x, y, cr, 0, Math.PI * 2); ctx.fill();
  }
  // Sunspots
  ctx.fillStyle = 'rgba(80,30,0,0.25)';
  ctx.beginPath(); ctx.ellipse(cx - r * 0.2, cy - r * 0.3, r * 0.10, r * 0.08, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(60,20,0,0.2)';
  ctx.beginPath(); ctx.ellipse(cx + r * 0.35, cy + r * 0.15, r * 0.07, r * 0.05, 0.3, 0, Math.PI * 2); ctx.fill();
}

function generatePlanetImage(planet) {
  const canvas = planetImageCanvas;
  const vpW = imageViewport.clientWidth || 600;
  const vpH = imageViewport.clientHeight || 500;
  const scale = 2;
  canvas.width = vpW * scale;
  canvas.height = vpH * scale;
  canvas.style.width = vpW + 'px';
  canvas.style.height = vpH + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  const dw = vpW, dh = vpH;

  const isSun = planet.id === 'sun';
  const r = Math.min(dw, dh) * 0.32;
  const cx = dw / 2, cy = dh / 2;

  const glowColor = new THREE.Color(isSun ? '#ffdd44' : planet.color1);

  function drawBackground() {
    ctx.fillStyle = '#0a0a20';
    ctx.fillRect(0, 0, dw, dh);
  }

  function drawGlow() {
    const gr = r * (isSun ? 2.5 : 1.3);
    const g = ctx.createRadialGradient(cx, cy, r * 0.3, cx, cy, gr);
    g.addColorStop(0, `rgba(${glowColor.r*255|0},${glowColor.g*255|0},${glowColor.b*255|0},${isSun ? 0.35 : 0.18})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, dw, dh);
  }

  function drawSpecular() {
    if (isSun) return;
    const spec = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, 0, cx - r * 0.35, cy - r * 0.35, r * 0.4);
    spec.addColorStop(0, 'rgba(255,255,255,0.12)');
    spec.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = spec; ctx.fill();
  }

  function drawProcedural() {
    const drawMap = {
      mercury: drawMercuryImage, venus: drawVenusImage, earth: drawEarthImage,
      mars: drawMarsImage, jupiter: drawJupiterImage, saturn: drawSaturnImage,
      uranus: drawUranusImage, neptune: drawNeptuneImage, sun: drawSunImage
    };
    const drawFn = drawMap[planet.id] || drawMercuryImage;
    drawClippedCircle(ctx, cx, cy, r, () => drawFn(ctx, cx, cy, r));
  }

  // Draw procedural version immediately (no delay)
  drawBackground();
  drawGlow();
  drawProcedural();
  drawSpecular();

  // Replace with real texture when loaded
  const url = REAL_TEXTURE_URLS[planet.id];
  if (!url) return;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    drawBackground();
    drawGlow();
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(img, cx - r * 1.1, cy - r * 1.1, r * 2.2, r * 2.2);
    ctx.restore();
    drawSpecular();
  };
  img.src = url;
}

/* ===================== INTERACTION ===================== */

function getPlanetByIndex(index) {
  return planets[index] || null;
}

function onPointerMove(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
}

function onPointerDown(event) {
  if (event.button !== 0) return;
  if (isAnimatingCamera) return;

  raycaster.setFromCamera(pointer, camera);
  const intersects = raycaster.intersectObjects(raycasterTargets);

  if (intersects.length > 0) {
    const hit = intersects[0].object;
    if (hit.userData.isSun) {
      if (selectedPlanet && selectedPlanet.isSun) return;
      startSunDetailView();
      return;
    }
    const idx = hit.userData.planetIndex;
    if (idx !== undefined) {
      const planet = planets[idx];
      if (selectedPlanet === planet) return;
      startDetailView(planet);
    }
  }
}

function updateHover() {
  if (isAnimatingCamera) {
    document.body.style.cursor = 'default';
    highlightRingMat.opacity = 0;
    return;
  }

  raycaster.setFromCamera(pointer, camera);
  const intersects = raycaster.intersectObjects(raycasterTargets);

  if (intersects.length > 0) {
    const hit = intersects[0].object;
    if (hit.userData.isSun) {
      document.body.style.cursor = 'pointer';
      if (!isDetailMode || (selectedPlanet && !selectedPlanet.isSun)) {
        highlightRing.position.set(0, 0.2, 0);
        highlightRing.scale.set(SUN_DATA.radius * 1.8, SUN_DATA.radius * 1.8, SUN_DATA.radius * 1.8);
        highlightRingMat.opacity = 0.5;
      }
      hoveredPlanet = { isSun: true };
      return;
    }
    const idx = hit.userData.planetIndex;
    if (idx !== undefined) {
      const planet = planets[idx];
      if (hoveredPlanet !== planet) {
        hoveredPlanet = planet;
        document.body.style.cursor = 'pointer';
      }
      if (selectedPlanet !== planet) {
        highlightRing.position.copy(planet.mesh.position);
        highlightRing.position.y += 0.2;
        const scale = planet.data.radius * 1.8;
        highlightRing.scale.set(scale, scale, scale);
        highlightRingMat.opacity = 0.5;
      }
      return;
    }
  }
  hoveredPlanet = null;
  document.body.style.cursor = 'default';
  if (!isDetailMode) highlightRingMat.opacity = 0;
}

/* ===================== ANIMATION ===================== */

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  const elapsed = clock.getElapsedTime();

  // Sun rotation
  sunMesh.rotation.y += delta * 0.1;

  // Planet revolution & rotation
  planets.forEach(p => {
    p.currentAngle += delta * p.data.orbitalSpeed;
    p.mesh.position.x = p.data.orbitRadius * Math.cos(p.currentAngle);
    p.mesh.position.z = p.data.orbitRadius * Math.sin(p.currentAngle);
    p.mesh.rotation.y += delta * p.data.rotationSpeed;

    // Moon orbits (local position around planet)
    p.moons.forEach(m => {
      m.angle += delta * m.data.orbitalSpeed;
      m.mesh.position.x = m.data.orbitRadius * Math.cos(m.angle);
      m.mesh.position.z = m.data.orbitRadius * Math.sin(m.angle);
    });
  });

  // Asteroid belt slow rotation
  asteroidBelt.rotation.y += delta * 0.006;

  // Camera animation
  if (cameraState.animating) {
    cameraState.progress += delta * 1.2;
    if (cameraState.progress >= 1) {
      cameraState.progress = 1;
      cameraState.animating = false;
      isAnimatingCamera = false;
      controls.enabled = true;
    }
    const t = cameraState.progress;
    const ease = t * t * (3 - 2 * t); // smoothstep
    camera.position.lerpVectors(cameraState.currentPosition, cameraState.position, ease);
    controls.target.lerpVectors(cameraState.currentTarget, cameraState.target, ease);
  }

  // Follow selected planet in detail mode
  if (isDetailMode && !cameraState.animating && selectedPlanet) {
    const pos = selectedPlanet.mesh.position.clone();
    const dist = selectedPlanet.data.radius * 6 + 3;
    const targetPos = new THREE.Vector3(pos.x + dist * 0.6, Math.max(pos.y + dist * 0.5, 1), pos.z + dist);
    camera.position.lerp(targetPos, 0.02);
    controls.target.lerp(pos, 0.04);
  }

  // Update hover state
  updateHover();

  // Glow pulse
  const pulse = 0.85 + 0.15 * Math.sin(elapsed * 0.5);
  glowSprite.scale.set(28 * pulse, 28 * pulse, 1);

  // Update labels
  const labelContainerWidth = window.innerWidth;
  const labelContainerHeight = window.innerHeight;
  labelElements.forEach(({ el, mesh, offset }) => {
    const pos = mesh.position.clone();
    pos.y += offset;
    pos.project(camera);
    const x = (pos.x * 0.5 + 0.5) * labelContainerWidth;
    const y = (-pos.y * 0.5 + 0.5) * labelContainerHeight;
    if (pos.z > 1) {
      el.style.display = 'none';
    } else {
      el.style.display = 'block';
      el.style.left = x + 'px';
      el.style.top = y + 'px';
    }
  });

  // Highlight ring follow
  if (highlightRingMat.opacity > 0 && hoveredPlanet && !isDetailMode && !hoveredPlanet.isSun) {
    highlightRing.position.copy(hoveredPlanet.mesh.position);
    highlightRing.position.y += 0.2;
  }

  controls.update();
  renderer.render(scene, camera);
}

/* ===================== RESIZE ===================== */

function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}

/* ===================== INIT ===================== */

function init() {
  // Event listeners
  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('resize', onResize);

  closeBtn.addEventListener('click', exitDetailView);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isDetailMode) exitDetailView();
  });

  // Hide loading
  setTimeout(() => loading.classList.add('hidden'), 600);

  // Start animation
  animate();
}

init();
