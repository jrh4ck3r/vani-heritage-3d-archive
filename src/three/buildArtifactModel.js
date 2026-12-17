import * as THREE from 'three';

function loadTexture(loader, url, renderer) {
  return new Promise((resolve) => {
    loader.load(
      encodeURI(url),
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        if (renderer) {
          tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        }
        resolve(tex);
      },
      undefined,
      () => resolve(null)
    );
  });
}

function createBrassMaterial(roughness = 0.3, metalness = 0.88) {
  return new THREE.MeshPhysicalMaterial({
    color: 0xd4a853,
    roughness,
    metalness,
    clearcoat: 0.15,
    reflectivity: 0.9
  });
}

function createWoodMaterial() {
  return new THREE.MeshStandardMaterial({
    color: 0x2b1b12,
    roughness: 0.52,
    metalness: 0.12
  });
}

/**
 * Museum dark matte slate circular display pedestal with brass inlay ring (top at y = 0)
 */
export function createMuseumPedestal(radius = 2.35) {
  const pedestalGroup = new THREE.Group();

  const discGeo = new THREE.CylinderGeometry(radius, radius + 0.1, 0.14, 96);
  const discMat = new THREE.MeshStandardMaterial({
    color: 0x1b1917,
    roughness: 0.72,
    metalness: 0.15
  });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.position.y = -0.072;
  disc.receiveShadow = true;
  pedestalGroup.add(disc);

  const ringGeo = new THREE.RingGeometry(radius - 0.09, radius - 0.06, 96);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xc9963b,
    metalness: 0.85,
    roughness: 0.3
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.y = 0.001;
  pedestalGroup.add(ring);

  return pedestalGroup;
}

/**
 * Procedural Texture Generator for Authentic Aged Indian Brass (Loyang)
 */
function generateBrassTextures(renderer) {
  const size = 1024;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const cx = size / 2;
  const cy = size / 2;

  const baseGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, size * 0.5);
  baseGrad.addColorStop(0.0, '#d8b66c');
  baseGrad.addColorStop(0.48, '#caa04d');
  baseGrad.addColorStop(0.56, '#9c732c');
  baseGrad.addColorStop(0.75, '#d5ab54');
  baseGrad.addColorStop(0.9, '#b58735');
  baseGrad.addColorStop(1.0, '#78551d');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  rCtx.fillStyle = 'rgb(78, 78, 78)';
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = 'rgb(128, 128, 128)';
  bCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 420; i++) {
    const radius = (i / 420) * (size * 0.5);
    const alpha = 0.025 + Math.random() * 0.045;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = i % 2 === 0 ? `rgba(255, 234, 175, ${alpha})` : `rgba(110, 76, 22, ${alpha})`;
    ctx.lineWidth = 1 + Math.random() * 1.5;
    ctx.stroke();

    bCtx.beginPath();
    bCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    bCtx.strokeStyle = i % 2 === 0 ? 'rgba(136,136,136,0.18)' : 'rgba(120,120,120,0.18)';
    bCtx.lineWidth = 1;
    bCtx.stroke();
  }

  let seed = 4219;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  for (let i = 0; i < 260; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.pow(rand(), 0.72) * (size * 0.48);
    const x = cx + Math.cos(angle) * dist;
    const y = cy + Math.sin(angle) * dist;
    const r = 6 + rand() * 36;

    const patchGrad = ctx.createRadialGradient(x, y, 1, x, y, r);
    const isDarkTarnish = rand() > 0.35;
    if (isDarkTarnish) {
      patchGrad.addColorStop(0, `rgba(92, 66, 28, ${0.14 + rand() * 0.16})`);
      patchGrad.addColorStop(1, 'rgba(92, 66, 28, 0)');
    } else {
      patchGrad.addColorStop(0, `rgba(244, 217, 152, ${0.16 + rand() * 0.18})`);
      patchGrad.addColorStop(1, 'rgba(244, 217, 152, 0)');
    }
    ctx.fillStyle = patchGrad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    if (isDarkTarnish) {
      const rGrad = rCtx.createRadialGradient(x, y, 1, x, y, r);
      rGrad.addColorStop(0, 'rgba(155, 155, 155, 0.35)');
      rGrad.addColorStop(1, 'rgba(155, 155, 155, 0)');
      rCtx.fillStyle = rGrad;
      rCtx.beginPath();
      rCtx.arc(x, y, r, 0, Math.PI * 2);
      rCtx.fill();
    }
  }

  for (let i = 0; i < 550; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = rand() * (size * 0.49);
    const x = cx + Math.cos(angle) * dist;
    const y = cy + Math.sin(angle) * dist;
    const rad = 0.8 + rand() * 2.6;

    ctx.fillStyle = `rgba(68, 47, 18, ${0.22 + rand() * 0.35})`;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();

    bCtx.fillStyle = 'rgba(95, 95, 95, 0.35)';
    bCtx.beginPath();
    bCtx.arc(x, y, rad, 0, Math.PI * 2);
    bCtx.fill();
  }

  for (let i = 0; i < 480; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = rand() * (size * 0.47);
    const x1 = cx + Math.cos(angle) * dist;
    const y1 = cy + Math.sin(angle) * dist;
    const len = 8 + rand() * 42;
    const sAngle = rand() * Math.PI * 2;
    const x2 = x1 + Math.cos(sAngle) * len;
    const y2 = y1 + Math.sin(sAngle) * len;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle =
      rand() > 0.45
        ? `rgba(255, 238, 190, ${0.12 + rand() * 0.16})`
        : `rgba(85, 60, 22, ${0.12 + rand() * 0.16})`;
    ctx.lineWidth = 0.6 + rand() * 0.9;
    ctx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(x1, y1);
    bCtx.lineTo(x2, y2);
    bCtx.strokeStyle = 'rgba(92, 92, 92, 0.45)';
    bCtx.lineWidth = 0.8 + rand() * 0.8;
    bCtx.stroke();
  }

  for (let i = 0; i < 65; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = (0.15 + rand() * 0.8) * (size * 0.46);
    const x = cx + Math.cos(angle) * dist;
    const y = cy + Math.sin(angle) * dist;
    const r = 8 + rand() * 20;

    const dGrad = bCtx.createRadialGradient(x, y, 1, x, y, r);
    dGrad.addColorStop(0, 'rgba(96, 96, 96, 0.42)');
    dGrad.addColorStop(1, 'rgba(128, 128, 128, 0)');
    bCtx.fillStyle = dGrad;
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();
  }

  const maxAniso = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;
  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = maxAniso;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = maxAniso;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = maxAniso;

  return { colorMap, roughnessMap, bumpMap };
}

