import * as THREE from 'three';

export interface SupercarMaterials {
  bodyPaint: THREE.MeshPhysicalMaterial;
  caliper: THREE.MeshStandardMaterial;
  glass: THREE.MeshPhysicalMaterial;
  carbon: THREE.MeshStandardMaterial;
  headlightGlow: THREE.MeshStandardMaterial;
  taillightGlow: THREE.MeshStandardMaterial;
}

export interface SupercarRig {
  group: THREE.Group;
  wheels: THREE.Group[];
  materials: SupercarMaterials;
  dispose: () => void;
}

function createMetallicFlakeNormalMap(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#8080ff';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 4200; i++) {
      const x = (i * 73) % size;
      const y = (i * 137 + Math.floor(i / 40) * 19) % size;
      const r = 123 + ((i * 29) % 10);
      const g = 123 + ((i * 47) % 10);
      ctx.fillStyle = `rgb(${r},${g},255)`;
      ctx.fillRect(x, y, 1.5, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  return tex;
}

function createCarbonWeaveTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#111318';
    ctx.fillRect(0, 0, size, size);
    const cell = 8;
    for (let y = 0; y < size; y += cell) {
      for (let x = 0; x < size; x += cell) {
        const alt = ((x / cell) + (y / cell)) % 2 === 0;
        ctx.fillStyle = alt ? '#20242d' : '#0c0e13';
        ctx.fillRect(x, y, cell, cell);
        ctx.fillStyle = alt ? '#2b313e' : '#14171f';
        ctx.fillRect(x + 1, y + 1, cell - 2, cell / 2 - 1);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(12, 12);
  return tex;
}

function createBrakeRotorTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const grad = ctx.createRadialGradient(cx, cy, 34, cx, cy, 122);
    grad.addColorStop(0, '#2d313b');
    grad.addColorStop(0.32, '#8b93a2');
    grad.addColorStop(0.75, '#b6becb');
    grad.addColorStop(1, '#4c525e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(20, 24, 32, 0.25)';
    ctx.lineWidth = 1;
    for (let r = 46; r < 118; r += 4) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = '#151820';
    for (let arm = 0; arm < 12; arm++) {
      const baseAngle = (arm / 12) * Math.PI * 2;
      for (let d = 0; d < 4; d++) {
        const radius = 58 + d * 14;
        const angle = baseAngle + d * 0.085;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface BodyStation {
  x: number;
  bottomY: number;
  sillW: number;
  beltY: number;
  beltW: number;
  deckY: number;
  deckW: number;
  crownY: number;
}

/**
 * Smooth multi-station automotive loft with recessed axle pockets so wheels & calipers sit 100% clear
 * of the body shell without clipping, while upper fenders flare aggressively over the tires.
 */
function buildLoftedBodyShell(): THREE.BufferGeometry {
  const stations: BodyStation[] = [
    // Rear transom
    { x: -2.26, bottomY: 0.34, sillW: 0.72, beltY: 0.75, beltW: 0.88, deckY: 0.84, deckW: 0.74, crownY: 0.86 },
    { x: -2.02, bottomY: 0.28, sillW: 0.80, beltY: 0.80, beltW: 0.94, deckY: 0.92, deckW: 0.82, crownY: 0.95 },
    // Rear wheel arch bay (sill tucked cleanly inward to 0.70 so tire at z=0.98 never clips!)
    { x: -1.66, bottomY: 0.34, sillW: 0.70, beltY: 0.86, beltW: 0.95, deckY: 0.97, deckW: 0.84, crownY: 1.01 },
    { x: -1.36, bottomY: 0.42, sillW: 0.68, beltY: 0.88, beltW: 0.98, deckY: 0.99, deckW: 0.82, crownY: 1.03 },
    { x: -1.04, bottomY: 0.32, sillW: 0.72, beltY: 0.85, beltW: 0.96, deckY: 0.96, deckW: 0.78, crownY: 1.00 },
    // Mid-body sculpted waist
    { x: -0.68, bottomY: 0.21, sillW: 0.88, beltY: 0.80, beltW: 0.92, deckY: 0.91, deckW: 0.74, crownY: 0.94 },
    { x: -0.10, bottomY: 0.20, sillW: 0.89, beltY: 0.78, beltW: 0.92, deckY: 0.88, deckW: 0.75, crownY: 0.91 },
    { x: 0.56, bottomY: 0.21, sillW: 0.88, beltY: 0.77, beltW: 0.93, deckY: 0.85, deckW: 0.77, crownY: 0.87 },
    // Front wheel arch bay (sill tucked cleanly inward to 0.68 so front wheel at z=0.96 never clips!)
    { x: 1.06, bottomY: 0.32, sillW: 0.70, beltY: 0.77, beltW: 0.94, deckY: 0.83, deckW: 0.78, crownY: 0.83 },
    { x: 1.42, bottomY: 0.41, sillW: 0.66, beltY: 0.75, beltW: 0.95, deckY: 0.79, deckW: 0.76, crownY: 0.77 },
    { x: 1.76, bottomY: 0.29, sillW: 0.72, beltY: 0.67, beltW: 0.90, deckY: 0.71, deckW: 0.72, crownY: 0.69 },
    // Tapered low aerodynamic supercar nose
    { x: 2.08, bottomY: 0.22, sillW: 0.80, beltY: 0.54, beltW: 0.84, deckY: 0.57, deckW: 0.64, crownY: 0.55 },
    { x: 2.32, bottomY: 0.21, sillW: 0.66, beltY: 0.40, beltW: 0.68, deckY: 0.43, deckW: 0.50, crownY: 0.42 },
    { x: 2.45, bottomY: 0.23, sillW: 0.44, beltY: 0.31, beltW: 0.46, deckY: 0.33, deckW: 0.34, crownY: 0.33 },
  ];

  const rings: THREE.Vector3[][] = [];
  const ringCount = 24;

  for (const s of stations) {
    const rightPts: [number, number][] = [
      [0, s.bottomY],
      [s.sillW * 0.68, s.bottomY],
      [s.sillW, s.bottomY + 0.04],
      [s.beltW * 0.97, (s.bottomY + s.beltY) * 0.55],
      [s.beltW, s.beltY],
      [(s.beltW + s.deckW) * 0.52, (s.beltY + s.deckY) * 0.54],
      [s.deckW, s.deckY],
      [s.deckW * 0.52, (s.deckY + s.crownY) * 0.5 + 0.015],
      [0, s.crownY],
    ];

    const fullLoop: [number, number][] = [...rightPts];
    for (let i = rightPts.length - 2; i >= 1; i--) {
      fullLoop.push([-rightPts[i][0], rightPts[i][1]]);
    }

    const curve = new THREE.CatmullRomCurve3(
      fullLoop.map(([z, y]) => new THREE.Vector3(s.x, y, z)),
      true,
      'centripetal',
      0.4,
    );
    rings.push(curve.getPoints(ringCount));
  }

  const numLengthSamples = 40;
  const smoothRings: THREE.Vector3[][] = [];
  for (let r = 0; r <= ringCount; r++) {
    const railPts = rings.map((ring) => ring[r]);
    const railCurve = new THREE.CatmullRomCurve3(railPts, false, 'centripetal', 0.42);
    const sampled = railCurve.getPoints(numLengthSamples);
    for (let i = 0; i <= numLengthSamples; i++) {
      if (!smoothRings[i]) smoothRings[i] = [];
      smoothRings[i][r] = sampled[i];
    }
  }

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const stride = ringCount + 1;

  for (let i = 0; i <= numLengthSamples; i++) {
    for (let r = 0; r <= ringCount; r++) {
      const p = smoothRings[i][r];
      positions.push(p.x, p.y, p.z);
      uvs.push(i / numLengthSamples, r / ringCount);
    }
  }

  for (let i = 0; i < numLengthSamples; i++) {
    for (let r = 0; r < ringCount; r++) {
      const a = i * stride + r;
      const b = (i + 1) * stride + r;
      const c = (i + 1) * stride + (r + 1);
      const d = i * stride + (r + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const rearCenterIdx = positions.length / 3;
  const rearSt = stations[0];
  positions.push(rearSt.x - 0.03, (rearSt.bottomY + rearSt.crownY) * 0.5, 0);
  uvs.push(0, 0.5);
  for (let r = 0; r < ringCount; r++) {
    indices.push(rearCenterIdx, r, r + 1);
  }

  const frontCenterIdx = positions.length / 3;
  const frontSt = stations[stations.length - 1];
  positions.push(frontSt.x + 0.04, (frontSt.bottomY + frontSt.crownY) * 0.5, 0);
  uvs.push(1, 0.5);
  const lastRow = numLengthSamples * stride;
  for (let r = 0; r < ringCount; r++) {
    indices.push(frontCenterIdx, lastRow + r, lastRow + r + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildCabinCanopyGeometry(): THREE.BufferGeometry {
  const stations = [
    { x: -1.68, baseY: 0.94, baseW: 0.58, topY: 0.98, topW: 0.42 },
    { x: -1.26, baseY: 0.97, baseW: 0.67, topY: 1.14, topW: 0.50 },
    { x: -0.78, baseY: 0.92, baseW: 0.72, topY: 1.24, topW: 0.54 },
    { x: -0.22, baseY: 0.89, baseW: 0.73, topY: 1.26, topW: 0.55 },
    { x: 0.28, baseY: 0.87, baseW: 0.72, topY: 1.21, topW: 0.54 },
    { x: 0.70, baseY: 0.83, baseW: 0.70, topY: 1.05, topW: 0.52 },
    { x: 1.06, baseY: 0.79, baseW: 0.66, topY: 0.85, topW: 0.48 },
  ];

  const ringCount = 20;
  const rings: THREE.Vector3[][] = [];

  for (const s of stations) {
    const rightPts: [number, number][] = [
      [0, s.baseY - 0.04],
      [s.baseW * 0.92, s.baseY - 0.02],
      [s.baseW, s.baseY + 0.02],
      [(s.baseW + s.topW) * 0.52, (s.baseY + s.topY) * 0.54],
      [s.topW, s.topY - 0.015],
      [s.topW * 0.52, s.topY + 0.015],
      [0, s.topY + 0.024],
    ];
    const loop: [number, number][] = [...rightPts];
    for (let i = rightPts.length - 2; i >= 1; i--) {
      loop.push([-rightPts[i][0], rightPts[i][1]]);
    }
    const curve = new THREE.CatmullRomCurve3(
      loop.map(([z, y]) => new THREE.Vector3(s.x, y, z)),
      true,
      'centripetal',
      0.4,
    );
    rings.push(curve.getPoints(ringCount));
  }

  const numLength = 24;
  const smoothRings: THREE.Vector3[][] = [];
  for (let r = 0; r <= ringCount; r++) {
    const rail = new THREE.CatmullRomCurve3(rings.map((ring) => ring[r]), false, 'centripetal', 0.4);
    const pts = rail.getPoints(numLength);
    for (let i = 0; i <= numLength; i++) {
      if (!smoothRings[i]) smoothRings[i] = [];
      smoothRings[i][r] = pts[i];
    }
  }

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const stride = ringCount + 1;

  for (let i = 0; i <= numLength; i++) {
    for (let r = 0; r <= ringCount; r++) {
      const p = smoothRings[i][r];
      positions.push(p.x, p.y, p.z);
      uvs.push(i / numLength, r / ringCount);
    }
  }

  for (let i = 0; i < numLength; i++) {
    for (let r = 0; r < ringCount; r++) {
      const a = i * stride + r;
      const b = (i + 1) * stride + r;
      const c = (i + 1) * stride + (r + 1);
      const d = i * stride + (r + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Curved seamless painted roof arch that hugs the glass greenhouse contour.
 */
function buildCurvedRoofShell(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-1.12, 1.15);
  shape.quadraticCurveTo(-0.35, 1.30, 0.36, 1.18);
  shape.lineTo(0.32, 1.15);
  shape.quadraticCurveTo(-0.35, 1.26, -1.08, 1.12);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.96,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  geo.translate(0, 0, -0.48);
  return geo;
}

function createWheelAssembly(
  side: 1 | -1,
  isFront: boolean,
  rubberMat: THREE.MeshStandardMaterial,
  rimMat: THREE.MeshStandardMaterial,
  rotorMat: THREE.MeshStandardMaterial,
  caliperMat: THREE.MeshStandardMaterial,
  chromeMat: THREE.MeshStandardMaterial,
): THREE.Group {
  const wheelRoot = new THREE.Group();
  const radius = isFront ? 0.368 : 0.386;
  const width = isFront ? 0.28 : 0.32;

  const halfW = width * 0.5;
  const rimR = radius * 0.73;
  const tireProfile: THREE.Vector2[] = [
    new THREE.Vector2(rimR, -halfW * 0.88),
    new THREE.Vector2(radius * 0.93, -halfW),
    new THREE.Vector2(radius, -halfW * 0.78),
    new THREE.Vector2(radius + 0.008, 0),
    new THREE.Vector2(radius, halfW * 0.78),
    new THREE.Vector2(radius * 0.93, halfW),
    new THREE.Vector2(rimR, halfW * 0.88),
    new THREE.Vector2(rimR - 0.02, halfW * 0.76),
    new THREE.Vector2(rimR - 0.02, -halfW * 0.76),
    new THREE.Vector2(rimR, -halfW * 0.88),
  ];
  const tireGeo = new THREE.LatheGeometry(tireProfile, 36);
  tireGeo.rotateX(Math.PI / 2);
  const tireMesh = new THREE.Mesh(tireGeo, rubberMat);
  tireMesh.castShadow = true;
  tireMesh.receiveShadow = true;
  wheelRoot.add(tireMesh);

  // Outer forged alloy rim lip ring
  const lipGeo = new THREE.TorusGeometry(rimR, 0.016, 12, 36);
  const lipMesh = new THREE.Mesh(lipGeo, rimMat);
  lipMesh.position.z = side * (halfW * 0.8);
  wheelRoot.add(lipMesh);

  // Inner metallic barrel
  const barrelGeo = new THREE.CylinderGeometry(rimR - 0.012, rimR - 0.012, width * 0.78, 30, 1, true);
  barrelGeo.rotateX(Math.PI / 2);
  const barrelMesh = new THREE.Mesh(barrelGeo, rimMat);
  wheelRoot.add(barrelMesh);

  // 10 Y-pair forged concave spokes
  const spokeGroup = new THREE.Group();
  const spokeGeo = new THREE.BoxGeometry(0.02, rimR * 0.93, 0.022);
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2;
    const pairOffset = i % 2 === 0 ? 0.085 : -0.085;
    const spoke = new THREE.Mesh(spokeGeo, rimMat);
    const midR = rimR * 0.48;
    spoke.position.set(
      Math.cos(angle + pairOffset) * midR,
      Math.sin(angle + pairOffset) * midR,
      side * (halfW * 0.62),
    );
    spoke.rotation.z = angle + pairOffset * 1.65 - Math.PI / 2;
    spoke.rotation.y = side * -0.16;
    spoke.castShadow = true;
    spokeGroup.add(spoke);
  }
  wheelRoot.add(spokeGroup);

  // Center-lock anodized hub nut
  const hubGeo = new THREE.CylinderGeometry(0.062, 0.072, 0.055, 16);
  hubGeo.rotateX(Math.PI / 2);
  const hubMesh = new THREE.Mesh(hubGeo, chromeMat);
  hubMesh.position.z = side * (halfW * 0.66);
  wheelRoot.add(hubMesh);

  // Cross-drilled brake rotor clearly visible behind spokes
  const rotorGeo = new THREE.CylinderGeometry(rimR * 0.82, rimR * 0.82, 0.024, 32);
  rotorGeo.rotateX(Math.PI / 2);
  const rotorMesh = new THREE.Mesh(rotorGeo, rotorMat);
  rotorMesh.position.z = side * (halfW * 0.25);
  wheelRoot.add(rotorMesh);

  // Sculpted 6-piston painted brake caliper
  const caliperGeo = new THREE.BoxGeometry(0.105, 0.21, 0.085);
  const caliperMesh = new THREE.Mesh(caliperGeo, caliperMat);
  caliperMesh.position.set(isFront ? -rimR * 0.56 : rimR * 0.56, 0.04, side * (halfW * 0.28));
  caliperMesh.rotation.z = isFront ? 0.26 : -0.26;
  wheelRoot.add(caliperMesh);

  return wheelRoot;
}

export function createSupercarModel(isSoftwareGl: boolean, maxAnisotropy: number): SupercarRig {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];

  const flakeNormalMap = createMetallicFlakeNormalMap();
  flakeNormalMap.anisotropy = maxAnisotropy;
  const carbonMap = createCarbonWeaveTexture();
  carbonMap.anisotropy = maxAnisotropy;
  const rotorMap = createBrakeRotorTexture();
  rotorMap.anisotropy = maxAnisotropy;
  disposables.push(flakeNormalMap, carbonMap, rotorMap);

  const bodyPaint = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#B8041A'),
    metalness: 0.72,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    iridescence: 0.06,
    iridescenceIOR: 1.35,
    normalMap: isSoftwareGl ? null : flakeNormalMap,
    normalScale: new THREE.Vector2(0.06, 0.06),
    envMapIntensity: 1.45,
  });

  const carbon = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ffffff'),
    map: carbonMap,
    metalness: 0.35,
    roughness: 0.34,
    envMapIntensity: 1.05,
  });

  const glossBlackTrim = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#0a0c11'),
    metalness: 0.32,
    roughness: 0.16,
    clearcoat: 0.9,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.25,
  });

  const glass = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#060911'),
    metalness: 0.18,
    roughness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    transparent: true,
    opacity: isSoftwareGl ? 0.78 : 0.82,
    envMapIntensity: 2.0,
    depthWrite: false,
  });

  const rubberMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#13151b'),
    metalness: 0.04,
    roughness: 0.84,
  });

  const rimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#171a21'),
    metalness: 0.88,
    roughness: 0.22,
    envMapIntensity: 1.45,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#dce3ee'),
    metalness: 0.96,
    roughness: 0.12,
    envMapIntensity: 1.75,
  });

  const rotorMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ffffff'),
    map: rotorMap,
    metalness: 0.88,
    roughness: 0.3,
  });

  const caliper = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#FACC15'),
    metalness: 0.3,
    roughness: 0.24,
    envMapIntensity: 1.15,
  });

  const headlightGlow = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#e0f2fe'),
    emissive: new THREE.Color('#bae6fd'),
    emissiveIntensity: 2.4,
    roughness: 0.08,
    toneMapped: false,
  });

  const taillightGlow = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ff1e38'),
    emissive: new THREE.Color('#E11D2B'),
    emissiveIntensity: 2.2,
    roughness: 0.1,
    toneMapped: false,
  });

  const interiorMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#0c0e13'),
    metalness: 0.08,
    roughness: 0.82,
  });

  disposables.push(
    bodyPaint,
    carbon,
    glossBlackTrim,
    glass,
    rubberMat,
    rimMat,
    chromeMat,
    rotorMat,
    caliper,
    headlightGlow,
    taillightGlow,
    interiorMat,
  );

  // 1. Primary Sculpted Lofted Body Shell (recessed at wheel arches)
  const bodyGeo = buildLoftedBodyShell();
  disposables.push(bodyGeo);
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyPaint);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  group.add(bodyMesh);

  // 2. Sculpted Fastback Glass Canopy + Flush Curved Roof Arch
  const canopyGeo = buildCabinCanopyGeometry();
  const roofGeo = buildCurvedRoofShell();
  disposables.push(canopyGeo, roofGeo);

  const canopyMesh = new THREE.Mesh(canopyGeo, glass);
  canopyMesh.renderOrder = 3;
  group.add(canopyMesh);

  const roofMesh = new THREE.Mesh(roofGeo, bodyPaint);
  roofMesh.castShadow = true;
  group.add(roofMesh);

  // Interior dark cockpit tub + racing seats + steering wheel
  const interiorTubGeo = new THREE.BoxGeometry(1.42, 0.34, 1.12);
  const seatGeo = new THREE.BoxGeometry(0.34, 0.42, 0.32);
  const wheelRingGeo = new THREE.TorusGeometry(0.11, 0.017, 8, 20);
  disposables.push(interiorTubGeo, seatGeo, wheelRingGeo);

  const interiorTub = new THREE.Mesh(interiorTubGeo, interiorMat);
  interiorTub.position.set(-0.22, 0.74, 0);
  group.add(interiorTub);

  [-0.28, 0.28].forEach((zPos) => {
    const seat = new THREE.Mesh(seatGeo, interiorMat);
    seat.position.set(-0.42, 0.90, zPos);
    seat.rotation.z = 0.28;
    group.add(seat);
  });

  const steeringWheel = new THREE.Mesh(wheelRingGeo, glossBlackTrim);
  steeringWheel.position.set(0.32, 0.92, 0.28);
  steeringWheel.rotation.y = Math.PI / 2;
  steeringWheel.rotation.x = 0.35;
  group.add(steeringWheel);

  // 3. Carbon Underbody Floor & Contoured Front Aero Splitter
  const underPanGeo = new THREE.BoxGeometry(4.2, 0.05, 1.48);
  disposables.push(underPanGeo);
  const underPan = new THREE.Mesh(underPanGeo, carbon);
  underPan.position.set(0.0, 0.19, 0);
  underPan.castShadow = true;
  group.add(underPan);

  const splitterShape = new THREE.Shape();
  splitterShape.moveTo(1.88, -0.88);
  splitterShape.quadraticCurveTo(2.44, -0.80, 2.52, -0.40);
  splitterShape.quadraticCurveTo(2.58, 0, 2.52, 0.40);
  splitterShape.quadraticCurveTo(2.44, 0.80, 1.88, 0.88);
  splitterShape.closePath();

  const splitterGeo = new THREE.ExtrudeGeometry(splitterShape, {
    depth: 0.032,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  splitterGeo.rotateX(Math.PI / 2);
  disposables.push(splitterGeo);
  const splitterMesh = new THREE.Mesh(splitterGeo, carbon);
  splitterMesh.position.set(0, 0.20, 0);
  splitterMesh.castShadow = true;
  group.add(splitterMesh);

  // Recessed contoured front lower intake mouth (follows nose curvature cleanly)
  const frontDamGeo = new THREE.CylinderGeometry(0.12, 0.14, 1.02, 16);
  frontDamGeo.rotateX(Math.PI / 2);
  frontDamGeo.scale(1.2, 0.82, 1.0);
  disposables.push(frontDamGeo);
  const frontDam = new THREE.Mesh(frontDamGeo, glossBlackTrim);
  frontDam.position.set(2.32, 0.28, 0);
  group.add(frontDam);

  // Side Skirts, Aerodynamic Teardrop Mirrors, Widebody Wheel Arch Flares & Deep Wheel Wells
  const skirtGeo = new THREE.BoxGeometry(1.92, 0.075, 0.12);
  const mirrorCapGeo = new THREE.SphereGeometry(0.085, 16, 12);
  mirrorCapGeo.scale(1.35, 0.62, 1.15);
  disposables.push(skirtGeo, mirrorCapGeo);

  ([-1, 1] as const).forEach((side) => {
    const skirt = new THREE.Mesh(skirtGeo, carbon);
    skirt.position.set(0.02, 0.20, side * 0.91);
    skirt.castShadow = true;
    group.add(skirt);

    // Sculpted side-intake aero blade behind door
    const scoopBlade = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.06), glossBlackTrim);
    scoopBlade.position.set(-0.74, 0.56, side * 0.91);
    scoopBlade.rotation.y = side * -0.14;
    group.add(scoopBlade);

    // Sleek teardrop aero mirrors
    const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.024, 0.15), carbon);
    stalk.position.set(0.56, 0.85, side * 0.84);
    group.add(stalk);

    const mirrorCap = new THREE.Mesh(mirrorCapGeo, bodyPaint);
    mirrorCap.position.set(0.52, 0.88, side * 0.96);
    mirrorCap.rotation.y = side * -0.22;
    group.add(mirrorCap);

    // Widebody painted fender arch lips framing the wheels cleanly
    const frontArch = new THREE.Mesh(
      new THREE.TorusGeometry(0.415, 0.052, 12, 28, Math.PI * 1.08),
      bodyPaint,
    );
    frontArch.position.set(1.42, 0.375, side * 0.99);
    frontArch.rotation.z = -0.04;
    group.add(frontArch);

    const rearArch = new THREE.Mesh(
      new THREE.TorusGeometry(0.438, 0.058, 12, 28, Math.PI * 1.08),
      bodyPaint,
    );
    rearArch.position.set(-1.36, 0.39, side * 1.01);
    rearArch.rotation.z = -0.04;
    group.add(rearArch);

    // Deep recessed dark inner wheel wells behind the tires (at z = ±0.72 so zero spoke overlap!)
    const wellGeo = new THREE.CylinderGeometry(0.41, 0.41, 0.22, 24);
    wellGeo.rotateX(Math.PI / 2);
    const fWell = new THREE.Mesh(wellGeo, interiorMat);
    fWell.position.set(1.42, 0.375, side * 0.72);
    group.add(fWell);

    const rWell = new THREE.Mesh(wellGeo, interiorMat);
    rWell.position.set(-1.36, 0.39, side * 0.74);
    group.add(rWell);
  });

  // 4. Recessed Quad-LED Projector Headlights & Ice-Blue DRL Blades
  const hlPodGeo = new THREE.SphereGeometry(0.15, 20, 14);
  hlPodGeo.scale(1.55, 0.45, 0.85);
  const hlRingGeo = new THREE.TorusGeometry(0.052, 0.012, 8, 24);
  const drlBladeGeo = new THREE.BoxGeometry(0.05, 0.02, 0.26);
  disposables.push(hlPodGeo, hlRingGeo, drlBladeGeo);

  ([-1, 1] as const).forEach((side) => {
    const pod = new THREE.Mesh(hlPodGeo, glossBlackTrim);
    pod.position.set(1.94, 0.615, side * 0.65);
    pod.rotation.y = side * -0.22;
    pod.rotation.z = -0.32;
    group.add(pod);

    const halo = new THREE.Mesh(hlRingGeo, headlightGlow);
    halo.position.set(2.03, 0.635, side * 0.67);
    halo.rotation.y = Math.PI / 2 + side * -0.25;
    halo.rotation.x = -0.22;
    group.add(halo);

    // 4-point signature LED matrix dots
    for (let dot = 0; dot < 4; dot++) {
      const a = (dot / 4) * Math.PI * 2 + Math.PI / 4;
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), headlightGlow);
      led.position.set(
        2.06,
        0.635 + Math.sin(a) * 0.044,
        side * (0.67 + Math.cos(a) * 0.044),
      );
      group.add(led);
    }

    // Crisp lower LED bumper blade
    const drl = new THREE.Mesh(drlBladeGeo, headlightGlow);
    drl.position.set(2.30, 0.38, side * 0.54);
    drl.rotation.y = side * -0.32;
    group.add(drl);
  });

  // 5. Rear Transom, Recessed Vent Fascia, Full-Width Crimson LED Lightbar, Diffuser & Dual Titanium Exhausts
  const rearTransomGeo = new THREE.BoxGeometry(0.24, 0.56, 1.54);
  const rearFasciaGeo = new THREE.BoxGeometry(0.14, 0.28, 1.44);
  const lightBarGeo = new THREE.BoxGeometry(0.06, 0.044, 1.48);
  const diffuserFinGeo = new THREE.BoxGeometry(0.28, 0.14, 0.022);
  const exhaustGeo = new THREE.CylinderGeometry(0.046, 0.05, 0.22, 20);
  exhaustGeo.rotateZ(Math.PI / 2);
  disposables.push(rearTransomGeo, rearFasciaGeo, lightBarGeo, diffuserFinGeo, exhaustGeo);

  const rearTransom = new THREE.Mesh(rearTransomGeo, bodyPaint);
  rearTransom.position.set(-2.11, 0.62, 0);
  rearTransom.castShadow = true;
  group.add(rearTransom);

  const rearFascia = new THREE.Mesh(rearFasciaGeo, glossBlackTrim);
  rearFascia.position.set(-2.20, 0.49, 0);
  group.add(rearFascia);

  const tailBar = new THREE.Mesh(lightBarGeo, taillightGlow);
  tailBar.position.set(-2.26, 0.74, 0);
  group.add(tailBar);

  [-0.52, -0.28, 0.28, 0.52].forEach((zOff) => {
    const fin = new THREE.Mesh(diffuserFinGeo, carbon);
    fin.position.set(-2.12, 0.28, zOff);
    group.add(fin);
  });

  [-0.12, 0.12].forEach((zOff) => {
    const pipe = new THREE.Mesh(exhaustGeo, chromeMat);
    pipe.position.set(-2.22, 0.29, zOff);
    group.add(pipe);
  });

  // 6. Swan-Neck Carbon GT Rear Wing
  const wingBladeShape = new THREE.Shape();
  wingBladeShape.moveTo(-0.20, 0.0);
  wingBladeShape.quadraticCurveTo(0.0, 0.04, 0.20, -0.01);
  wingBladeShape.quadraticCurveTo(0.0, -0.015, -0.20, 0.0);
  const wingBladeGeo = new THREE.ExtrudeGeometry(wingBladeShape, {
    depth: 1.66,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  wingBladeGeo.translate(0, 0, -0.83);
  disposables.push(wingBladeGeo);

  const wingBlade = new THREE.Mesh(wingBladeGeo, carbon);
  wingBlade.position.set(-2.08, 1.18, 0);
  wingBlade.rotation.z = 0.08;
  wingBlade.castShadow = true;
  group.add(wingBlade);

  const strutGeo = new THREE.BoxGeometry(0.09, 0.30, 0.024);
  const endplateGeo = new THREE.BoxGeometry(0.40, 0.13, 0.02);
  disposables.push(strutGeo, endplateGeo);

  ([-1, 1] as const).forEach((side) => {
    const strut = new THREE.Mesh(strutGeo, glossBlackTrim);
    strut.position.set(-1.98, 1.04, side * 0.42);
    strut.rotation.z = -0.24;
    strut.castShadow = true;
    group.add(strut);

    const endplate = new THREE.Mesh(endplateGeo, carbon);
    endplate.position.set(-2.08, 1.16, side * 0.84);
    endplate.rotation.z = 0.07;
    endplate.castShadow = true;
    group.add(endplate);
  });

  // 7. Four Forged Wheels seated cleanly flush inside widebody arches (ZERO body clipping!)
  const wheels: THREE.Group[] = [];
  const wheelPlacements: Array<{ x: number; y: number; z: number; side: 1 | -1; isFront: boolean }> = [
    { x: 1.42, y: 0.372, z: 0.96, side: 1, isFront: true },
    { x: 1.42, y: 0.372, z: -0.96, side: -1, isFront: true },
    { x: -1.36, y: 0.39, z: 0.98, side: 1, isFront: false },
    { x: -1.36, y: 0.39, z: -0.98, side: -1, isFront: false },
  ];

  for (const wp of wheelPlacements) {
    const wheel = createWheelAssembly(
      wp.side,
      wp.isFront,
      rubberMat,
      rimMat,
      rotorMat,
      caliper,
      chromeMat,
    );
    wheel.position.set(wp.x, wp.y, wp.z);
    group.add(wheel);
    wheels.push(wheel);
  }

  return {
    group,
    wheels,
    materials: {
      bodyPaint,
      caliper,
      glass,
      carbon,
      headlightGlow,
      taillightGlow,
    },
    dispose: () => {
      for (const item of disposables) {
        item.dispose();
      }
      group.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
        }
      });
    },
  };
}
