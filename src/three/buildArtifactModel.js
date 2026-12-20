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

function createBrassMaterial(roughness = 0.32, metalness = 0.85) {
  return new THREE.MeshStandardMaterial({
    color: 0xd4a853,
    roughness,
    metalness
  });
}

function createWoodMaterial() {
  return new THREE.MeshStandardMaterial({
    color: 0x2b1b12,
    roughness: 0.55,
    metalness: 0.12
  });
}

function createPedestal(radius = 1.65) {
  const group = new THREE.Group();

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius * 1.08, 0.22, 48),
    new THREE.MeshStandardMaterial({ color: 0x181310, roughness: 0.65, metalness: 0.2 })
  );
  base.position.y = -1.65;
  base.receiveShadow = true;

  const brassRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.99, 0.02, 16, 64),
    createBrassMaterial(0.28, 0.9)
  );
  brassRing.rotation.x = Math.PI / 2;
  brassRing.position.y = -1.54;

  group.add(base, brassRing);
  return group;
}

async function buildFramedPhotoModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const tex = await loadTexture(loader, artifact.primaryTexture, renderer);
  const img = tex?.image;
  const aspect = img && img.height ? img.width / img.height : 0.75;

  const photoH = 2.3;
  const photoW = photoH * aspect;

  // Photo plane (untouched 2D image)
  const photoGeo = new THREE.PlaneGeometry(photoW, photoH);
  const photoMat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.45,
    metalness: 0.02
  });
  const photoMesh = new THREE.Mesh(photoGeo, photoMat);
  photoMesh.position.z = 0.055;
  photoMesh.castShadow = true;

  // Cream acid-free matboard
  const matW = photoW + 0.28;
  const matH = photoH + 0.28;
  const matMesh = new THREE.Mesh(
    new THREE.BoxGeometry(matW, matH, 0.04),
    new THREE.MeshStandardMaterial({ color: 0xf1e8d8, roughness: 0.85 })
  );
  matMesh.position.z = 0.025;

  // Outer teak & brass museum frame
  const frameW = matW + 0.22;
  const frameH = matH + 0.22;
  const frameMesh = new THREE.Mesh(
    new THREE.BoxGeometry(frameW, frameH, 0.1),
    createWoodMaterial()
  );
  frameMesh.position.z = -0.02;
  frameMesh.castShadow = true;

  // Brass inner trim
  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(matW + 0.05, matH + 0.05, 0.06),
    createBrassMaterial(0.3, 0.88)
  );
  trim.position.z = 0.01;

  // Protective glass subtle sheen
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(matW, matH),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
      roughness: 0.08,
      metalness: 0.0,
      reflectivity: 0.9
    })
  );
  glass.position.z = 0.068;

  // Rear easel stand
  const stand = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 1.8, 0.06),
    createBrassMaterial(0.4, 0.75)
  );
  stand.position.set(0, -0.35, -0.42);
  stand.rotation.x = 0.38;

  const frameAssembly = new THREE.Group();
  frameAssembly.add(frameMesh, trim, matMesh, photoMesh, glass, stand);
  frameAssembly.position.y = -0.05;
  frameAssembly.rotation.x = -0.06;

  group.add(frameAssembly, createPedestal(1.55));
  return { group };
}

async function buildDrapedTextileModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const tex = await loadTexture(loader, artifact.primaryTexture, renderer);
  const img = tex?.image;
  const aspect = img && img.height ? img.width / img.height : 0.75;

  const h = 2.55;
  const w = h * aspect;

  // Gently curved 3D textile panel (preserves center proportions & clarity)
  const geo = new THREE.PlaneGeometry(w, h, 32, 32);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const nx = x / (w * 0.5);
    const ny = y / (h * 0.5);
    // Gentle 3D drape curve
    const z = Math.cos(nx * 1.35) * 0.14 + Math.sin(ny * 2.2) * 0.03;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();

  const clothMat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.78,
    metalness: 0.04,
    side: THREE.DoubleSide
  });
  const clothMesh = new THREE.Mesh(geo, clothMat);
  clothMesh.position.y = 0.02;
  clothMesh.castShadow = true;

  // Backing museum board with subtle gold edge
  const backGeo = geo.clone();
  const backMesh = new THREE.Mesh(
    backGeo,
    new THREE.MeshStandardMaterial({
      color: 0x1e1814,
      roughness: 0.85,
      side: THREE.BackSide
    })
  );
  backMesh.position.set(0, 0.02, -0.025);

  // Brass top hanger bar & stand pole
  const topBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, w + 0.25, 24),
    createBrassMaterial(0.28, 0.9)
  );
  topBar.rotation.z = Math.PI / 2;
  topBar.position.set(0, h / 2 + 0.07, 0.06);

  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 2.9, 20),
    createBrassMaterial(0.35, 0.85)
  );
  pole.position.set(0, -0.1, -0.12);

  // Optional secondary detail weave swatch floating beside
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
          new THREE.MeshStandardMaterial({ map: detailTex, roughness: 0.6 }),
          createWoodMaterial()
        ]
      );
      swatch.position.set(w * 0.5 + 0.58, -0.55, 0.22);
      swatch.rotation.y = -0.35;
      swatch.castShadow = true;
      group.add(swatch);
    }
  }

  group.add(clothMesh, backMesh, topBar, pole, createPedestal(1.65));
  return { group };
}

async function buildArchivalStripModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const tex = await loadTexture(loader, artifact.primaryTexture, renderer);
  const img = tex?.image;
  const aspect = img && img.height ? img.width / img.height : 0.48;

  const h = 2.75;
  const w = h * aspect;

  // Acid-free archival backing board
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.3, h + 0.3, 0.06),
    new THREE.MeshStandardMaterial({ color: 0xf4ecdd, roughness: 0.9 })
  );
  board.castShadow = true;

  // Untouched 2D 3-photo strip
  const photo = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 })
  );
  photo.position.z = 0.036;

  // Protective acid-free sleeve sheen
  const sleeve = new THREE.Mesh(
    new THREE.PlaneGeometry(w + 0.16, h + 0.16),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.09,
      roughness: 0.12
    })
  );
  sleeve.position.z = 0.045;

  // 4 Brass archival corner mounts
  const cornerMat = createBrassMaterial(0.25, 0.9);
  const corners = [
    [-w / 2 - 0.08, h / 2 + 0.08],
    [w / 2 + 0.08, h / 2 + 0.08],
    [-w / 2 - 0.08, -h / 2 - 0.08],
    [w / 2 + 0.08, -h / 2 - 0.08]
  ];
  corners.forEach(([cx, cy]) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.09, 16), cornerMat);
    pin.rotation.x = Math.PI / 2;
    pin.position.set(cx, cy, 0.01);
    group.add(pin);
  });

  const assembly = new THREE.Group();
  assembly.add(board, photo, sleeve);
  assembly.rotation.x = -0.07;

  group.add(assembly, createPedestal(1.5));
  return { group };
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

  // Main card base (front shows openTex with S. Muniandy & T. Vasantha Devi; back shows Dinesh Printing Press)
  const baseBody = new THREE.Mesh(
    new THREE.BoxGeometry(cardW, cardH, 0.04),
    [
      edgeMat,
      edgeMat,
      edgeMat,
      edgeMat,
      new THREE.MeshStandardMaterial({ map: openTex || frontTex, roughness: 0.72 }),
      new THREE.MeshStandardMaterial({ map: backTex || frontTex, roughness: 0.72 })
    ]
  );
  baseBody.castShadow = true;

  // Hinged top cover / flap (when closed = 0 rad, covers front with primaryTexture; when open = -2.2 rad, reveals inner)
  const flapPivot = new THREE.Group();
  flapPivot.position.set(0, cardH / 2, 0.03);

  const flapMesh = new THREE.Mesh(
    new THREE.BoxGeometry(cardW, cardH, 0.025),
    [
      edgeMat,
      edgeMat,
      edgeMat,
      edgeMat,
      new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.7 }),
      new THREE.MeshStandardMaterial({ color: 0xf4ede1, roughness: 0.85 })
    ]
  );
  flapMesh.position.set(0, -cardH / 2, 0);
  flapMesh.castShadow = true;
  flapPivot.add(flapMesh);

  // Inner Telugu invitation sheet (slides out slightly when card opens)
  const innerSheet = new THREE.Mesh(
    new THREE.BoxGeometry(cardW * 0.92, cardH * 0.88, 0.015),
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
  cardAssembly.position.y = -0.1;
  cardAssembly.rotation.x = -0.18;

  group.add(cardAssembly, createPedestal(1.75));

  return {
    group,
    setCardOpenProgress(t) {
      // t in [0, 1]
      flapPivot.rotation.x = -t * 2.15;
      innerSheet.position.y = t * 0.55;
      innerSheet.position.z = 0.018 + t * 0.05;
    }
  };
}