function buildAarthiPlateModel(renderer) {
  const group = new THREE.Group();
  const textures = generateBrassTextures(renderer);

  const profile = [
    new THREE.Vector2(0.0, 0.04),
    new THREE.Vector2(0.35, 0.038),
    new THREE.Vector2(0.75, 0.042),
    new THREE.Vector2(1.02, 0.048),
    new THREE.Vector2(1.1, 0.075),
    new THREE.Vector2(1.26, 0.195),
    new THREE.Vector2(1.44, 0.315),
    new THREE.Vector2(1.56, 0.355),
    new THREE.Vector2(1.74, 0.375),
    new THREE.Vector2(1.81, 0.362),
    new THREE.Vector2(1.79, 0.328),
    new THREE.Vector2(1.56, 0.312),
    new THREE.Vector2(1.4, 0.272),
    new THREE.Vector2(1.21, 0.15),
    new THREE.Vector2(1.03, 0.015),
    new THREE.Vector2(0.95, 0.0),
    new THREE.Vector2(0.86, 0.012),
    new THREE.Vector2(0.45, 0.014),
    new THREE.Vector2(0.0, 0.015)
  ];

  const geometry = new THREE.LatheGeometry(profile, 160);
  const posAttr = geometry.attributes.position;
  const uvAttr = geometry.attributes.uv;
  const maxRadius = 1.82;

  const dents = [
    { angle: 0.35, radius: 1.72, spread: 0.24, depthY: -0.028, radialWarp: -0.035 },
    { angle: 1.52, radius: 1.75, spread: 0.28, depthY: 0.022, radialWarp: 0.03 },
    { angle: 2.65, radius: 1.7, spread: 0.22, depthY: -0.032, radialWarp: -0.028 },
    { angle: 3.45, radius: 1.74, spread: 0.25, depthY: -0.025, radialWarp: -0.032 },
    { angle: 4.55, radius: 1.73, spread: 0.3, depthY: 0.024, radialWarp: 0.026 },
    { angle: 5.5, radius: 1.71, spread: 0.21, depthY: -0.026, radialWarp: -0.025 },
    { angle: 1.1, radius: 0.65, spread: 0.32, depthY: -0.011, radialWarp: 0.0 },
    { angle: 3.95, radius: 1.25, spread: 0.26, depthY: -0.014, radialWarp: -0.012 },
    { angle: 5.1, radius: 0.52, spread: 0.28, depthY: -0.009, radialWarp: 0.0 }
  ];

  for (let i = 0; i < posAttr.count; i++) {
    let x = posAttr.getX(i);
    let y = posAttr.getY(i);
    let z = posAttr.getZ(i);

    const r = Math.sqrt(x * x + z * z);
    const theta = Math.atan2(z, x);
    const normTheta = theta < 0 ? theta + Math.PI * 2 : theta;

    const rimFactor = Math.max(0, (r - 1.15) / (maxRadius - 1.15));
    const waveRadial =
      Math.sin(normTheta * 5.0 + 0.4) * 0.016 +
      Math.cos(normTheta * 8.0 - 0.7) * 0.011 +
      Math.sin(normTheta * 11.0 + 1.2) * 0.007;

    const waveVertical =
      Math.sin(normTheta * 3.0 + 0.8) * 0.018 +
      Math.cos(normTheta * 6.0 - 0.3) * 0.01;

    let newR = r + waveRadial * Math.pow(rimFactor, 1.3);
    y += waveVertical * Math.pow(rimFactor, 1.4);

    for (let d = 0; d < dents.length; d++) {
      const dent = dents[d];
      let dAngle = Math.abs(normTheta - dent.angle);
      if (dAngle > Math.PI) dAngle = Math.PI * 2 - dAngle;

      const dRad = Math.abs(r - dent.radius) / 0.35;
      const distSq = (dAngle / dent.spread) ** 2 + dRad ** 2;
      if (distSq < 2.5) {
        const influence = Math.exp(-distSq * 1.8);
        y += dent.depthY * influence;
        newR += dent.radialWarp * influence;
      }
    }

    if (r > 0.0001) {
      x = (x / r) * newR;
      z = (z / r) * newR;
    }

    posAttr.setXYZ(i, x, y, z);

    const u = 0.5 + x / (maxRadius * 2.04);
    const v = 0.5 + z / (maxRadius * 2.04);
    uvAttr.setXY(i, u, v);
  }

  geometry.computeVertexNormals();

  const brassMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xffdfa0),
    map: textures.colorMap,
    roughnessMap: textures.roughnessMap,
    bumpMap: textures.bumpMap,
    bumpScale: 0.012,
    metalness: 0.88,
    roughness: 0.34,
    clearcoat: 0.18,
    clearcoatRoughness: 0.32,
    reflectivity: 0.95,
    side: THREE.DoubleSide
  });

  const mesh = new THREE.Mesh(geometry, brassMaterial);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  group.add(mesh, createMuseumPedestal(2.35));
  return {
    group,
    hitTarget: mesh,
    getSectionFromHit(point) {
      const r = Math.sqrt(point.x * point.x + point.z * point.z);
      if (r < 0.92) return 'latar_belakang';
      if (point.z < -0.55) return 'konservasi';
      if (point.x < -0.35) return 'kerosakan';
      return 'kegunaan';
    }
  };
}

