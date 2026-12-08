import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const HERO_ACCENT_HEX = 0x2f6b55;
const HERO_HALO_CSS =
  'radial-gradient(circle at 50% 50%, rgba(31,92,70,0.1) 0%, rgba(197,168,122,0.14) 36%, rgba(255,255,255,0) 70%)';

interface SatelliteSpec {
  radius: number;
  tiltX: number;
  tiltZ: number;
  speed: number;
  offset: number;
  color: number;
  emissiveColor: number;
  trailRgb: [number, number, number];
  size: number;
}

const SATELLITE_SPECS: SatelliteSpec[] = [
  {
    radius: 1.38,
    tiltX: 0.58,
    tiltZ: 0.26,
    speed: 0.72,
    offset: 0.4,
    color: 0x2f6b55,
    emissiveColor: 0x3f8f71,
    trailRgb: [0.18, 0.42, 0.33],
    size: 0.064,
  },
  {
    radius: 1.66,
    tiltX: -0.74,
    tiltZ: 0.48,
    speed: -0.54,
    offset: 2.2,
    color: 0xc5a87a,
    emissiveColor: 0xe2c79a,
    trailRgb: [0.77, 0.66, 0.48],
    size: 0.062,
  },
  {
    radius: 1.94,
    tiltX: 0.9,
    tiltZ: -0.42,
    speed: 0.46,
    offset: 4.15,
    color: 0x161412,
    emissiveColor: 0x3b352f,
    trailRgb: [0.12, 0.11, 0.1],
    size: 0.058,
  },
  {
    radius: 1.38,
    tiltX: 0.58,
    tiltZ: 0.26,
    speed: 0.72,
    offset: 3.54,
    color: 0xd9be91,
    emissiveColor: 0xf4e3c1,
    trailRgb: [0.85, 0.75, 0.57],
    size: 0.048,
  },
];

const TRAIL_SEGMENTS = 36;