async function buildAarthiPlateModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const [topTex, bottomTex] = await Promise.all([
    loadTexture(loader, artifact.primaryTexture, renderer),
    loadTexture(loader, artifact.bottomTexture, renderer)
  ]);

  const topImg = topTex?.image;
  const bottomImg = bottomTex?.image;

  // Spun brass plate profile matching the real Kedah Aarthi Tattu side profile
  const R_MAX = 1.54;
  const topProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.95, 0.01),
    new THREE.Vector2(1.14, 0.14),
    new THREE.Vector2(1.42, 0.24),
    new THREE.Vector2(1.52, 0.265),
    new THREE.Vector2(R_MAX, 0.245)
  ];

  const bottomProfile = [
    new THREE.Vector2(0.0, -0.055),
    new THREE.Vector2(0.93, -0.045),
    new THREE.Vector2(1.12, 0.085),
    new THREE.Vector2(1.40, 0.185),
    new THREE.Vector2(R_MAX, 0.245)
  ];

  const applyRimDentsAndPlanarUVs = (geo, uvScale, flipV) => {
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const r = Math.hypot(x, z);

      // Subtle physical denting/waviness on the outer rim matching real artifact
      let newY = y;
      if (r > 1.15) {
        const angle = Math.atan2(z, x);
        const dent = Math.sin(angle * 5) * 0.02 + Math.cos(angle * 3 + 1.1) * 0.015;
        newY = y + dent * ((r - 1.15) / (R_MAX - 1.15));
        pos.setY(i, newY);
      }

      // Planar radial UV mapping from center so only the brass plate (no background) maps onto the 3D surface
      const u = 0.5 + (x / R_MAX) * uvScale;
      const v = 0.5 + (flipV ? -z : z) / R_MAX * uvScale;
      uv.setXY(i, u, v);
    }
    pos.needsUpdate = true;
    uv.needsUpdate = true;
    geo.computeVertexNormals();
  };

  const topGeo = new THREE.LatheGeometry(topProfile, 96);
  applyRimDentsAndPlanarUVs(topGeo, 0.465, true);

  const bottomGeo = new THREE.LatheGeometry(bottomProfile, 96);
  applyRimDentsAndPlanarUVs(bottomGeo, 0.46, false);

  const topMat = new THREE.MeshStandardMaterial({
    map: topTex,
    color: topImg ? 0xffffff : 0xc59a47,
    roughness: 0.36,
    metalness: 0.42,
    side: THREE.DoubleSide
  });

  const bottomMat = new THREE.MeshStandardMaterial({
    map: bottomTex || topTex,
    color: bottomImg ? 0xffffff : 0xb38a3c,
    roughness: 0.38,
    metalness: 0.42,
    side: THREE.DoubleSide
  });

  const topMesh = new THREE.Mesh(topGeo, topMat);
  topMesh.castShadow = true;
  topMesh.receiveShadow = true;

  const bottomMesh = new THREE.Mesh(bottomGeo, bottomMat);
  bottomMesh.castShadow = true;
  bottomMesh.receiveShadow = true;

  const plateAssembly = new THREE.Group();
  plateAssembly.add(topMesh, bottomMesh);
  plateAssembly.rotation.x = 0.52;
  plateAssembly.position.y = -0.05;

  group.add(plateAssembly, createPedestal(1.65));
  return { group };
}

function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function finalizeCanvasTexture(canvas, renderer, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  if (renderer) {
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  }
  tex.needsUpdate = true;
  return tex;
}

