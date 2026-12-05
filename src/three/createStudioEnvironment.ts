import * as THREE from 'three';

export interface StudioRig {
  group: THREE.Group;
  archGlowMaterial: THREE.MeshStandardMaterial;
  floorRingMaterial: THREE.MeshStandardMaterial;
  sculptures: THREE.Mesh[];
  dispose: () => void;
}

function createStudioFloorTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0d0f15';
    ctx.fillRect(0, 0, size, size);
    // Subtle dark architectural concrete/epoxy grain
    for (let i = 0; i < 6000; i++) {
      const x = (i * 97) % size;
      const y = (i * 193 + Math.floor(i / 60) * 13) % size;
      const v = 14 + (i % 14);
      ctx.fillStyle = `rgb(${v},${v + 1},${v + 4})`;
      ctx.fillRect(x, y, 2, 2);
    }
    // Fine studio expansion seam lines
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    for (let p = 0; p < size; p += 128) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const grad = ctx.createRadialGradient(size / 2, size / 2, 18, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.92)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.58)');
    grad.addColorStop(0.85, 'rgba(0, 0, 0, 0.14)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

/**
 * Builds the futuristic VANTREX dark automotive pavilion:
 * - Reflective dark studio floor + radial contact shadow grounding
 * - Monumental glowing crimson/cobalt studio arch (echoing the reference design)
 * - Overhead hexagonal detailing LED ceiling array (echoing the reference video)
 * - Sculptural floating liquid-chrome 3D ribbons and reflective glass accents
 */
export function createStudioEnvironment(maxAnisotropy: number): StudioRig {
  const group = new THREE.Group();
  const sculptures: THREE.Mesh[] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const floorTex = createStudioFloorTexture();
  floorTex.anisotropy = maxAnisotropy;
  const shadowTex = createContactShadowTexture();
  disposables.push(floorTex, shadowTex);

  // 1. Dark Polished Studio Floor
  const floorGeo = new THREE.CircleGeometry(24, 64);
  floorGeo.rotateX(-Math.PI / 2);
  const floorMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ffffff'),
    map: floorTex,
    metalness: 0.42,
    roughness: 0.24,
    envMapIntensity: 1.25,
  });
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.position.y = 0;
  floorMesh.receiveShadow = true;
  group.add(floorMesh);
  disposables.push(floorGeo, floorMat);

  // 2. Soft Radial Contact Shadow directly beneath car (prevents any floating feel)
  const shadowGeo = new THREE.PlaneGeometry(5.8, 3.0);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
  });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.position.set(0.04, 0.008, 0);
  group.add(shadowPlane);
  disposables.push(shadowGeo, shadowMat);

  // 3. Recessed Circular Turntable Light Ring on floor
  const floorRingGeo = new THREE.RingGeometry(3.38, 3.44, 72);
  floorRingGeo.rotateX(-Math.PI / 2);
  const floorRingMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E11D2B'),
    emissive: new THREE.Color('#E11D2B'),
    emissiveIntensity: 1.15,
    roughness: 0.2,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const floorRing = new THREE.Mesh(floorRingGeo, floorRingMaterial);
  floorRing.position.y = 0.015;
  group.add(floorRing);
  disposables.push(floorRingGeo, floorRingMaterial);

  // 4. Monumental Glowing Studio Arch Backdrop (vivid crimson matching reference image)
  const archFrameGeo = new THREE.TorusGeometry(4.5, 0.24, 16, 64, Math.PI);
  const archFrameMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#0f1118'),
    metalness: 0.82,
    roughness: 0.26,
    envMapIntensity: 1.15,
  });
  const archFrame = new THREE.Mesh(archFrameGeo, archFrameMat);
  archFrame.position.set(-1.6, 0, -4.9);
  archFrame.rotation.y = 0.24;
  group.add(archFrame);

  const archGlowGeo = new THREE.TorusGeometry(4.24, 0.055, 12, 64, Math.PI);
  const archGlowMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E11D2B'),
    emissive: new THREE.Color('#E11D2B'),
    emissiveIntensity: 1.45,
    roughness: 0.15,
    toneMapped: false,
  });
  const archGlow = new THREE.Mesh(archGlowGeo, archGlowMaterial);
  archGlow.position.set(-1.6, 0, -4.82);
  archGlow.rotation.y = 0.24;
  group.add(archGlow);
  disposables.push(archFrameGeo, archFrameMat, archGlowGeo, archGlowMaterial);

  // Architectural vertical studio columns
  const pillarGeo = new THREE.BoxGeometry(0.45, 7.2, 0.45);
  const pillarPositions: [number, number][] = [
    [-7.5, -5.4],
    [-4.8, -6.6],
    [3.8, -6.4],
    [7.2, -5.0],
  ];
  for (const [px, pz] of pillarPositions) {
    const pillar = new THREE.Mesh(pillarGeo, archFrameMat);
    pillar.position.set(px, 3.6, pz);
    group.add(pillar);
  }
  disposables.push(pillarGeo);

  // 5. Overhead Hexagonal Detailing Bay Ceiling LED Rig (reflected on car paint!)
  const hexMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#f1f5f9'),
  });
  const hexRadius = 0.82;
  const hexGeo = new THREE.RingGeometry(hexRadius - 0.035, hexRadius, 6);
  hexGeo.rotateX(Math.PI / 2);
  const hexCoords: [number, number][] = [
    [0, 0],
    [1.48, 0],
    [-1.48, 0],
    [0.74, 1.28],
    [-0.74, 1.28],
    [0.74, -1.28],
    [-0.74, -1.28],
  ];
  for (const [hx, hz] of hexCoords) {
    const hex = new THREE.Mesh(hexGeo, hexMat);
    hex.position.set(hx, 3.9, hz);
    group.add(hex);
  }
  disposables.push(hexGeo, hexMat);

  // 6. Colorful 3D Art Direction: Graceful Liquid Chrome & Cobalt Glass Ribbons framing periphery
  const liquidChromeMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#dce4f0'),
    metalness: 0.96,
    roughness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    iridescence: 0.85,
    iridescenceIOR: 1.4,
    envMapIntensity: 2.0,
  });

  const cobaltGlassSculptureMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#1d4ed8'),
    metalness: 0.78,
    roughness: 0.12,
    clearcoat: 1.0,
    iridescence: 0.92,
    envMapIntensity: 1.85,
  });

  const ribbonCurveRight = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.6, 0.35, -4.6),
    new THREE.Vector3(3.1, 1.35, -4.1),
    new THREE.Vector3(4.2, 2.35, -3.2),
    new THREE.Vector3(5.6, 1.85, -2.5),
  ]);
  const ribbonGeoRight = new THREE.TubeGeometry(ribbonCurveRight, 44, 0.075, 14, false);
  const ribbonRight = new THREE.Mesh(ribbonGeoRight, liquidChromeMat);
  group.add(ribbonRight);
  sculptures.push(ribbonRight);

  const ribbonCurveLeft = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-5.6, 0.85, -3.4),
    new THREE.Vector3(-4.5, 2.1, -4.3),
    new THREE.Vector3(-2.4, 3.1, -4.9),
    new THREE.Vector3(-0.2, 3.4, -5.2),
  ]);
  const ribbonGeoLeft = new THREE.TubeGeometry(ribbonCurveLeft, 40, 0.065, 12, false);
  const ribbonLeft = new THREE.Mesh(ribbonGeoLeft, cobaltGlassSculptureMat);
  group.add(ribbonLeft);
  sculptures.push(ribbonLeft);

  // Floating sculptural liquid-chrome torus knot accent on far right periphery
  const knotGeo = new THREE.TorusKnotGeometry(0.36, 0.085, 64, 12, 2, 3);
  const knotMesh = new THREE.Mesh(knotGeo, liquidChromeMat);
  knotMesh.position.set(4.8, 1.35, -3.8);
  group.add(knotMesh);
  sculptures.push(knotMesh);

  disposables.push(
    liquidChromeMat,
    cobaltGlassSculptureMat,
    ribbonGeoRight,
    ribbonGeoLeft,
    knotGeo,
  );

  return {
    group,
    archGlowMaterial,
    floorRingMaterial,
    sculptures,
    dispose: () => {
      for (const d of disposables) {
        d.dispose();
      }
    },
  };
}