async function buildFramedPhotoModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const tex = await loadTexture(loader, artifact.primaryTexture, renderer);
  const img = tex?.image;
  const aspect = img && img.height ? img.width / img.height : 0.75;

  const photoH = 2.05;
  const photoW = photoH * aspect;

  const photoMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(photoW, photoH),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.02 })
  );
  photoMesh.position.z = 0.056;
  photoMesh.castShadow = true;

  const matW = photoW + 0.24;
  const matH = photoH + 0.24;
  const matMesh = new THREE.Mesh(
    new THREE.BoxGeometry(matW, matH, 0.04),
    new THREE.MeshStandardMaterial({ color: 0xf1e8d8, roughness: 0.85 })
  );
  matMesh.position.z = 0.026;

  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(matW + 0.05, matH + 0.05, 0.06),
    createBrassMaterial(0.28, 0.88)
  );
  trim.position.z = 0.01;

  const frameW = matW + 0.2;
  const frameH = matH + 0.2;
  const frameMesh = new THREE.Mesh(
    new THREE.BoxGeometry(frameW, frameH, 0.1),
    createWoodMaterial()
  );
  frameMesh.position.z = -0.02;
  frameMesh.castShadow = true;

  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(matW, matH),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
      roughness: 0.08,
      reflectivity: 0.9
    })
  );
  glass.position.z = 0.07;

  const stand = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 1.55, 0.06),
    createBrassMaterial(0.38, 0.78)
  );
  stand.position.set(0, -0.45, -0.36);
  stand.rotation.x = 0.42;

  const assembly = new THREE.Group();
  assembly.add(frameMesh, trim, matMesh, photoMesh, glass, stand);
  assembly.position.y = frameH / 2 + 0.02;
  assembly.rotation.x = -0.07;

  group.add(assembly, createMuseumPedestal(1.95));
  return {
    group,
    hitTarget: assembly,
    getSectionFromHit(point) {
      if (point.y > 1.65) return 'kerosakan';
      if (point.y < 0.72) return 'konservasi';
      if (point.x > 0.2) return 'kegunaan';
      return 'latar_belakang';
    }
  };
}