function createAgedBrassTextures(renderer, { withVerdigris = false, copperTint = false, seed = 42 } = {}) {
  const size = 1024;
  const rand = seededRandom(seed);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const baseGrad = ctx.createLinearGradient(0, 0, 0, size);
  if (copperTint) {
    baseGrad.addColorStop(0, '#7c5b37');
    baseGrad.addColorStop(0.35, '#a67d4c');
    baseGrad.addColorStop(0.65, '#8c663b');
    baseGrad.addColorStop(1, '#5e4326');
  } else {
    baseGrad.addColorStop(0, '#ba9148');
    baseGrad.addColorStop(0.35, '#d4ab5a');
    baseGrad.addColorStop(0.7, '#b5883c');
    baseGrad.addColorStop(1, '#845f28');
  }
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Base polished-to-satin brass roughness (~0.24 - 0.34 => grayscale 60-88)
  rCtx.fillStyle = 'rgb(74, 74, 74)';
  rCtx.fillRect(0, 0, size, size);

  // Hammered micro-dimples for handcrafted realism
  for (let i = 0; i < 900; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 6 + rand() * 20;
    const bg = bCtx.createRadialGradient(x, y, 0, x, y, r);
    bg.addColorStop(0, 'rgba(65, 65, 65, 0.24)');
    bg.addColorStop(0.7, 'rgba(135, 135, 135, 0.12)');
    bg.addColorStop(1, 'rgba(128, 128, 128, 0)');
    bCtx.fillStyle = bg;
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();

    const cg = ctx.createRadialGradient(x, y, 0, x, y, r);
    cg.addColorStop(0, rand() > 0.5 ? 'rgba(255, 228, 165, 0.05)' : 'rgba(55, 36, 14, 0.06)');
    cg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine horizontal lathe brushing lines
  for (let i = 0; i < 1400; i++) {
    const y = rand() * size;
    const alpha = 0.03 + rand() * 0.08;
    ctx.strokeStyle = rand() > 0.5 ? `rgba(250,224,158,${alpha})` : `rgba(42,26,10,${alpha})`;
    ctx.lineWidth = 0.6 + rand() * 1.6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();

    bCtx.strokeStyle = rand() > 0.5 ? `rgba(182,182,182,${alpha * 2})` : `rgba(78,78,78,${alpha * 2})`;
    bCtx.lineWidth = 0.7;
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(size, y);
    bCtx.stroke();

    const rv = rand() > 0.5 ? 58 : 112;
    rCtx.strokeStyle = `rgba(${rv},${rv},${rv},${alpha * 2.2})`;
    rCtx.lineWidth = 0.9;
    rCtx.beginPath();
    rCtx.moveTo(0, y);
    rCtx.lineTo(size, y);
    rCtx.stroke();
  }

  // Realistic oxidation / tarnish gradients (matte in tarnished zones)
  for (let i = 0; i < 240; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 14 + rand() * 76;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const rg = rCtx.createRadialGradient(x, y, 0, x, y, r);
    const dark = rand() > 0.34;
    if (dark) {
      g.addColorStop(0, `rgba(44, 28, 12, ${0.16 + rand() * 0.24})`);
      g.addColorStop(1, 'rgba(44, 28, 12, 0)');
      rg.addColorStop(0, `rgba(206, 206, 206, ${0.42 + rand() * 0.35})`); // ~0.8 matte tarnish
      rg.addColorStop(1, 'rgba(206, 206, 206, 0)');
    } else {
      g.addColorStop(0, `rgba(232, 198, 118, ${0.12 + rand() * 0.16})`);
      g.addColorStop(1, 'rgba(232, 198, 118, 0)');
      rg.addColorStop(0, `rgba(48, 48, 48, ${0.35 + rand() * 0.3})`); // ~0.22 polished highlight
      rg.addColorStop(1, 'rgba(48, 48, 48, 0)');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    rCtx.fillStyle = rg;
    rCtx.beginPath();
    rCtx.arc(x, y, r, 0, Math.PI * 2);
    rCtx.fill();
  }

  // Sharper surface scratches
  for (let i = 0; i < 210; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 14 + rand() * 96;
    const ang = rand() * Math.PI * 2;
    ctx.strokeStyle = `rgba(252, 232, 178, ${0.14 + rand() * 0.2})`;
    ctx.lineWidth = 0.7 + rand() * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();

    bCtx.strokeStyle = 'rgba(28,28,28,0.62)';
    bCtx.lineWidth = 1.1;
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    bCtx.stroke();

    rCtx.strokeStyle = 'rgba(215,215,215,0.55)';
    rCtx.lineWidth = 1.2;
    rCtx.beginPath();
    rCtx.moveTo(x, y);
    rCtx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    rCtx.stroke();
  }

  // Verdigris corrosion spots (matte powdery green-blue ~0.92 roughness)
  if (withVerdigris) {
    for (let i = 0; i < 65; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 8 + rand() * 38;
      const vg = ctx.createRadialGradient(x, y, 0, x, y, r);
      vg.addColorStop(0, `rgba(74, 158, 136, ${0.46 + rand() * 0.36})`);
      vg.addColorStop(0.65, `rgba(54, 122, 104, ${0.22 + rand() * 0.2})`);
      vg.addColorStop(1, 'rgba(54, 122, 104, 0)');
      ctx.fillStyle = vg;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      bCtx.fillStyle = `rgba(222, 222, 222, ${0.2 + rand() * 0.18})`;
      bCtx.beginPath();
      bCtx.arc(x, y, r * 0.62, 0, Math.PI * 2);
      bCtx.fill();

      const rv = rCtx.createRadialGradient(x, y, 0, x, y, r);
      rv.addColorStop(0, 'rgba(236, 236, 236, 0.92)');
      rv.addColorStop(1, 'rgba(236, 236, 236, 0)');
      rCtx.fillStyle = rv;
      rCtx.beginPath();
      rCtx.arc(x, y, r, 0, Math.PI * 2);
      rCtx.fill();
    }
  }

  return {
    map: finalizeCanvasTexture(colorCanvas, renderer, true),
    bumpMap: finalizeCanvasTexture(bumpCanvas, renderer, false),
    roughnessMap: finalizeCanvasTexture(roughCanvas, renderer, false)
  };
}

function createAntiqueSilverTextures(renderer, seed = 77) {
  const size = 1024;
  const rand = seededRandom(seed);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#d2d3d0');
  grad.addColorStop(0.5, '#e6e7e3');
  grad.addColorStop(1, '#c0beb8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Polished antique silver base roughness (~0.20 => 52)
  rCtx.fillStyle = 'rgb(52, 52, 52)';
  rCtx.fillRect(0, 0, size, size);

  // Fine hammered micro-dimples & polish lines
  for (let i = 0; i < 650; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * 24;
    const bg = bCtx.createRadialGradient(x, y, 0, x, y, r);
    bg.addColorStop(0, 'rgba(92,92,92,0.16)');
    bg.addColorStop(1, 'rgba(128,128,128,0)');
    bCtx.fillStyle = bg;
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();
  }

  for (let i = 0; i < 950; i++) {
    const y = rand() * size;
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(255,255,255,0.1)' : 'rgba(65,60,54,0.08)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();

    rCtx.strokeStyle = rand() > 0.5 ? 'rgba(38,38,38,0.22)' : 'rgba(110,110,110,0.2)';
    rCtx.lineWidth = 0.8;
    rCtx.beginPath();
    rCtx.moveTo(0, y);
    rCtx.lineTo(size, y);
    rCtx.stroke();
  }

  // Tarnish & brown oxidation patches (matte where oxidized)
  for (let i = 0; i < 190; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 12 + rand() * 64;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const rg = rCtx.createRadialGradient(x, y, 0, x, y, r);
    if (rand() > 0.35) {
      g.addColorStop(0, `rgba(68, 56, 46, ${0.15 + rand() * 0.22})`);
      g.addColorStop(1, 'rgba(68, 56, 46, 0)');
      rg.addColorStop(0, `rgba(196, 196, 196, ${0.42 + rand() * 0.32})`);
      rg.addColorStop(1, 'rgba(196, 196, 196, 0)');
    } else {
      g.addColorStop(0, `rgba(96, 64, 40, ${0.2 + rand() * 0.22})`);
      g.addColorStop(1, 'rgba(96, 64, 40, 0)');
      rg.addColorStop(0, `rgba(222, 222, 222, ${0.55 + rand() * 0.32})`);
      rg.addColorStop(1, 'rgba(222, 222, 222, 0)');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    rCtx.fillStyle = rg;
    rCtx.beginPath();
    rCtx.arc(x, y, r, 0, Math.PI * 2);
    rCtx.fill();

    bCtx.fillStyle = `rgba(102,102,102,${0.14 + rand() * 0.16})`;
    bCtx.beginPath();
    bCtx.arc(x, y, r * 0.55, 0, Math.PI * 2);
    bCtx.fill();
  }

  return {
    map: finalizeCanvasTexture(colorCanvas, renderer, true),
    bumpMap: finalizeCanvasTexture(bumpCanvas, renderer, false),
    roughnessMap: finalizeCanvasTexture(roughCanvas, renderer, false)
  };
}

function createGraniteStoneTextures(renderer, seed = 109) {
  const size = 1024;
  const rand = seededRandom(seed);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  ctx.fillStyle = '#a4957e';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = 'rgb(232, 232, 232)';
  rCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 420; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 18 + rand() * 84;
    const pick = rand();
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    if (pick < 0.35) {
      g.addColorStop(0, `rgba(74, 82, 62, ${0.24 + rand() * 0.25})`);
      g.addColorStop(1, 'rgba(74, 82, 62, 0)');
    } else if (pick < 0.7) {
      g.addColorStop(0, `rgba(182, 158, 124, ${0.24 + rand() * 0.24})`);
      g.addColorStop(1, 'rgba(182, 158, 124, 0)');
    } else {
      g.addColorStop(0, `rgba(154, 124, 118, ${0.16 + rand() * 0.16})`);
      g.addColorStop(1, 'rgba(154, 124, 118, 0)');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const palette = ['#3d4234', '#565947', '#c5b89e', '#8e7c66', '#2e3028', '#d7cab3', '#6e6451'];
  for (let i = 0; i < 42000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.8 + rand() * 2.6;
    ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
    ctx.globalAlpha = 0.38 + rand() * 0.48;
    ctx.fillRect(x, y, r, r);

    const v = Math.floor(38 + rand() * 190);
    bCtx.fillStyle = `rgb(${v},${v},${v})`;
    bCtx.globalAlpha = 0.6;
    bCtx.fillRect(x, y, r, r);

    const rv = Math.floor(205 + rand() * 45);
    rCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
    rCtx.globalAlpha = 0.45;
    rCtx.fillRect(x, y, r, r);
  }
  ctx.globalAlpha = 1;
  bCtx.globalAlpha = 1;
  rCtx.globalAlpha = 1;

  ctx.fillStyle = 'rgba(218, 178, 152, 0.85)';
  ctx.beginPath();
  ctx.ellipse(size * 0.28, size * 0.46, 18, 12, 0.35, 0, Math.PI * 2);
  ctx.fill();

  return {
    map: finalizeCanvasTexture(colorCanvas, renderer, true),
    bumpMap: finalizeCanvasTexture(bumpCanvas, renderer, false),
    roughnessMap: finalizeCanvasTexture(roughCanvas, renderer, false)
  };
}

function createCroppedReliefTexture(img, { sx, sy, sw, sh, tint = '#b88d42' }, renderer) {
  if (!img || !img.width || !img.height) return null;
  try {
    const size = 512;
    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = size;
    colorCanvas.height = size;
    const ctx = colorCanvas.getContext('2d');

    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, size, size);

    ctx.save();
    // Soft oval clip so only the engraved brass medallion is visible (zero studio background bleed)
    ctx.beginPath();
    ctx.ellipse(size / 2, size / 2, size * 0.46, size * 0.47, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(
      img,
      img.width * sx,
      img.height * sy,
      img.width * sw,
      img.height * sh,
      0,
      0,
      size,
      size
    );
    ctx.restore();

    // Radial feathering into matching antique brass edge
    const edgeGrad = ctx.createRadialGradient(size / 2, size / 2, size * 0.31, size / 2, size / 2, size * 0.49);
    edgeGrad.addColorStop(0, 'rgba(184, 141, 66, 0)');
    edgeGrad.addColorStop(0.75, 'rgba(156, 114, 48, 0.65)');
    edgeGrad.addColorStop(1, 'rgba(138, 98, 40, 1)');
    ctx.fillStyle = edgeGrad;
    ctx.fillRect(0, 0, size, size);

    // Contrast-boosted grayscale bump map derived directly from carved relief luminance
    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bCtx = bumpCanvas.getContext('2d');
    const srcData = ctx.getImageData(0, 0, size, size);
    const bData = bCtx.createImageData(size, size);
    for (let i = 0; i < srcData.data.length; i += 4) {
      const lum = srcData.data[i] * 0.299 + srcData.data[i + 1] * 0.587 + srcData.data[i + 2] * 0.114;
      const contrasted = Math.max(0, Math.min(255, (lum - 120) * 1.9 + 128));
      bData.data[i] = contrasted;
      bData.data[i + 1] = contrasted;
      bData.data[i + 2] = contrasted;
      bData.data[i + 3] = 255;
    }
    bCtx.putImageData(bData, 0, 0);

    const map = new THREE.CanvasTexture(colorCanvas);
    map.colorSpace = THREE.SRGBColorSpace;
    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    if (renderer) {
      const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      map.anisotropy = aniso;
      bumpMap.anisotropy = aniso;
    }
    return { map, bumpMap };
  } catch {
    return null;
  }
}

function createRealStoneTexture(img, renderer) {
  if (!img || !img.width || !img.height) return null;
  try {
    const size = 1024;
    const sx = img.width * 0.24;
    const sy = img.height * 0.46;
    const sw = img.width * 0.52;
    const sh = img.height * 0.065;

    // Build a seamless 2x2 mirrored tile from the clean central granite band
    const tileCanvas = document.createElement('canvas');
    tileCanvas.width = size;
    tileCanvas.height = size;
    const ctx = tileCanvas.getContext('2d');

    const rows = 4;
    const cols = 2;
    const cellW = size / cols;
    const cellH = size / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.save();
        ctx.translate(c * cellW + (c % 2 ? cellW : 0), r * cellH + (r % 2 ? cellH : 0));
        ctx.scale(c % 2 ? -1 : 1, r % 2 ? -1 : 1);
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cellW, cellH);
        ctx.restore();
      }
    }

    // Generate matching high-contrast bump & roughness maps from the real granite pixels
    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bCtx = bumpCanvas.getContext('2d');

    const roughCanvas = document.createElement('canvas');
    roughCanvas.width = size;
    roughCanvas.height = size;
    const rCtx = roughCanvas.getContext('2d');

    const src = ctx.getImageData(0, 0, size, size);
    const bOut = bCtx.createImageData(size, size);
    const rOut = rCtx.createImageData(size, size);

    for (let i = 0; i < src.data.length; i += 4) {
      const lum = src.data[i] * 0.299 + src.data[i + 1] * 0.587 + src.data[i + 2] * 0.114;
      const bump = Math.max(0, Math.min(255, (lum - 115) * 2.1 + 128));
      const rough = Math.max(200, Math.min(252, Math.round(248 - lum * 0.18)));
      bOut.data[i] = bump;
      bOut.data[i + 1] = bump;
      bOut.data[i + 2] = bump;
      bOut.data[i + 3] = 255;

      rOut.data[i] = rough;
      rOut.data[i + 1] = rough;
      rOut.data[i + 2] = rough;
      rOut.data[i + 3] = 255;
    }
    bCtx.putImageData(bOut, 0, 0);
    rCtx.putImageData(rOut, 0, 0);

    return {
      map: finalizeCanvasTexture(tileCanvas, renderer, true),
      bumpMap: finalizeCanvasTexture(bumpCanvas, renderer, false),
      roughnessMap: finalizeCanvasTexture(roughCanvas, renderer, false)
    };
  } catch {
    return null;
  }
}

async function buildKamatchiLampModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const [{ map, bumpMap, roughnessMap }, frontTex, backTex] = await Promise.all([
    Promise.resolve(createAgedBrassTextures(renderer, { seed: 14 })),
    loadTexture(loader, artifact.primaryTexture, renderer),
    artifact.backTexture ? loadTexture(loader, artifact.backTexture, renderer) : Promise.resolve(null)
  ]);

  const brassMat = new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    roughnessMap,
    bumpScale: 0.024,
    color: 0xf0c975,
    roughness: 1.0,
    metalness: 0.82
  });
  const darkBrassMat = new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    roughnessMap,
    bumpScale: 0.026,
    color: 0xa67b36,
    roughness: 1.0,
    metalness: 0.78
  });

  const lamp = new THREE.Group();
  const BASE_Y = -1.54; // pedestal top

  // Stepped ornate lotus base
  const baseProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.76, 0.0),
    new THREE.Vector2(0.76, 0.055),
    new THREE.Vector2(0.68, 0.13),
    new THREE.Vector2(0.56, 0.18),
    new THREE.Vector2(0.46, 0.24),
    new THREE.Vector2(0.41, 0.44),
    new THREE.Vector2(0.46, 0.50),
    new THREE.Vector2(0.50, 0.52),
    new THREE.Vector2(0.0, 0.52)
  ];
  const baseMesh = new THREE.Mesh(new THREE.LatheGeometry(baseProfile, 56), brassMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  lamp.add(baseMesh);

  // Sculpted lotus petal ring around foot
  const petalGeo = new THREE.SphereGeometry(0.09, 10, 8);
  petalGeo.scale(0.85, 0.55, 1.55);
  const petalCount = 24;
  for (let i = 0; i < petalCount; i++) {
    const a = (i / petalCount) * Math.PI * 2;
    const petal = new THREE.Mesh(petalGeo, darkBrassMat);
    petal.position.set(Math.sin(a) * 0.67, 0.09, Math.cos(a) * 0.67);
    petal.rotation.y = a;
    petal.rotation.x = 0.45;
    lamp.add(petal);
  }

  // Deep hollow oil reservoir bowl with flared scalloped rim
  const bowlProfile = [
    new THREE.Vector2(0.0, 0.50),
    new THREE.Vector2(0.46, 0.50),
    new THREE.Vector2(0.52, 0.64),
    new THREE.Vector2(0.58, 0.80),
    new THREE.Vector2(0.66, 0.86),
    new THREE.Vector2(0.65, 0.90),
    new THREE.Vector2(0.54, 0.88),
    new THREE.Vector2(0.44, 0.72),
    new THREE.Vector2(0.36, 0.58),
    new THREE.Vector2(0.0, 0.57)
  ];
  const bowlMesh = new THREE.Mesh(new THREE.LatheGeometry(bowlProfile, 56), brassMat);
  bowlMesh.position.z = 0.10;
  bowlMesh.castShadow = true;
  bowlMesh.receiveShadow = true;
  lamp.add(bowlMesh);

  // Triangular front wick spout pointing forward (+Z)
  const spoutShape = new THREE.Shape();
  spoutShape.moveTo(-0.28, 0);
  spoutShape.lineTo(0.28, 0);
  spoutShape.lineTo(0.05, 0.42);
  spoutShape.quadraticCurveTo(0, 0.46, -0.05, 0.42);
  spoutShape.closePath();
  const spoutGeo = new THREE.ExtrudeGeometry(spoutShape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2
  });
  spoutGeo.rotateX(Math.PI / 2);
  const spout = new THREE.Mesh(spoutGeo, brassMat);
  spout.position.set(0, 0.88, 0.42);
  spout.castShadow = true;
  lamp.add(spout);

  // Dark inner wick groove
  const groove = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.36), darkBrassMat);
  groove.position.set(0, 0.86, 0.62);
  lamp.add(groove);

  // Side support struts connecting bowl rear to prabhavali backplate
  [-0.36, 0.36].forEach((xPos) => {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.52, 0.14), darkBrassMat);
    strut.position.set(xPos, 1.06, -0.26);
    strut.castShadow = true;
    lamp.add(strut);
  });

  // Ornate arched prabhavali backplate with scalloped flame border
  const archShape = new THREE.Shape();
  const halfW = 0.72;
  archShape.moveTo(-halfW, 0);
  archShape.lineTo(halfW, 0);
  archShape.lineTo(halfW, 0.42);
  const scallops = 18;
  for (let i = 0; i <= scallops; i++) {
    const t = i / scallops;
    const ang = t * Math.PI;
    const baseR = 0.72;
    const peak = Math.sin(t * Math.PI) * 0.24;
    const lobe = (i % 2 === 0 ? 0.045 : -0.015);
    const px = Math.cos(ang) * (baseR + lobe);
    const py = 0.48 + Math.sin(ang) * (baseR * 1.15 + peak) + lobe;
    archShape.lineTo(px, py);
  }
  archShape.lineTo(-halfW, 0.42);
  archShape.closePath();

  const backplateGeo = new THREE.ExtrudeGeometry(archShape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 3
  });
  const backplate = new THREE.Mesh(backplateGeo, brassMat);
  backplate.position.set(0, 1.06, -0.38);
  backplate.castShadow = true;
  backplate.receiveShadow = true;
  lamp.add(backplate);

  // Inner scalloped flame beads framing the arch
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    const ang = t * Math.PI;
    const r = 0.70;
    const bx = Math.cos(ang) * r;
    const by = 1.54 + Math.sin(ang) * (r * 1.16 + Math.sin(t * Math.PI) * 0.22);
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), darkBrassMat);
    bead.scale.set(1.25, 0.85, 0.9);
    bead.position.set(bx, by, -0.33);
    bead.rotation.z = ang - Math.PI / 2;
    lamp.add(bead);
  }

  // Top finial knob (kalash crown)
  const knobProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.11, 0.0),
    new THREE.Vector2(0.13, 0.10),
    new THREE.Vector2(0.09, 0.22),
    new THREE.Vector2(0.03, 0.29),
    new THREE.Vector2(0.0, 0.30)
  ];
  const finial = new THREE.Mesh(new THREE.LatheGeometry(knobProfile, 24), brassMat);
  finial.position.set(0, 2.58, -0.335);
  finial.castShadow = true;
  lamp.add(finial);

  // Real-photo cropped carved Dewi Lakshmi relief medallion (front) & Gajah/Kalasham relief (rear)
  const frontRelief = createCroppedReliefTexture(
    frontTex?.image,
    { sx: 0.34, sy: 0.34, sw: 0.32, sh: 0.14 },
    renderer
  );
  const backRelief = createCroppedReliefTexture(
    backTex?.image,
    { sx: 0.35, sy: 0.40, sw: 0.30, sh: 0.12 },
    renderer
  );

  // Subtle curved relief medallion geometry inside the sculpted prabhavali arch
  const frontMedallionGeo = new THREE.CylinderGeometry(0.49, 0.52, 0.05, 48);
  frontMedallionGeo.rotateX(Math.PI / 2);
  frontMedallionGeo.scale(1.06, 1.24, 1.0);
  const frontMedallionMat = frontRelief
    ? new THREE.MeshStandardMaterial({
        map: frontRelief.map,
        bumpMap: frontRelief.bumpMap,
        bumpScale: 0.065,
        roughnessMap,
        color: 0xf7d88f,
        roughness: 1.0,
        metalness: 0.72
      })
    : darkBrassMat;
  const frontMedallion = new THREE.Mesh(frontMedallionGeo, frontMedallionMat);
  frontMedallion.position.set(0, 1.66, -0.27);
  lamp.add(frontMedallion);

  // Slight raised rim framing the carved medallion
  const frontRim = new THREE.Mesh(new THREE.TorusGeometry(0.50, 0.026, 12, 48), brassMat);
  frontRim.scale.set(1.06, 1.24, 0.8);
  frontRim.position.set(0, 1.66, -0.255);
  lamp.add(frontRim);

  // Rear recessed ornamental kalasham & twin elephant relief medallion
  const rearMedallionGeo = new THREE.CylinderGeometry(0.47, 0.49, 0.05, 48);
  rearMedallionGeo.rotateX(Math.PI / 2);
  rearMedallionGeo.scale(1.04, 1.14, 1.0);
  const rearMedallionMat = backRelief
    ? new THREE.MeshStandardMaterial({
        map: backRelief.map,
        bumpMap: backRelief.bumpMap,
        bumpScale: 0.06,
        roughnessMap,
        color: 0xe6c173,
        roughness: 1.0,
        metalness: 0.72
      })
    : darkBrassMat;
  const rearMedallion = new THREE.Mesh(rearMedallionGeo, rearMedallionMat);
  rearMedallion.position.set(0, 1.64, -0.405);
  lamp.add(rearMedallion);

  const rearRim = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.024, 12, 48), darkBrassMat);
  rearRim.scale.set(1.04, 1.14, 0.8);
  rearRim.position.set(0, 1.64, -0.42);
  lamp.add(rearRim);

  // Slight scale & vertical placement so the full lamp frames majestically
  lamp.scale.setScalar(1.02);
  lamp.position.y = BASE_Y;

  group.add(lamp, createPedestal(1.55));
  return { group };
}