// Precomputed 72 watchmaker compass ticks for the SVG backdrop
const COMPASS_TICKS = Array.from({ length: 72 }, (_, i) => {
  const angleDeg = i * 5;
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const isCardinal = angleDeg % 90 === 0;
  const isMajor = angleDeg % 30 === 0;
  const rOuter = 176;
  const rInner = isCardinal ? 163 : isMajor ? 168 : 172;
  return {
    key: angleDeg,
    x1: 200 + Math.cos(rad) * rInner,
    y1: 200 + Math.sin(rad) * rInner,
    x2: 200 + Math.cos(rad) * rOuter,
    y2: 200 + Math.sin(rad) * rOuter,
    isCardinal,
    isMajor,
  };
});

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createEllipticalContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.03,
      size / 2,
      size / 2,
      size * 0.48,
    );
    grad.addColorStop(0, 'rgba(22, 20, 18, 0.34)');
    grad.addColorStop(0.32, 'rgba(35, 31, 27, 0.18)');
    grad.addColorStop(0.64, 'rgba(130, 114, 92, 0.07)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const _tmpVec = new THREE.Vector3();
const _tmpVecNext = new THREE.Vector3();
const _tmpTangent = new THREE.Vector3();
const _tmpPerp = new THREE.Vector3();
const _tmpEuler = new THREE.Euler();
const _tmpMat = new THREE.Matrix4();
const _tmpQuat = new THREE.Quaternion();
const _tmpScale = new THREE.Vector3();
const _tmpPos = new THREE.Vector3();
const _camDir = new THREE.Vector3(0, 0, 1);

export function HolographicReactorCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const dragStateRef = useRef({
    dragging: false,
    pointerId: -1,
    lastX: 0,
    lastY: 0,
    rotX: 0.16,
    rotY: -0.24,
    velX: 0,
    velY: 0,
    hoverX: 0,
    hoverY: 0,
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x000000, 0);

    const getDpr = () =>
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 2, 2.5);

    const rect = container.getBoundingClientRect();
    let width = Math.max(260, rect.width);
    let height = Math.max(260, rect.height);
    renderer.setPixelRatio(getDpr());
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.16, 7.1);
    camera.lookAt(0, -0.06, 0);

    // Procedural Studio Environment Map via RoomEnvironment (zero external assets)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // 3-Point Warm Luxury Studio Lighting Rig (High-Contrast Specular Shaping)
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe4d7c3, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff9f0, 2.8);
    keyLight.position.set(4.8, 5.6, 5.4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 2.25);
    rimLight.position.set(-5.0, 3.8, -4.2);
    scene.add(rimLight);

    const accentPointLight = new THREE.PointLight(
      HERO_ACCENT_HEX,
      1.8,
      14,
      1.6,
    );
    accentPointLight.position.set(-2.6, -1.8, 3.4);
    scene.add(accentPointLight);

    // Master Sculpture Root Group (Centered Cleanly Inside Card)
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.y = 0.04;
    scene.add(sculptureGroup);

    const disposables: Array<{ dispose: () => void }> = [];

    // 1A. Deep Faceted Glossy Obsidian-Espresso Inner Nucleus (#231F1B)
    const nucleusGeo = new THREE.IcosahedronGeometry(0.67, 1);
    const nucleusMat = new THREE.MeshPhysicalMaterial({
      color: 0x231f1b,
      roughness: 0.17,
      metalness: 0.82,
      flatShading: true,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      sheen: 0.35,
      sheenRoughness: 0.3,
      sheenColor: new THREE.Color(0xc5a87a),
      envMapIntensity: 2.0,
    });
    const obsidianNucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    obsidianNucleus.renderOrder = 2;
    sculptureGroup.add(obsidianNucleus);
    disposables.push(nucleusGeo, nucleusMat);

    // 1B. Brushed Champagne-Gold Etched Facet Wireframe on Obsidian Nucleus
    const facetEdgesGeo = new THREE.EdgesGeometry(nucleusGeo);
    const facetEdgesMat = new THREE.LineBasicMaterial({
      color: 0xc5a87a,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const obsidianEdges = new THREE.LineSegments(facetEdgesGeo, facetEdgesMat);
    obsidianEdges.scale.setScalar(1.012);
    obsidianEdges.renderOrder = 3;
    obsidianNucleus.add(obsidianEdges);
    disposables.push(facetEdgesGeo, facetEdgesMat);

    // 1C. Inner Precision Accent Core Collar
    const coreRingGeo = new THREE.TorusGeometry(0.75, 0.016, 16, 96);
    const coreRingMat = new THREE.MeshPhysicalMaterial({
      color: HERO_ACCENT_HEX,
      emissive: new THREE.Color(HERO_ACCENT_HEX),
      emissiveIntensity: 0.42,
      metalness: 0.85,
      roughness: 0.2,
      clearcoat: 1.0,
    });
    const innerAccentRing = new THREE.Mesh(coreRingGeo, coreRingMat);
    innerAccentRing.rotation.x = Math.PI * 0.38;
    innerAccentRing.renderOrder = 4;
    sculptureGroup.add(innerAccentRing);
    disposables.push(coreRingGeo, coreRingMat);

    // 2A. Outer Translucent Frosted-Pearl Glass Shell
    const glassShellGeo = new THREE.SphereGeometry(0.95, 64, 64);
    const glassShellMat = new THREE.MeshPhysicalMaterial({
      color: 0xfffdf9,
      roughness: 0.09,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 0.5,
      iridescenceIOR: 1.34,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      envMapIntensity: 1.65,
    });
    const pearlGlassShell = new THREE.Mesh(glassShellGeo, glassShellMat);
    pearlGlassShell.renderOrder = 6;
    sculptureGroup.add(pearlGlassShell);
    disposables.push(glassShellGeo, glassShellMat);

    // 2B. Pure-White HDR Specular Softbox Glint & Champagne Fresnel Rim Shell
    const fresnelGeo = new THREE.SphereGeometry(0.972, 64, 64);
    const fresnelMat = new THREE.ShaderMaterial({
      uniforms: {
        uRimColor: { value: new THREE.Color(0xffffff) },
        uAccentColor: { value: new THREE.Color(0xdcc39a) },
        uLightDir: { value: new THREE.Vector3(0.55, 0.68, 0.48).normalize() },
      },
      vertexShader: `
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vNormalWorld = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uRimColor;
        uniform vec3 uAccentColor;
        uniform vec3 uLightDir;
        varying vec3 vNormalWorld;
        varying vec3 vViewDir;
        void main() {
          vec3 N = normalize(vNormalWorld);
          vec3 V = normalize(vViewDir);
          float ndotv = clamp(dot(N, V), 0.0, 1.0);
          float rim = pow(1.0 - ndotv, 2.8);
          vec3 H = normalize(uLightDir + V);
          float spec = pow(clamp(dot(N, H), 0.0, 1.0), 42.0);
          vec3 col = mix(uAccentColor, uRimColor, smoothstep(0.12, 0.82, rim));
          col += uRimColor * spec * 1.15;
          float alpha = clamp(rim * 0.72 + spec * 0.68, 0.0, 0.92);
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const fresnelShell = new THREE.Mesh(fresnelGeo, fresnelMat);
    fresnelShell.renderOrder = 7;
    sculptureGroup.add(fresnelShell);
    disposables.push(fresnelGeo, fresnelMat);

    // Shared High-Contrast Luxury Metals
    const champagneMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0xc5a87a,
      metalness: 0.94,
      roughness: 0.17,
      anisotropy: 0.82,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.7,
    });

    const deepGraphiteMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0x1c1916,
      metalness: 0.88,
      roughness: 0.24,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.55,
    });
    disposables.push(champagneMetalMat, deepGraphiteMetalMat);

    // 2C. Brushed Champagne-Gold Meridian Arcs & Equatorial Finial Hugging Pearl Shell
    const meridianGroup = new THREE.Group();
    const meridianGeo = new THREE.TorusGeometry(0.992, 0.011, 20, 128);
    const meridianA = new THREE.Mesh(meridianGeo, champagneMetalMat);
    meridianA.rotation.y = Math.PI * 0.25;
    meridianA.renderOrder = 8;
    const meridianB = new THREE.Mesh(meridianGeo, champagneMetalMat);
    meridianB.rotation.y = -Math.PI * 0.25;
    meridianB.rotation.x = Math.PI * 0.5;
    meridianB.renderOrder = 8;

    const eqCollarGeo = new THREE.TorusGeometry(1.015, 0.014, 20, 128);
    const eqCollar = new THREE.Mesh(eqCollarGeo, deepGraphiteMetalMat);
    eqCollar.rotation.x = Math.PI * 0.5;
    eqCollar.renderOrder = 8;

    meridianGroup.add(meridianA, meridianB, eqCollar);
    sculptureGroup.add(meridianGroup);
    disposables.push(meridianGeo, eqCollarGeo);

    // 3. Layered Brushed Champagne-Gold & Deep Graphite Precision Gyroscopes
    const ringConfigs = [
      {
        radius: 1.38,
        tube: 0.015,
        tiltX: 0.58,
        tiltZ: 0.26,
        speedY: 0.26,
        isGraphite: false,
        arcColor: 0xc5a87a,
        arcOpacity: 0.34,
      },
      {
        radius: 1.66,
        tube: 0.0145,
        tiltX: -0.74,
        tiltZ: 0.48,
        speedY: -0.2,
        isGraphite: true,
        arcColor: 0x161412,
        arcOpacity: 0.42,
      },
      {
        radius: 1.94,
        tube: 0.012,
        tiltX: 0.9,
        tiltZ: -0.42,
        speedY: 0.15,
        isGraphite: false,
        arcColor: 0x161412,
        arcOpacity: 0.32,
      },
    ];

    const ringGroups: Array<{ group: THREE.Group; speedY: number }> = [];

    ringConfigs.forEach((cfg, idx) => {
      const rGroup = new THREE.Group();
      rGroup.rotation.x = cfg.tiltX;
      rGroup.rotation.z = cfg.tiltZ;

      const torusGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 22, 160);
      const torusMesh = new THREE.Mesh(
        torusGeo,
        cfg.isGraphite ? deepGraphiteMetalMat : champagneMetalMat,
      );
      torusMesh.renderOrder = 9 + idx;
      rGroup.add(torusMesh);
      disposables.push(torusGeo);

      // Precision Companion Hairline Ring for outer gyroscope
      if (idx === 2) {
        const companionGeo = new THREE.TorusGeometry(
          cfg.radius + 0.075,
          0.0055,
          14,
          140,
        );
        const companionMesh = new THREE.Mesh(
          companionGeo,
          deepGraphiteMetalMat,
        );
        companionMesh.renderOrder = 9 + idx;
        rGroup.add(companionMesh);
        disposables.push(companionGeo);
      }

      // Translucent Motion Arc Ribbon (depthWrite: false guarantees zero clipping)
      const arcGeo = new THREE.TorusGeometry(
        cfg.radius,
        cfg.tube * 2.6,
        12,
        128,
        Math.PI * 0.95,
      );
      const arcMat = new THREE.MeshBasicMaterial({
        color: cfg.arcColor,
        transparent: true,
        opacity: cfg.arcOpacity,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const arcMesh = new THREE.Mesh(arcGeo, arcMat);
      arcMesh.renderOrder = 12 + idx;
      rGroup.add(arcMesh);
      disposables.push(arcGeo, arcMat);

      sculptureGroup.add(rGroup);
      ringGroups.push({ group: rGroup, speedY: cfg.speedY });
    });

    // 4. Watchmaker Precision 48-Tick 3D Chapter Dial (InstancedMesh)
    const tickCount = 48;
    const tickGeo = new THREE.BoxGeometry(0.011, 0.056, 0.006);
    const tickMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.72,
      roughness: 0.28,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    const tickInstanced = new THREE.InstancedMesh(tickGeo, tickMat, tickCount);
    tickInstanced.renderOrder = 5;
    const dialRadius = 2.15;
    const cardinalColor = new THREE.Color(0x161412);
    const majorColor = new THREE.Color(0x645e55);
    const minorColor = new THREE.Color(0xc5a87a);

    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const isCardinal = i % 12 === 0;
      const isQuarter = i % 4 === 0;
      _tmpPos.set(Math.cos(a) * dialRadius, Math.sin(a) * dialRadius, 0);
      _tmpEuler.set(0, 0, a + Math.PI / 2);
      _tmpQuat.setFromEuler(_tmpEuler);
      _tmpScale.set(
        isCardinal ? 1.5 : 0.88,
        isCardinal ? 1.9 : isQuarter ? 1.2 : 0.65,
        1,
      );
      _tmpMat.compose(_tmpPos, _tmpQuat, _tmpScale);
      tickInstanced.setMatrixAt(i, _tmpMat);
      tickInstanced.setColorAt(
        i,
        isCardinal ? cardinalColor : isQuarter ? majorColor : minorColor,
      );
    }
    tickInstanced.instanceMatrix.needsUpdate = true;
    if (tickInstanced.instanceColor) tickInstanced.instanceColor.needsUpdate = true;
    tickInstanced.computeBoundingSphere();

    const dialGroup = new THREE.Group();
    dialGroup.rotation.x = 0.2;
    dialGroup.rotation.y = -0.18;
    dialGroup.add(tickInstanced);
    sculptureGroup.add(dialGroup);
    disposables.push(tickGeo, tickMat);

    // 5. Glowing Emerald, Champagne & Obsidian Satellites with Tapered Ribbon Trails
    interface SatelliteRuntime {
      spec: SatelliteSpec;
      mesh: THREE.Mesh;
      halo: THREE.Mesh;
      trailMesh: THREE.Mesh;
      trailPositions: Float32Array;
      trailColors: Float32Array;
    }

    const satGeo = new THREE.SphereGeometry(1, 24, 24);
    const haloGeo = new THREE.SphereGeometry(2.15, 16, 16);
    disposables.push(satGeo, haloGeo);

    const satRuntimes: SatelliteRuntime[] = SATELLITE_SPECS.map((spec, idx) => {
      const satMat = new THREE.MeshPhysicalMaterial({
        color: spec.color,
        roughness: 0.14,
        metalness: spec.color === 0xc5a87a ? 0.92 : 0.35,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        emissive: new THREE.Color(spec.emissiveColor),
        emissiveIntensity: spec.color === 0x2f6b55 ? 0.45 : 0.22,
      });
      const mesh = new THREE.Mesh(satGeo, satMat);
      mesh.scale.setScalar(spec.size);
      mesh.renderOrder = 16 + idx;
      sculptureGroup.add(mesh);

      const haloMat = new THREE.MeshBasicMaterial({
        color: spec.emissiveColor,
        transparent: true,
        opacity: 0.26,
        depthWrite: false,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.scale.setScalar(spec.size);
      halo.renderOrder = 15 + idx;
      sculptureGroup.add(halo);

      // Tapered 3D ribbon geometry (2 vertices per trail sample -> smooth thick-to-razor tail)
      const vertexCount = TRAIL_SEGMENTS * 2;
      const trailPositions = new Float32Array(vertexCount * 3);
      const trailColors = new Float32Array(vertexCount * 4);
      const indices: number[] = [];
      for (let k = 0; k < TRAIL_SEGMENTS - 1; k++) {
        const a = k * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }

      const trailGeo = new THREE.BufferGeometry();
      trailGeo.setAttribute(
        'position',
        new THREE.BufferAttribute(trailPositions, 3),
      );
      trailGeo.setAttribute(
        'color',
        new THREE.BufferAttribute(trailColors, 4),
      );
      trailGeo.setIndex(indices);

      const trailMat = new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const trailMesh = new THREE.Mesh(trailGeo, trailMat);
      trailMesh.frustumCulled = false;
      trailMesh.renderOrder = 14 + idx;
      sculptureGroup.add(trailMesh);

      disposables.push(satMat, haloMat, trailGeo, trailMat);

      return {
        spec,
        mesh,
        halo,
        trailMesh,
        trailPositions,
        trailColors,
      };
    });

    // 6. Soft Grounded Elliptical Contact Shadow Directly Beneath the Orb
    const shadowTexture = createEllipticalContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(3.45, 2.35);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.set(0, -1.84, 0);
    contactShadow.renderOrder = 0;
    scene.add(contactShadow);
    disposables.push(shadowTexture, shadowGeo, shadowMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const computeSatellitePos = (
      spec: SatelliteSpec,
      angle: number,
      target: THREE.Vector3,
    ) => {
      target.set(
        Math.cos(angle) * spec.radius,
        Math.sin(angle) * spec.radius,
        0,
      );
      _tmpEuler.set(spec.tiltX, 0, spec.tiltZ, 'XYZ');
      target.applyEuler(_tmpEuler);
    };

    let orbitPhase = 0;

    const updateScene = (elapsed: number, dt: number) => {
      const ds = dragStateRef.current;
      orbitPhase += dt;

      // Smooth touch/drag inertia + spring toward balanced hero pose
      if (!ds.dragging) {
        const decay = Math.exp(-4.4 * dt);
        ds.velX *= decay;
        ds.velY *= decay;
        ds.rotX += ds.velX * dt * 60;
        ds.rotY += ds.velY * dt * 60;

        const targetRestX = 0.16 + ds.hoverY * 0.22;
        const targetRestY = -0.24 + ds.hoverX * 0.34;
        ds.rotX = THREE.MathUtils.damp(ds.rotX, targetRestX, 2.6, dt);
        ds.rotY = THREE.MathUtils.damp(ds.rotY, targetRestY, 2.2, dt);
      }

      // Gentle vertical levitation synced with grounded elliptical shadow
      const floatWave = Math.sin(elapsed * 1.45);
      sculptureGroup.position.y = 0.04 + floatWave * 0.075;
      sculptureGroup.rotation.x = ds.rotX;
      sculptureGroup.rotation.y = ds.rotY + elapsed * 0.14;

      const shadowScale = 1.0 - floatWave * 0.08;
      contactShadow.scale.set(shadowScale, shadowScale, 1);
      shadowMat.opacity = 0.85 - floatWave * 0.14;

      // Counter-rotate faceted obsidian nucleus & meridian arcs
      obsidianNucleus.rotation.y = -elapsed * 0.34;
      obsidianNucleus.rotation.x = Math.sin(elapsed * 0.42) * 0.22;
      innerAccentRing.rotation.z = elapsed * 0.55;
      innerAccentRing.rotation.y = elapsed * 0.28;
      meridianGroup.rotation.y = elapsed * 0.22;
      dialGroup.rotation.z = elapsed * 0.032;

      // Spin layered champagne & graphite precision gyroscopes
      for (let i = 0; i < ringGroups.length; i++) {
        ringGroups[i].group.rotation.z += ringGroups[i].speedY * dt;
      }

      // Update satellites and smooth tapered ribbon trails (zero allocations)
      for (let s = 0; s < satRuntimes.length; s++) {
        const rt = satRuntimes[s];
        const headAngle = orbitPhase * rt.spec.speed + rt.spec.offset;
        computeSatellitePos(rt.spec, headAngle, _tmpVec);
        rt.mesh.position.copy(_tmpVec);
        rt.halo.position.copy(_tmpVec);

        const depthNorm = THREE.MathUtils.clamp(
          (_tmpVec.z + 2.0) / 4.0,
          0.3,
          1.0,
        );
        rt.mesh.scale.setScalar(rt.spec.size * (0.85 + depthNorm * 0.25));
        rt.halo.scale.setScalar(rt.spec.size * (0.95 + depthNorm * 0.35));

        const trailSpan = 0.95 * (rt.spec.speed >= 0 ? -1 : 1);
        const [r, g, b] = rt.spec.trailRgb;
        const maxHalfWidth = rt.spec.size * 0.52;

        for (let k = 0; k < TRAIL_SEGMENTS; k++) {
          const frac = k / (TRAIL_SEGMENTS - 1);
          const segAngle = headAngle + frac * trailSpan;
          const nextAngle =
            headAngle + Math.min(1, frac + 0.025) * trailSpan;
          computeSatellitePos(rt.spec, segAngle, _tmpVec);
          computeSatellitePos(rt.spec, nextAngle, _tmpVecNext);

          _tmpTangent.subVectors(_tmpVecNext, _tmpVec);
          if (_tmpTangent.lengthSq() < 1e-6) {
            _tmpTangent.set(1, 0, 0);
          } else {
            _tmpTangent.normalize();
          }

          _tmpPerp.crossVectors(_tmpTangent, _camDir);
          if (_tmpPerp.lengthSq() < 1e-6) {
            _tmpPerp.set(0, 1, 0);
          } else {
            _tmpPerp.normalize();
          }

          const taper = Math.pow(1.0 - frac, 1.55);
          const hw = maxHalfWidth * taper;

          const vIdx = k * 2;
          const p0 = vIdx * 3;
          const p1 = (vIdx + 1) * 3;
          rt.trailPositions[p0] = _tmpVec.x + _tmpPerp.x * hw;
          rt.trailPositions[p0 + 1] = _tmpVec.y + _tmpPerp.y * hw;
          rt.trailPositions[p0 + 2] = _tmpVec.z + _tmpPerp.z * hw;

          rt.trailPositions[p1] = _tmpVec.x - _tmpPerp.x * hw;
          rt.trailPositions[p1 + 1] = _tmpVec.y - _tmpPerp.y * hw;
          rt.trailPositions[p1 + 2] = _tmpVec.z - _tmpPerp.z * hw;

          const alpha = Math.pow(1.0 - frac, 1.9) * 0.85;
          const c0 = vIdx * 4;
          const c1 = (vIdx + 1) * 4;
          rt.trailColors[c0] = r;
          rt.trailColors[c0 + 1] = g;
          rt.trailColors[c0 + 2] = b;
          rt.trailColors[c0 + 3] = alpha;

          rt.trailColors[c1] = r;
          rt.trailColors[c1 + 1] = g;
          rt.trailColors[c1 + 2] = b;
          rt.trailColors[c1 + 3] = alpha;
        }
        rt.trailMesh.geometry.attributes.position.needsUpdate = true;
        rt.trailMesh.geometry.attributes.color.needsUpdate = true;
      }
    };

    let frameId = 0;
    let disposed = false;
    let isInViewport = true;
    let isPageVisible = !document.hidden;
    let elapsedSeconds = 0;
    let lastTimestamp = performance.now();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    const tick = () => {
      if (disposed || !isInViewport || !isPageVisible) {
        frameId = 0;
        return;
      }
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) * 0.001));
      lastTimestamp = now;
      elapsedSeconds += dt;

      updateScene(elapsedSeconds, dt);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (disposed) return;
      if (prefersReducedMotion) {
        updateScene(2.4, 0.016);
        renderer.render(scene, camera);
        return;
      }
      if (!frameId && isInViewport && isPageVisible) {
        lastTimestamp = performance.now();
        frameId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        frameId = 0;
      }
    };

    const handleResize = () => {
      if (disposed) return;
      const r = container.getBoundingClientRect();
      width = Math.max(260, r.width);
      height = Math.max(260, r.height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getDpr());
      renderer.setSize(width, height, false);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInViewport = Boolean(entries[0]?.isIntersecting);
        if (isInViewport) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startLoop();

    return () => {
      disposed = true;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      disposables.forEach((d) => d.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const ds = dragStateRef.current;
    ds.dragging = true;
    ds.pointerId = e.pointerId;
    ds.lastX = e.clientX;
    ds.lastY = e.clientY;
    ds.velX = 0;
    ds.velY = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const ds = dragStateRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      ds.hoverX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ds.hoverY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    }

    if (!ds.dragging || ds.pointerId !== e.pointerId) return;

    const dx = e.clientX - ds.lastX;
    const dy = e.clientY - ds.lastY;
    ds.lastX = e.clientX;
    ds.lastY = e.clientY;

    const deltaY = dx * 0.009;
    const deltaX = dy * 0.008;
    ds.rotY += deltaY;
    ds.rotX = THREE.MathUtils.clamp(ds.rotX + deltaX, -0.95, 0.95);
    ds.velY = deltaY * 0.76;
    ds.velX = deltaX * 0.76;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const ds = dragStateRef.current;
    if (ds.dragging && ds.pointerId === e.pointerId) {
      ds.dragging = false;
      ds.pointerId = -1;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }
  };

  const handlePointerLeave = () => {
    const ds = dragStateRef.current;
    ds.hoverX = 0;
    ds.hoverY = 0;
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D sculpted obsidian-espresso and frosted pearl orbital gyroscope — drag to spin"
      className="relative flex h-[320px] w-full cursor-grab flex-col items-center justify-center overflow-hidden rounded-[18px] bg-[radial-gradient(ellipse_at_50%_46%,#FFFFFF_0%,#FCF9F3_58%,#F4EEE3_100%)] shadow-[inset_0_1px_0_#FFFFFF] select-none active:cursor-grabbing touch-pan-y sm:h-[370px] lg:h-[420px]"
    >
      {/* 1. Crisp Architectural Dot-Matrix Grid */}
      <div
        aria-hidden="true"
        className="hero-studio-dotmatrix pointer-events-none absolute inset-0 opacity-90"
      />

      {/* 2. Warm Sunlit Studio Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: HERO_HALO_CSS }}
      />

      {/* 3. Concentric Watchmaker Compass Rings & Cardinal Degree Ticks (0°/90°/180°/270°) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute left-1/2 top-[52%] h-[84%] w-[84%] max-h-[345px] max-w-[345px] -translate-x-1/2 -translate-y-1/2"
      >
        <circle
          cx="200"
          cy="200"
          r="176"
          fill="none"
          stroke="rgba(31, 28, 24, 0.1)"
          strokeWidth="0.75"
        />
        <circle
          cx="200"
          cy="200"
          r="142"
          fill="none"
          stroke="rgba(197, 168, 122, 0.28)"
          strokeWidth="0.75"
          strokeDasharray="2 5"
        />
        <circle
          cx="200"
          cy="200"
          r="106"
          fill="none"
          stroke="rgba(31, 28, 24, 0.06)"
          strokeWidth="0.75"
        />

        {/* Subtle Architectural Axis Crosshairs */}
        <line
          x1="200"
          y1="38"
          x2="200"
          y2="72"
          stroke="rgba(197, 168, 122, 0.45)"
          strokeWidth="0.75"
        />
        <line
          x1="200"
          y1="328"
          x2="200"
          y2="362"
          stroke="rgba(197, 168, 122, 0.45)"
          strokeWidth="0.75"
        />
        <line
          x1="38"
          y1="200"
          x2="72"
          y2="200"
          stroke="rgba(197, 168, 122, 0.45)"
          strokeWidth="0.75"
        />
        <line
          x1="328"
          y1="200"
          x2="362"
          y2="200"
          stroke="rgba(197, 168, 122, 0.45)"
          strokeWidth="0.75"
        />

        {/* 72 Watchmaker Degree Ticks */}
        {COMPASS_TICKS.map((t) => (
          <line
            key={t.key}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke={
              t.isCardinal
                ? 'rgba(22, 20, 18, 0.45)'
                : t.isMajor
                  ? 'rgba(154, 125, 80, 0.48)'
                  : 'rgba(31, 28, 24, 0.14)'
            }
            strokeWidth={t.isCardinal ? '1.3' : t.isMajor ? '0.9' : '0.65'}
          />
        ))}

        {/* Cardinal Degree Labels */}
        <text
          x="200"
          y="16"
          textAnchor="middle"
          fill="rgba(100, 94, 85, 0.72)"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.12em"
        >
          0°
        </text>
        <text
          x="388"
          y="203"
          textAnchor="middle"
          fill="rgba(100, 94, 85, 0.72)"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.08em"
        >
          90°
        </text>
        <text
          x="200"
          y="394"
          textAnchor="middle"
          fill="rgba(100, 94, 85, 0.72)"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.08em"
        >
          180°
        </text>
        <text
          x="13"
          y="203"
          textAnchor="middle"
          fill="rgba(100, 94, 85, 0.72)"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.08em"
        >
          270°
        </text>
      </svg>

      {/* 4. Dedicated Three.js High-Contrast 3D WebGL Mount Container (Centered) */}
      <div
        ref={mountRef}
        className="absolute inset-0 h-full w-full pt-4"
      />

      {/* 5. Top Floating Porcelain-Glass Bento HUD Widgets (0.94 Opacity + Blur 10px = Zero Bleed-Through) */}
      <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex flex-wrap items-center justify-between gap-2 sm:inset-x-3.5 sm:top-3.5">
        {/* Top-Left Widget: LIVE CORE + Animated Waveform + EDGE · 18ms */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#DCD2C2] bg-[#FFFEFB]/[0.94] px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.04em] text-[#11100E] shadow-[inset_0_1px_0_#FFFFFF,0_8px_18px_-6px_rgba(17,16,14,0.1)] backdrop-blur-[10px]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1F5C46]" />
            <span>LIVE CORE</span>
          </span>
          {/* Subtle 4-Bar Animated Signal Waveform */}
          <span
            aria-hidden="true"
            className="inline-flex h-3 items-center gap-[2px] px-0.5"
          >
            <span className="hero-hud-wave-bar hero-hud-wave-bar-1 h-2.5 w-[2px] rounded-full bg-[#1F5C46]" />
            <span className="hero-hud-wave-bar hero-hud-wave-bar-2 h-3 w-[2px] rounded-full bg-[#8C6A36]" />
            <span className="hero-hud-wave-bar hero-hud-wave-bar-3 h-2 w-[2px] rounded-full bg-[#1F5C46]" />
            <span className="hero-hud-wave-bar hero-hud-wave-bar-4 h-2.5 w-[2px] rounded-full bg-[#11100E]" />
          </span>
          <span className="hidden h-2.5 w-px bg-[#DCD2C2] sm:inline-block" />
          <span className="font-medium text-[#3D3832]">EDGE &middot; 18ms</span>
        </div>

        {/* Top-Right Widget: PRODUCTION · 99.9% UPTIME */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD2C2] bg-[#FFFEFB]/[0.94] px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.04em] text-[#11100E] shadow-[inset_0_1px_0_#FFFFFF,0_8px_18px_-6px_rgba(17,16,14,0.1)] backdrop-blur-[10px]">
          <span className="text-[#575047]">PRODUCTION</span>
          <span className="h-2.5 w-px bg-[#DCD2C2]" />
          <span className="font-semibold text-[#1F5C46]">99.9% UPTIME</span>
        </div>
      </div>
    </div>
  );
}

export default HolographicReactorCanvas;