async function buildDrapedTextileModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const tex = await loadTexture(loader, artifact.primaryTexture, renderer);
  const img = tex?.image;
  const aspect = img && img.height ? img.width / img.height : 0.75;

  const h = 2.35;
  const w = h * aspect;

  const geo = new THREE.PlaneGeometry(w, h, 36, 36);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const nx = x / (w * 0.5);
    const ny = y / (h * 0.5);
    const z = Math.cos(nx * 1.3) * 0.14 + Math.sin(ny * 2.2) * 0.028;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();

  const clothMesh = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.75,
      metalness: 0.04,
      side: THREE.DoubleSide
    })
  );
  clothMesh.position.y = h / 2 + 0.15;
  clothMesh.castShadow = true;

  const backMesh = new THREE.Mesh(
    geo.clone(),
    new THREE.MeshStandardMaterial({ color: 0x1c1612, roughness: 0.85, side: THREE.BackSide })
  );
  backMesh.position.set(0, h / 2 + 0.15, -0.022);

  const topBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, w + 0.25, 24),
    createBrassMaterial(0.26, 0.9)
  );
  topBar.rotation.z = Math.PI / 2;
  topBar.position.set(0, h + 0.2, 0.06);

  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.045, h + 0.26, 20),
    createBrassMaterial(0.35, 0.85)
  );
  pole.position.set(0, (h + 0.26) / 2, -0.1);

  const assembly = new THREE.Group();
  assembly.add(clothMesh, backMesh, topBar, pole);

  if (artifact.detailTexture) {
    const detailTex = await loadTexture(loader, artifact.detailTexture, renderer);
    if (detailTex) {
      const swatch = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.75, 0.04),
        [
          createBrassMaterial(),
          createBrassMaterial(),
          createBrassMaterial(),
          createBrassMaterial(),
          new THREE.MeshStandardMaterial({ map: detailTex, roughness: 0.58 }),
          createWoodMaterial()
        ]
      );
      swatch.position.set(w * 0.5 + 0.52, 0.88, 0.22);
      swatch.rotation.y = -0.35;
      swatch.castShadow = true;
      assembly.add(swatch);
    }
  }

  group.add(assembly, createMuseumPedestal(2.15));
  return {
    group,
    hitTarget: assembly,
    getSectionFromHit(point) {
      if (point.z < -0.05) return 'konservasi';
      if (point.x > 0.65) return 'kerosakan';
      if (point.x < -0.15) return 'kegunaan';
      return 'latar_belakang';
    }
  };
}