function createSingleSprinkler(silverMat, tarnishedMat, { missingCap = false } = {}) {
  const s = new THREE.Group();

  // Scalloped flared foot, bulbous onion body, stepped collar, tapered stem with bamboo rings
  const profile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.32, 0.0),
    new THREE.Vector2(0.30, 0.07),
    new THREE.Vector2(0.18, 0.16),
    new THREE.Vector2(0.13, 0.26),
    new THREE.Vector2(0.18, 0.34),
    new THREE.Vector2(0.34, 0.48),
    new THREE.Vector2(0.41, 0.64),
    new THREE.Vector2(0.43, 0.68), // equatorial seam ridge
    new THREE.Vector2(0.40, 0.72),
    new THREE.Vector2(0.32, 0.90),
    new THREE.Vector2(0.18, 1.02),
    new THREE.Vector2(0.15, 1.09),
    new THREE.Vector2(0.21, 1.15), // neck collar
    new THREE.Vector2(0.14, 1.21),
    new THREE.Vector2(0.10, 1.28),
    new THREE.Vector2(0.088, 1.60),
    new THREE.Vector2(0.105, 1.64), // bamboo ring 1
    new THREE.Vector2(0.082, 1.68),
    new THREE.Vector2(0.074, 2.02),
    new THREE.Vector2(0.092, 2.06), // bamboo ring 2
    new THREE.Vector2(0.068, 2.10),
    new THREE.Vector2(0.062, 2.40)
  ];

  const body = new THREE.Mesh(new THREE.LatheGeometry(profile, 48), silverMat);
  body.castShadow = true;
  body.receiveShadow = true;
  s.add(body);

  // Scallop beads on flared foot
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), tarnishedMat);
    lobe.scale.set(1.0, 0.55, 1.0);
    lobe.position.set(Math.sin(a) * 0.285, 0.03, Math.cos(a) * 0.285);
    s.add(lobe);
  }

  // Corroded joint ring at collar
  const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.018, 10, 28), tarnishedMat);
  collarRing.rotation.x = Math.PI / 2;
  collarRing.position.y = 1.22;
  s.add(collarRing);

  if (missingCap) {
    // Open corroded rim showing missing nozzle cap (authentic condition from photo 6104830776571532275)
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.022, 10, 24), tarnishedMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 2.41;
    const hole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.052, 0.05, 16),
      new THREE.MeshStandardMaterial({ color: 0x16120f, roughness: 0.95 })
    );
    hole.position.y = 2.40;
    s.add(rim, hole);
  } else {
    // Intact perforated rosette sprinkler cap
    const capProfile = [
      new THREE.Vector2(0.06, 0.0),
      new THREE.Vector2(0.13, 0.05),
      new THREE.Vector2(0.155, 0.11),
      new THREE.Vector2(0.12, 0.15),
      new THREE.Vector2(0.0, 0.165)
    ];
    const cap = new THREE.Mesh(new THREE.LatheGeometry(capProfile, 24), silverMat);
    cap.position.y = 2.39;
    cap.castShadow = true;
    s.add(cap);

    // Small dark pinhole dots on top of sprinkler rose
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.012, 6, 6),
        new THREE.MeshStandardMaterial({ color: 0x1b1613, roughness: 0.9 })
      );
      dot.position.set(Math.sin(a) * 0.065, 2.548, Math.cos(a) * 0.065);
      s.add(dot);
    }
    const centerDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.013, 6, 6),
      new THREE.MeshStandardMaterial({ color: 0x1b1613, roughness: 0.9 })
    );
    centerDot.position.set(0, 2.556, 0);
    s.add(centerDot);
  }

  return s;
}

async function buildRosewaterSprinklerModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const { map, bumpMap, roughnessMap } = createAntiqueSilverTextures(renderer, 77);

  const silverMat = new THREE.MeshPhysicalMaterial({
    map,
    bumpMap,
    roughnessMap,
    bumpScale: 0.011,
    color: 0xefefef,
    roughness: 1.0,
    metalness: 0.9,
    clearcoat: 0.18,
    clearcoatRoughness: 0.25
  });

  const tarnishedMat = new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    roughnessMap,
    bumpScale: 0.02,
    color: 0x9b8875,
    roughness: 1.0,
    metalness: 0.65
  });

  const BASE_Y = -1.54;

  // Standing intact sprinkler slightly left
  const intact = createSingleSprinkler(silverMat, tarnishedMat, { missingCap: false });
  intact.position.set(-0.42, BASE_Y, 0.06);
  intact.rotation.z = -0.05;
  intact.scale.setScalar(1.06);

  // Second sprinkler (missing cap) leaning elegantly in a crossed museum display
  const leaning = createSingleSprinkler(silverMat, tarnishedMat, { missingCap: true });
  leaning.position.set(0.68, BASE_Y + 0.02, -0.08);
  leaning.rotation.z = 0.42;
  leaning.rotation.y = 0.22;
  leaning.scale.setScalar(1.04);

  // Subtle low brass rest bar supporting the leaning sprinkler base
  const rest = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.05, 0.14),
    createBrassMaterial(0.35, 0.85)
  );
  rest.position.set(0.76, BASE_Y + 0.025, -0.08);
  rest.rotation.y = 0.22;
  rest.castShadow = true;

  group.add(intact, leaning, rest, createPedestal(1.6));
  return { group };
}