async function buildArchivalStripModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const tex = await loadTexture(loader, artifact.primaryTexture, renderer);
  const img = tex?.image;
  const aspect = img && img.height ? img.width / img.height : 0.48;

  const h = 2.45;
  const w = h * aspect;

  const board = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.28, h + 0.28, 0.06),
    new THREE.MeshStandardMaterial({ color: 0xf4ecdd, roughness: 0.9 })
  );
  board.castShadow = true;

  const photo = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.48 })
  );
  photo.position.z = 0.036;

  const sleeve = new THREE.Mesh(
    new THREE.PlaneGeometry(w + 0.14, h + 0.14),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.09,
      roughness: 0.12
    })
  );
  sleeve.position.z = 0.045;

  const assembly = new THREE.Group();
  assembly.add(board, photo, sleeve);

  const cornerMat = createBrassMaterial(0.25, 0.9);
  [
    [-w / 2 - 0.07, h / 2 + 0.07],
    [w / 2 + 0.07, h / 2 + 0.07],
    [-w / 2 - 0.07, -h / 2 - 0.07],
    [w / 2 + 0.07, -h / 2 - 0.07]
  ].forEach(([cx, cy]) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.09, 16), cornerMat);
    pin.rotation.x = Math.PI / 2;
    pin.position.set(cx, cy, 0.01);
    assembly.add(pin);
  });

  assembly.position.y = h / 2 + 0.16;
  assembly.rotation.x = -0.07;

  group.add(assembly, createMuseumPedestal(1.9));
  return {
    group,
    hitTarget: assembly,
    getSectionFromHit(point) {
      if (point.z < -0.02) return 'konservasi';
      if (point.y > 1.75) return 'latar_belakang';
      if (point.y < 1.0) return 'kerosakan';
      return 'kegunaan';
    }
  };
}

async function buildWeddingCardModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const [frontTex, openTex, innerTex, backTex] = await Promise.all([
    loadTexture(loader, artifact.primaryTexture, renderer),
    loadTexture(loader, artifact.openTexture, renderer),
    loadTexture(loader, artifact.innerTexture, renderer),
    loadTexture(loader, artifact.backTexture, renderer)
  ]);

  const cardW = 2.6;
  const cardH = 1.25;
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0xefe7d8, roughness: 0.8 });

  const baseBody = new THREE.Mesh(
    new THREE.BoxGeometry(cardW, cardH, 0.045),
    [
      edgeMat,
      edgeMat,
      edgeMat,
      edgeMat,
      new THREE.MeshStandardMaterial({ map: openTex || frontTex, roughness: 0.7 }),
      new THREE.MeshStandardMaterial({ map: backTex || frontTex, roughness: 0.7 })
    ]
  );
  baseBody.castShadow = true;

  const flapPivot = new THREE.Group();
  flapPivot.position.set(0, cardH / 2, 0.032);

  const flapMesh = new THREE.Mesh(
    new THREE.BoxGeometry(cardW, cardH, 0.025),
    [
      edgeMat,
      edgeMat,
      edgeMat,
      edgeMat,
      new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.68 }),
      new THREE.MeshStandardMaterial({ color: 0xf4ede1, roughness: 0.85 })
    ]
  );
  flapMesh.position.set(0, -cardH / 2, 0);
  flapMesh.castShadow = true;
  flapPivot.add(flapMesh);

  const innerSheet = new THREE.Mesh(
    new THREE.BoxGeometry(cardW * 0.92, cardH * 0.88, 0.016),
    [
      edgeMat,
      edgeMat,
      edgeMat,
      edgeMat,
      new THREE.MeshStandardMaterial({ map: innerTex || openTex, roughness: 0.78 }),
      edgeMat
    ]
  );
  innerSheet.position.set(0, 0, 0.018);

  const cardAssembly = new THREE.Group();
  cardAssembly.add(baseBody, innerSheet, flapPivot);
  cardAssembly.position.y = 0.78;
  cardAssembly.rotation.x = -0.22;

  group.add(cardAssembly, createMuseumPedestal(2.15));

  return {
    group,
    hitTarget: cardAssembly,
    setCardOpenProgress(t) {
      flapPivot.rotation.x = -t * 2.15;
      innerSheet.position.y = t * 0.55;
      innerSheet.position.z = 0.018 + t * 0.05;
    },
    getSectionFromHit(point) {
      if (point.z < -0.05) return 'konservasi';
      if (Math.abs(point.x) < 0.35 && point.y > 0.75) return 'kerosakan';
      if (point.x > 0.35) return 'kegunaan';
      return 'latar_belakang';
    }
  };
}

export async function buildArtifactModel(artifact, renderer) {
  const loader = new THREE.TextureLoader();

  switch (artifact.modelType) {
    case 'aarthi-plate':
      return buildAarthiPlateModel(renderer);
    case 'framed-photo':
      return buildFramedPhotoModel(artifact, loader, renderer);
    case 'draped-textile':
      return buildDrapedTextileModel(artifact, loader, renderer);
    case 'archival-strip':
      return buildArchivalStripModel(artifact, loader, renderer);
    case 'wedding-card':
      return buildWeddingCardModel(artifact, loader, renderer);
    default:
      return buildFramedPhotoModel(artifact, loader, renderer);
  }
}