async function buildKuthuvilakkuModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const { map, bumpMap, roughnessMap } = createAgedBrassTextures(renderer, { withVerdigris: true, seed: 13 });

  const brassMat = new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    roughnessMap,
    bumpScale: 0.022,
    color: 0xe9c478,
    roughness: 1.0,
    metalness: 0.82
  });

  const patinaMat = new THREE.MeshStandardMaterial({
    color: 0x4b9380,
    roughness: 0.78,
    metalness: 0.15
  });

  const lamp = new THREE.Group();

  // Wide dished circular base with stepped central dome
  const baseProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.54, 0.0),
    new THREE.Vector2(0.72, 0.07),
    new THREE.Vector2(0.74, 0.14),
    new THREE.Vector2(0.69, 0.16),
    new THREE.Vector2(0.56, 0.10),
    new THREE.Vector2(0.42, 0.12),
    new THREE.Vector2(0.34, 0.24),
    new THREE.Vector2(0.24, 0.32),
    new THREE.Vector2(0.14, 0.38),
    new THREE.Vector2(0.0, 0.38)
  ];
  const baseMesh = new THREE.Mesh(new THREE.LatheGeometry(baseProfile, 60), brassMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  lamp.add(baseMesh);

  // Tall turned baluster shaft matching photo 6104830776571532270
  const shaftProfile = [
    new THREE.Vector2(0.12, 0.36),
    new THREE.Vector2(0.09, 0.44),
    new THREE.Vector2(0.14, 0.56),
    new THREE.Vector2(0.22, 0.68),
    new THREE.Vector2(0.19, 0.78),
    new THREE.Vector2(0.10, 0.86),
    new THREE.Vector2(0.13, 0.94),
    new THREE.Vector2(0.09, 1.00),
    new THREE.Vector2(0.17, 1.12),
    new THREE.Vector2(0.15, 1.24),
    new THREE.Vector2(0.085, 1.48),
    new THREE.Vector2(0.072, 1.66),
    new THREE.Vector2(0.115, 1.72),
    new THREE.Vector2(0.085, 1.80),
    new THREE.Vector2(0.19, 1.98),
    new THREE.Vector2(0.15, 2.08),
    new THREE.Vector2(0.085, 2.18),
    new THREE.Vector2(0.10, 2.28),
    new THREE.Vector2(0.0, 2.28)
  ];
  const shaftMesh = new THREE.Mesh(new THREE.LatheGeometry(shaftProfile, 48), brassMat);
  shaftMesh.castShadow = true;
  shaftMesh.receiveShadow = true;
  lamp.add(shaftMesh);

  // Small verdigris corrosion spots reflecting real condition
  [
    [0.14, 1.15, 0.08],
    [-0.12, 1.96, 0.07],
    [0.24, 2.38, 0.05]
  ].forEach(([px, py, pz]) => {
    const spot = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), patinaMat);
    spot.scale.set(1.2, 0.85, 0.6);
    spot.position.set(px, py, pz);
    lamp.add(spot);
  });

  // Five-wick hollow oil bowl (aghal)
  const bowlProfile = [
    new THREE.Vector2(0.0, 2.24),
    new THREE.Vector2(0.24, 2.24),
    new THREE.Vector2(0.32, 2.30),
    new THREE.Vector2(0.46, 2.42),
    new THREE.Vector2(0.49, 2.47),
    new THREE.Vector2(0.44, 2.48),
    new THREE.Vector2(0.36, 2.38),
    new THREE.Vector2(0.20, 2.31),
    new THREE.Vector2(0.0, 2.30)
  ];
  const bowlMesh = new THREE.Mesh(new THREE.LatheGeometry(bowlProfile, 60), brassMat);
  bowlMesh.castShadow = true;
  bowlMesh.receiveShadow = true;
  lamp.add(bowlMesh);

  // 5 radial wick spouts evenly spaced at 72 deg
  const wickShape = new THREE.Shape();
  wickShape.moveTo(-0.085, 0);
  wickShape.lineTo(0.085, 0);
  wickShape.lineTo(0.05, 0.14);
  wickShape.quadraticCurveTo(0, 0.165, -0.05, 0.14);
  wickShape.closePath();
  const wickGeo = new THREE.ExtrudeGeometry(wickShape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.008,
    bevelSegments: 2
  });
  wickGeo.rotateX(Math.PI / 2);

  const sootMat = new THREE.MeshStandardMaterial({
    color: 0x241d17,
    roughness: 0.96,
    metalness: 0.06
  });
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5;
    const holder = new THREE.Group();
    const spout = new THREE.Mesh(wickGeo, brassMat);
    spout.position.set(0, 2.485, 0.42);
    spout.castShadow = true;
    const soot = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.018, 0.115), sootMat);
    soot.position.set(0, 2.494, 0.49);
    holder.add(spout, soot);
    holder.rotation.y = angle;
    lamp.add(holder);
  }

  // Turned neck collar above oil bowl
  const crownBaseProfile = [
    new THREE.Vector2(0.0, 2.30),
    new THREE.Vector2(0.16, 2.30),
    new THREE.Vector2(0.13, 2.38),
    new THREE.Vector2(0.08, 2.48),
    new THREE.Vector2(0.095, 2.55),
    new THREE.Vector2(0.055, 2.60),
    new THREE.Vector2(0.0, 2.60)
  ];
  const crownBase = new THREE.Mesh(new THREE.LatheGeometry(crownBaseProfile, 32), brassMat);
  crownBase.castShadow = true;
  lamp.add(crownBase);

  // Openwork leaf / kalash crown finial with central hole (matches photo 6104830776571532270)
  const finialShape = new THREE.Shape();
  finialShape.moveTo(0, 0);
  finialShape.bezierCurveTo(0.16, 0.04, 0.21, 0.22, 0.14, 0.36);
  finialShape.lineTo(0.05, 0.46);
  finialShape.bezierCurveTo(0.10, 0.56, 0.06, 0.68, 0, 0.74);
  finialShape.bezierCurveTo(-0.06, 0.68, -0.10, 0.56, -0.05, 0.46);
  finialShape.lineTo(-0.14, 0.36);
  finialShape.bezierCurveTo(-0.21, 0.22, -0.16, 0.04, 0, 0);

  const holePath = new THREE.Path();
  holePath.moveTo(0, 0.08);
  holePath.bezierCurveTo(0.10, 0.11, 0.12, 0.24, 0.06, 0.34);
  holePath.lineTo(0, 0.40);
  holePath.lineTo(-0.06, 0.34);
  holePath.bezierCurveTo(-0.12, 0.24, -0.10, 0.11, 0, 0.08);
  finialShape.holes.push(holePath);

  const finialGeo = new THREE.ExtrudeGeometry(finialShape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.008,
    bevelSegments: 2
  });
  const finialMesh = new THREE.Mesh(finialGeo, brassMat);
  finialMesh.position.set(0, 2.58, -0.02);
  finialMesh.castShadow = true;
  lamp.add(finialMesh);

  // Subtle authentic bend (kerosakan: bent) at upper crown
  finialMesh.rotation.z = 0.04;

  // Scale so total height ~2.9 units fits comfortably in viewport
  lamp.scale.setScalar(0.88);
  lamp.position.y = -1.54;

  group.add(lamp, createPedestal(1.55));
  return { group };
}

async function buildGrindingStoneModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const stoneTex = await loadTexture(loader, artifact.primaryTexture, renderer);
  const { map, bumpMap, roughnessMap } =
    createRealStoneTexture(stoneTex?.image, renderer) || createGraniteStoneTextures(renderer, 109);

  // Horizontal cylindrical stone roller with rounded ends & carved grooves near both ends
  const halfLen = 1.48;
  const rMain = 0.39;
  const rEnd = 0.36;
  const rGroove = 0.315;

  const profile = [
    new THREE.Vector2(0.0, -halfLen),
    new THREE.Vector2(0.22, -halfLen + 0.02),
    new THREE.Vector2(0.32, -halfLen + 0.08),
    new THREE.Vector2(rEnd, -halfLen + 0.18),
    new THREE.Vector2(rEnd, -halfLen + 0.30),
    new THREE.Vector2(rGroove, -halfLen + 0.35), // groove left
    new THREE.Vector2(rGroove, -halfLen + 0.41),
    new THREE.Vector2(rMain, -halfLen + 0.48),
    new THREE.Vector2(rMain + 0.01, 0.0),
    new THREE.Vector2(rMain, halfLen - 0.48),
    new THREE.Vector2(rGroove, halfLen - 0.41),
    new THREE.Vector2(rGroove, halfLen - 0.35), // groove right
    new THREE.Vector2(rEnd, halfLen - 0.30),
    new THREE.Vector2(rEnd, halfLen - 0.18),
    new THREE.Vector2(0.32, halfLen - 0.08),
    new THREE.Vector2(0.22, halfLen - 0.02),
    new THREE.Vector2(0.0, halfLen)
  ];

  const stoneGeo = new THREE.LatheGeometry(profile, 64);
  // Subtle natural irregularity on rough stone surface
  const pos = stoneGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 0.05) {
      const ang = Math.atan2(z, x);
      const bump = (Math.sin(ang * 7 + y * 5) * 0.006 + Math.cos(ang * 11 - y * 8) * 0.004);
      const scale = (r + bump) / r;
      pos.setX(i, x * scale);
      pos.setZ(i, z * scale);
    }
  }
  pos.needsUpdate = true;
  stoneGeo.computeVertexNormals();

  const stoneMat = new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    roughnessMap,
    bumpScale: 0.045,
    roughness: 0.96,
    metalness: 0.03
  });

  const stoneMesh = new THREE.Mesh(stoneGeo, stoneMat);
  stoneMesh.rotation.z = Math.PI / 2;
  stoneMesh.position.y = -0.78;
  stoneMesh.castShadow = true;
  stoneMesh.receiveShadow = true;
  group.add(stoneMesh);

  // Two subtle low dark-wood & brass museum cradle supports resting on pedestal (top y = -1.54)
  const woodMat = createWoodMaterial();
  const brassMat = createBrassMaterial(0.35, 0.85);
  [-0.82, 0.82].forEach((cx) => {
    const cradleBase = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.42, 0.62), woodMat);
    cradleBase.position.set(cx, -1.33, 0);
    cradleBase.castShadow = true;
    cradleBase.receiveShadow = true;
    group.add(cradleBase);

    const trimStrip = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.04, 0.64), brassMat);
    trimStrip.position.set(cx, -1.52, 0);
    group.add(trimStrip);

    // Side cheek blocks cradling the stone cylinder
    [-0.27, 0.27].forEach((cz) => {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.12), woodMat);
      cheek.position.set(cx, -1.04, cz);
      cheek.castShadow = true;
      group.add(cheek);
    });
  });

  group.add(createPedestal(1.65));
  return { group };
}

async function buildKalashamPotModel(artifact, loader, renderer) {
  const group = new THREE.Group();
  const { map, bumpMap, roughnessMap } = createAgedBrassTextures(renderer, { withVerdigris: true, copperTint: true, seed: 11 });

  // Outer profile + inner hollow wall so looking down shows authentic dark oxidized interior
  const profile = [
    // Outer base -> belly -> wide shoulder -> neck -> flared lip
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.42, 0.0),
    new THREE.Vector2(0.62, 0.09),
    new THREE.Vector2(0.75, 0.30),
    new THREE.Vector2(0.84, 0.58),
    new THREE.Vector2(0.91, 0.82),
    new THREE.Vector2(0.92, 0.92), // widest shoulder
    new THREE.Vector2(0.82, 1.06),
    new THREE.Vector2(0.58, 1.18),
    new THREE.Vector2(0.54, 1.24),
    new THREE.Vector2(0.53, 1.50),
    new THREE.Vector2(0.64, 1.59), // flared lip rim
    new THREE.Vector2(0.62, 1.63),
    new THREE.Vector2(0.50, 1.55),
    // Inner hollow descending inside
    new THREE.Vector2(0.47, 1.48),
    new THREE.Vector2(0.48, 1.20),
    new THREE.Vector2(0.70, 1.00),
    new THREE.Vector2(0.78, 0.82),
    new THREE.Vector2(0.66, 0.34),
    new THREE.Vector2(0.44, 0.09),
    new THREE.Vector2(0.0, 0.06)
  ];

  const potGeo = new THREE.LatheGeometry(profile, 72);

  // Subtle physical denting on rim and shoulder (kerosakan: Kemek / Dent)
  const pos = potGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 0.1) {
      const ang = Math.atan2(z, x);
      let dr = 0;
      let dy = 0;
      // Subtle rim oval warp / dent matching photo 6109586477894276602 & 6109586477894276603
      if (y > 1.42) {
        dr += Math.sin(ang * 2 + 0.5) * 0.032 + Math.cos(ang * 3 - 0.8) * 0.015;
        dy += Math.sin(ang * 2 + 0.5) * 0.022;
      }
      // Subtle dent on left shoulder/belly
      if (y > 0.5 && y < 1.15) {
        const dAng = Math.atan2(Math.sin(ang - 2.3), Math.cos(ang - 2.3));
        const dY = y - 0.82;
        const dist2 = dAng * dAng * 4.5 + dY * dY * 14.0;
        dr -= Math.exp(-dist2) * 0.055;
      }
      const scale = (r + dr) / r;
      pos.setX(i, x * scale);
      pos.setZ(i, z * scale);
      pos.setY(i, y + dy);
    }
  }
  pos.needsUpdate = true;
  potGeo.computeVertexNormals();

  const potMat = new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    roughnessMap,
    bumpScale: 0.022,
    color: 0xc99c62,
    roughness: 1.0,
    metalness: 0.78,
    side: THREE.DoubleSide
  });

  const potMesh = new THREE.Mesh(potGeo, potMat);
  potMesh.castShadow = true;
  potMesh.receiveShadow = true;

  // Darker oxidized inner cavity liner so peering inside matches photo 6109586477894276603
  const innerLinerProfile = [
    new THREE.Vector2(0.0, 0.09),
    new THREE.Vector2(0.42, 0.12),
    new THREE.Vector2(0.63, 0.36),
    new THREE.Vector2(0.74, 0.82),
    new THREE.Vector2(0.66, 1.00),
    new THREE.Vector2(0.46, 1.19),
    new THREE.Vector2(0.455, 1.46)
  ];
  const innerLinerMat = new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    bumpScale: 0.028,
    color: 0x3b2718,
    roughness: 0.84,
    metalness: 0.38,
    side: THREE.BackSide
  });
  const innerLiner = new THREE.Mesh(new THREE.LatheGeometry(innerLinerProfile, 56), innerLinerMat);
  potMesh.add(innerLiner);

  // Decorative incised horizontal rings around shoulder and belly
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x4b361e,
    roughness: 0.65,
    metalness: 0.55
  });
  [
    [0.64, 1.155],
    [0.72, 1.115],
    [0.84, 0.58],
    [0.86, 0.63]
  ].forEach(([rad, ry]) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.008, 8, 64), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    potMesh.add(ring);
  });

  const potAssembly = new THREE.Group();
  potAssembly.add(potMesh);
  potAssembly.scale.setScalar(1.12);
  potAssembly.position.y = -1.54;

  group.add(potAssembly, createPedestal(1.55));
  return { group };
}

export async function buildArtifactModel(artifact, renderer) {
  const loader = new THREE.TextureLoader();

  switch (artifact.modelType) {
    case 'framed-photo':
      return buildFramedPhotoModel(artifact, loader, renderer);
    case 'draped-textile':
      return buildDrapedTextileModel(artifact, loader, renderer);
    case 'archival-strip':
      return buildArchivalStripModel(artifact, loader, renderer);
    case 'wedding-card':
      return buildWeddingCardModel(artifact, loader, renderer);
    case 'aarthi-plate':
      return buildAarthiPlateModel(artifact, loader, renderer);
    case 'kamatchi-lamp':
      return buildKamatchiLampModel(artifact, loader, renderer);
    case 'rosewater-sprinkler':
      return buildRosewaterSprinklerModel(artifact, loader, renderer);
    case 'kuthuvilakku':
      return buildKuthuvilakkuModel(artifact, loader, renderer);
    case 'grinding-stone':
      return buildGrindingStoneModel(artifact, loader, renderer);
    case 'kalasham-pot':
      return buildKalashamPotModel(artifact, loader, renderer);
    default:
      return buildFramedPhotoModel(artifact, loader, renderer);
  }
}
