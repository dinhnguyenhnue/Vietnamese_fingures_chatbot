// statue3d.js — Procedural 3D Historical Monument & Bronze Statues for 8 Vietnamese Cultural Figures

let cachedEnvMap = null;
let cachedEnvRenderer = null;

/**
 * Generates a procedural warm museum studio environment map so metallic bronze/gold
 * surfaces reflect rich highlights without requiring external HDRI network files.
 */
export function getStatueEnvMap(THREE, renderer) {
  if (cachedEnvMap && cachedEnvRenderer === renderer) return cachedEnvMap;
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x1a0806);

    const addPanel = (color, w, h, pos, look) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
      );
      m.position.copy(pos);
      m.lookAt(look);
      envScene.add(m);
    };

    const origin = new THREE.Vector3(0, 0, 0);
    addPanel(0xfff0c2, 14, 14, new THREE.Vector3(0, 10, 2), origin);     // Warm overhead skylight
    addPanel(0xffcf75, 10, 10, new THREE.Vector3(8, 4, 8), origin);      // Key warm gold light
    addPanel(0xd48a40, 10, 10, new THREE.Vector3(-9, 3, 6), origin);     // Fill copper light
    addPanel(0xffdf9e, 12, 8, new THREE.Vector3(0, 5, -10), origin);     // Strong rim backlight
    addPanel(0x4a2410, 18, 18, new THREE.Vector3(0, -8, 0), origin);     // Warm floor bounce

    cachedEnvMap = pmrem.fromScene(envScene, 0.04).texture;
    cachedEnvRenderer = renderer;
    pmrem.dispose();
    return cachedEnvMap;
  } catch (e) {
    return null;
  }
}

/**
 * Creates a crisp engraved bronze nameplate texture using HTML5 Canvas.
 */
function createPlaqueTexture(THREE, person) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 220;
  const ctx = canvas.getContext('2d');

  // Dark antique bronze background gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 220);
  grad.addColorStop(0, '#2a160b');
  grad.addColorStop(0.5, '#1b0d06');
  grad.addColorStop(1, '#120803');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 220);

  // Double ornate gold border
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, 488, 196);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 22, 468, 176);

  // Corner rivets
  [[28, 28], [484, 28], [28, 192], [484, 192]].forEach(([rx, ry]) => {
    ctx.fillStyle = '#f3d26b';
    ctx.beginPath();
    ctx.arc(rx, ry, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Top label
  ctx.fillStyle = 'rgba(225, 185, 85, 0.85)';
  ctx.font = '600 17px "Inter", "Manrope", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('DANH NHÂN VĂN HÓA', 256, 58);

  // Main Name
  const nameUpper = (person.name || '').toUpperCase();
  ctx.fillStyle = '#ffe28a';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
  ctx.shadowBlur = 6;
  ctx.font = nameUpper.length > 15 ? 'bold 34px Georgia, serif' : 'bold 40px Georgia, serif';
  ctx.fillText(nameUpper, 256, 112);
  ctx.shadowBlur = 0;

  // Divider line
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(120, 132);
  ctx.lineTo(392, 132);
  ctx.stroke();

  // Lifespan & Title
  const sub = [person.lifespan, person.title].filter(Boolean).join('  •  ').toUpperCase();
  ctx.fillStyle = '#e6c365';
  ctx.font = '600 18px "Inter", "Manrope", sans-serif';
  ctx.fillText(sub.slice(0, 42), 256, 166);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds a complete sculpted 3D Monument (Dong Son Lotus Pedestal + Character-Specific Bronze Statue).
 * Total height is ~4.65 Three.js units (y = 0 at base to y ≈ 4.65 at top).
 */
export function createDanhNhanStatue(THREE, person, options = {}) {
  const envMap = options.envMap || null;
  const accentHex = options.accentHex || 0xd4af37;

  const root = new THREE.Group();
  root.name = `statue-${person.id}`;

  // ─── MATERIALS ────────────────────────────────────────────────────────
  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0xc89542,
    emissive: 0x2c1906,
    emissiveIntensity: 0.22,
    metalness: 0.78,
    roughness: 0.28,
    envMap,
    envMapIntensity: 1.35
  });

  const darkBronzeMat = new THREE.MeshStandardMaterial({
    color: 0x8b6023,
    emissive: 0x1c0f04,
    emissiveIntensity: 0.2,
    metalness: 0.82,
    roughness: 0.34,
    envMap,
    envMapIntensity: 1.2
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf4cc5c,
    emissive: 0x453006,
    emissiveIntensity: 0.28,
    metalness: 0.9,
    roughness: 0.18,
    envMap,
    envMapIntensity: 1.5
  });

  const stoneDarkMat = new THREE.MeshStandardMaterial({
    color: 0x221012,
    emissive: 0x090203,
    emissiveIntensity: 0.15,
    metalness: 0.35,
    roughness: 0.42,
    envMap,
    envMapIntensity: 0.7
  });

  const stoneMidMat = new THREE.MeshStandardMaterial({
    color: 0x33181a,
    metalness: 0.28,
    roughness: 0.5,
    envMap,
    envMapIntensity: 0.6
  });

  const scrollMat = new THREE.MeshStandardMaterial({
    color: 0xe6c883,
    emissive: 0x332409,
    emissiveIntensity: 0.2,
    metalness: 0.55,
    roughness: 0.32,
    envMap,
    envMapIntensity: 1.1
  });

  const accentGlowMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.85,
    metalness: 0.8,
    roughness: 0.2
  });

  // ─── 1. MULTI-TIERED DONG SON LOTUS PEDESTAL (y: 0 -> 1.45) ───────────
  const pedestal = new THREE.Group();
  root.add(pedestal);

  // Step 1: Wide octagonal granite base
  const step1 = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.58, 0.22, 8), stoneDarkMat);
  step1.position.y = 0.11;
  step1.castShadow = true;
  step1.receiveShadow = true;
  pedestal.add(step1);

  // Glowing accent trim ring at base
  const baseGlowRing = new THREE.Mesh(new THREE.TorusGeometry(1.46, 0.035, 10, 48), accentGlowMat);
  baseGlowRing.rotation.x = Math.PI / 2;
  baseGlowRing.position.y = 0.22;
  pedestal.add(baseGlowRing);
  root.userData.baseRing = baseGlowRing;

  // Step 2: Sculpted stone plinth
  const step2 = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.34, 0.24, 8), stoneMidMat);
  step2.position.y = 0.34;
  step2.castShadow = true;
  pedestal.add(step2);

  // 16 Sculpted Lotus Petals (Đài sen Đông Sơn) around pedestal waist
  const lotusGroup = new THREE.Group();
  lotusGroup.position.y = 0.47;
  const petalGeo = new THREE.SphereGeometry(0.16, 12, 10);
  petalGeo.scale(0.85, 1.45, 0.35);
  for (let p = 0; p < 16; p++) {
    const ang = (p / 16) * Math.PI * 2;
    const petal = new THREE.Mesh(petalGeo, p % 2 === 0 ? goldMat : darkBronzeMat);
    petal.position.set(Math.sin(ang) * 1.13, 0.04, Math.cos(ang) * 1.13);
    petal.rotation.y = ang;
    petal.rotation.x = 0.38;
    lotusGroup.add(petal);
  }
  pedestal.add(lotusGroup);

  // Central octagonal monument shaft
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 1.06, 0.78, 8), stoneDarkMat);
  column.position.y = 0.86;
  column.castShadow = true;
  pedestal.add(column);

  // Decorative gold bands on shaft
  [0.52, 1.22].forEach((ry, idx) => {
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(idx === 0 ? 1.09 : 1.03, idx === 0 ? 1.09 : 1.03, 0.05, 8),
      goldMat
    );
    band.position.y = ry;
    pedestal.add(band);
  });

  // Top capital cornice
  const capital = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.0, 0.16, 8), stoneMidMat);
  capital.position.y = 1.33;
  capital.castShadow = true;
  pedestal.add(capital);

  const topBronzePlate = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.14, 0.06, 32), darkBronzeMat);
  topBronzePlate.position.y = 1.44;
  pedestal.add(topBronzePlate);

  // Front Engraved Bronze Plaque
  const plaqueGroup = new THREE.Group();
  plaqueGroup.position.set(0, 0.86, 1.03);
  plaqueGroup.rotation.x = -0.1;

  const plaqueBack = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.52, 0.06), goldMat);
  plaqueGroup.add(plaqueBack);

  const plaqueTex = createPlaqueTexture(THREE, person);
  const plaqueFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.12, 0.48),
    new THREE.MeshStandardMaterial({
      map: plaqueTex,
      metalness: 0.45,
      roughness: 0.35,
      emissive: 0xffffff,
      emissiveMap: plaqueTex,
      emissiveIntensity: 0.22
    })
  );
  plaqueFace.position.z = 0.032;
  plaqueGroup.add(plaqueFace);
  pedestal.add(plaqueGroup);

  // ─── 2. SCULPTED BRONZE STATUE FIGURE (y origin at 1.47) ──────────────
  const fig = new THREE.Group();
  fig.position.y = 1.47;
  root.add(fig);
  root.userData.figureGroup = fig;

  // Cast-bronze socle disk directly under statue feet
  const socle = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.86, 0.09, 32), darkBronzeMat);
  socle.position.y = 0.045;
  socle.castShadow = true;
  fig.add(socle);

  const id = person.id || 'chu-van-an';
  const isFemale = id === 'ho-xuan-huong';
  const isModernKaki = id === 'ho-chi-minh';

  // ── A. LOWER & UPPER GARMENT ──────────────────────────────────────────
  if (isModernKaki) {
    // Chủ tịch Hồ Chí Minh: Tailored trousers + sandals + 4-pocket standing-collar Kaki tunic
    [-0.17, 0.17].forEach((lx) => {
      // Shoe / sandal
      const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10), darkBronzeMat);
      shoe.scale.set(0.95, 0.55, 1.65);
      shoe.position.set(lx, 0.12, 0.06);
      fig.add(shoe);

      // Trouser leg with slight natural crease
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.13, 1.02, 16), bronzeMat);
      leg.position.set(lx, 0.64, 0);
      leg.castShadow = true;
      fig.add(leg);
    });

    // Kaki Jacket Torso (Lathe profile)
    const jacketPts = [
      new THREE.Vector2(0.01, 1.06),
      new THREE.Vector2(0.37, 1.08),
      new THREE.Vector2(0.34, 1.38),
      new THREE.Vector2(0.39, 1.78),
      new THREE.Vector2(0.42, 1.98),
      new THREE.Vector2(0.18, 2.08),
      new THREE.Vector2(0.01, 2.09)
    ];
    const jacket = new THREE.Mesh(new THREE.LatheGeometry(jacketPts, 28), bronzeMat);
    jacket.scale.set(1.05, 1, 0.78);
    jacket.castShadow = true;
    fig.add(jacket);

    // Rounded shoulders
    [-0.41, 0.41].forEach((sx) => {
      const sh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 14), bronzeMat);
      sh.position.set(sx, 1.94, 0);
      fig.add(sh);
    });

    // Standing Kaki Collar (cổ đứng)
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.185, 0.12, 24, 1, true), darkBronzeMat);
    collar.position.y = 2.10;
    fig.add(collar);

    // Center placket & 5 gold buttons
    const placket = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.92, 0.03), darkBronzeMat);
    placket.position.set(0, 1.56, 0.285);
    fig.add(placket);
    for (let b = 0; b < 5; b++) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), goldMat);
      btn.position.set(0, 1.94 - b * 0.17, 0.305);
      fig.add(btn);
    }

    // 4 sculpted pockets (2 chest, 2 lower)
    [[-0.17, 1.76, 0.27], [0.17, 1.76, 0.27], [-0.19, 1.30, 0.26], [0.19, 1.30, 0.26]].forEach(([px, py, pz]) => {
      const pkt = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.14, 0.03), darkBronzeMat);
      pkt.position.set(px, py, pz);
      fig.add(pkt);
    });
  } else if (isFemale) {
    // Hồ Xuân Hương: Graceful Áo tứ thân + Váy lĩnh + Yếm đào + Silk sash ribbons
    const skirtPts = [
      new THREE.Vector2(0.01, 0.08),
      new THREE.Vector2(0.56, 0.09),
      new THREE.Vector2(0.50, 0.45),
      new THREE.Vector2(0.40, 0.88),
      new THREE.Vector2(0.27, 1.22),
      new THREE.Vector2(0.33, 1.62),
      new THREE.Vector2(0.34, 1.90),
      new THREE.Vector2(0.15, 2.04),
      new THREE.Vector2(0.01, 2.05)
    ];
    const dress = new THREE.Mesh(new THREE.LatheGeometry(skirtPts, 32), bronzeMat);
    dress.scale.set(1.0, 1, 0.84);
    dress.castShadow = true;
    fig.add(dress);

    // Delicate skirt pleats
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      const pleat = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.055, 1.05, 8), darkBronzeMat);
      pleat.position.set(Math.sin(a) * 0.41, 0.62, Math.cos(a) * 0.34);
      pleat.rotation.z = -Math.sin(a) * 0.16;
      pleat.rotation.x = Math.cos(a) * 0.16;
      fig.add(pleat);
    }

    // Yếm đào diamond bodice & Áo tứ thân crossed lapels
    const yem = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.34), goldMat);
    yem.rotation.z = Math.PI / 4;
    yem.position.set(0, 1.66, 0.275);
    fig.add(yem);

    [-1, 1].forEach((dir) => {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.72, 0.035), darkBronzeMat);
      lapel.position.set(dir * 0.12, 1.62, 0.27);
      lapel.rotation.z = dir * 0.16;
      fig.add(lapel);

      const sh = new THREE.Mesh(new THREE.SphereGeometry(0.135, 14, 12), bronzeMat);
      sh.position.set(dir * 0.34, 1.88, 0);
      fig.add(sh);
    });

    // Cinched silk waist sash (thắt lưng lụa) + 2 long flowing front ribbons
    const waistSash = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.04, 10, 28), goldMat);
    waistSash.rotation.x = Math.PI / 2;
    waistSash.scale.set(1.02, 0.86, 1);
    waistSash.position.y = 1.24;
    fig.add(waistSash);

    [-0.07, 0.07].forEach((rx, idx) => {
      const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.72, 0.025), goldMat);
      ribbon.position.set(rx, 0.86, 0.32 + idx * 0.015);
      ribbon.rotation.x = -0.15;
      ribbon.rotation.z = rx * 0.8;
      fig.add(ribbon);
    });
  } else {
    // Classical Vietnamese Scholar / Mandarin Robe (Áo giao lĩnh / Áo bào / Áo dài ngũ thân)
    const isGrandMandarin = id === 'nguyen-trai' || id === 'le-quy-don' || id === 'chu-van-an';
    const robePts = [
      new THREE.Vector2(0.01, 0.08),
      new THREE.Vector2(isGrandMandarin ? 0.56 : 0.48, 0.09),
      new THREE.Vector2(isGrandMandarin ? 0.50 : 0.43, 0.55),
      new THREE.Vector2(0.39, 1.05),
      new THREE.Vector2(0.35, 1.28),
      new THREE.Vector2(0.42, 1.75),
      new THREE.Vector2(0.44, 1.96),
      new THREE.Vector2(0.18, 2.08),
      new THREE.Vector2(0.01, 2.09)
    ];
    const robe = new THREE.Mesh(new THREE.LatheGeometry(robePts, 32), bronzeMat);
    robe.scale.set(1.04, 1, 0.82);
    robe.castShadow = true;
    fig.add(robe);

    // Sculpted vertical robe folds
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 1.12, 8), darkBronzeMat);
      fold.position.set(Math.sin(a) * 0.42, 0.65, Math.cos(a) * 0.33);
      fold.rotation.z = -Math.sin(a) * 0.14;
      fold.rotation.x = Math.cos(a) * 0.14;
      fig.add(fold);
    }

    // Shoulders
    [-0.42, 0.42].forEach((sx) => {
      const sh = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 14), bronzeMat);
      sh.position.set(sx, 1.92, 0);
      fig.add(sh);
    });

    // Crossed Giao Lĩnh V-collar bands
    [-1, 1].forEach((dir) => {
      const collarBand = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.58, 0.04), goldMat);
      collarBand.position.set(dir * 0.09, 1.80, 0.30);
      collarBand.rotation.z = dir * 0.28;
      collarBand.rotation.x = -0.12;
      fig.add(collarBand);
    });

    // Ceremonial Belt / Sash (Đai ngọc / Đai lụa)
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.365, 0.042, 10, 32), isGrandMandarin ? goldMat : darkBronzeMat);
    belt.rotation.x = Math.PI / 2;
    belt.scale.set(1.05, 0.84, 1);
    belt.position.y = 1.26;
    fig.add(belt);

    if (isGrandMandarin) {
      // Jade belt clasp & Bổ tử (Mandarin chest emblem)
      const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.10, 0.06), goldMat);
      clasp.position.set(0, 1.26, 0.32);
      fig.add(clasp);

      const boTu = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.025), goldMat);
      boTu.position.set(0, 1.62, 0.325);
      fig.add(boTu);

      // Front ceremonial apron panel (蔽膝)
      const apron = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.85, 0.03), darkBronzeMat);
      apron.position.set(0, 0.78, 0.35);
      apron.rotation.x = -0.08;
      fig.add(apron);
    }
  }

  // ── B. SCULPTED HEAD & FACIAL FEATURES ───────────────────────────────
  const headY = isFemale ? 2.34 : 2.38;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.135, 0.22, 16), bronzeMat);
  neck.position.y = headY - 0.22;
  fig.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.y = headY;
  fig.add(headGroup);

  // Cranium & jaw
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 20), bronzeMat);
  skull.scale.set(isFemale ? 0.90 : 0.95, 1.16, 0.98);
  skull.castShadow = true;
  headGroup.add(skull);

  // Jaw / chin contour
  const chin = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 14), bronzeMat);
  chin.scale.set(isFemale ? 0.82 : 0.95, 0.95, 0.9);
  chin.position.set(0, -0.11, 0.06);
  headGroup.add(chin);

  // Brow ridge
  const brow = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.038, 0.08), bronzeMat);
  brow.position.set(0, 0.065, 0.175);
  headGroup.add(brow);

  // Sculpted nose bridge & tip
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.12, 8), bronzeMat);
  nose.position.set(0, 0.0, 0.215);
  nose.rotation.x = 0.22;
  headGroup.add(nose);

  // Ears
  [-0.20, 0.20].forEach((ex) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), bronzeMat);
    ear.scale.set(0.45, 1.15, 0.75);
    ear.position.set(ex * (isFemale ? 0.93 : 1), 0.0, 0.0);
    headGroup.add(ear);
  });

  // Eyes (peacefully closed for Nguyễn Đình Chiểu, sculpted orbs for others)
  [-0.072, 0.072].forEach((ex) => {
    if (id === 'nguyen-dinh-chieu') {
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.014, 0.025), darkBronzeMat);
      lid.position.set(ex, 0.035, 0.195);
      headGroup.add(lid);
    } else {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), darkBronzeMat);
      eye.scale.set(1.2, 0.75, 0.6);
      eye.position.set(ex, 0.035, 0.195);
      headGroup.add(eye);
    }
  });

  // Helper for sculpted beard
  const addBeard = (length, width, mat = darkBronzeMat) => {
    const bMain = new THREE.Mesh(new THREE.ConeGeometry(width, length, 12), mat);
    bMain.rotation.x = Math.PI;
    bMain.scale.set(1, 1, 0.55);
    bMain.position.set(0, -0.15 - length * 0.42, 0.14);
    headGroup.add(bMain);

    // Mustache
    [-1, 1].forEach((dir) => {
      const mus = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.022, 0.09, 8), mat);
      mus.position.set(dir * 0.045, -0.075, 0.205);
      mus.rotation.z = dir * 1.15;
      headGroup.add(mus);
    });
  };

  // ── C. CHARACTER-SPECIFIC HEADGEAR, BEARD & ICONIC PROPS ─────────────
  // Helper to build posed arm + sleeve + hand
  const addArm = ({ side, shoulderRot, forearmRot, wideSleeve = true, propBuilder }) => {
    const dir = side === 'right' ? -1 : 1; // Viewer's left/right vs character's right(-X)/left(+X)
    const shPivot = new THREE.Group();
    shPivot.position.set(dir * (isFemale ? 0.34 : 0.42), isFemale ? 1.86 : 1.92, 0);
    shPivot.rotation.set(shoulderRot[0], shoulderRot[1], shoulderRot[2]);
    fig.add(shPivot);

    const upperLen = 0.38;
    const upperArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, wideSleeve ? 0.135 : 0.08, upperLen, 14),
      bronzeMat
    );
    upperArm.position.y = -upperLen / 2;
    upperArm.castShadow = true;
    shPivot.add(upperArm);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.y = -upperLen;
    elbowPivot.rotation.set(forearmRot[0], forearmRot[1], forearmRot[2]);
    shPivot.add(elbowPivot);

    const foreLen = 0.36;
    const foreArm = new THREE.Mesh(
      new THREE.CylinderGeometry(wideSleeve ? 0.13 : 0.078, wideSleeve ? 0.16 : 0.068, foreLen, 14),
      bronzeMat
    );
    foreArm.position.y = -foreLen / 2;
    foreArm.castShadow = true;
    elbowPivot.add(foreArm);

    if (wideSleeve) {
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.022, 8, 20), goldMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.y = -foreLen + 0.02;
      elbowPivot.add(cuff);
    }

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), bronzeMat);
    hand.scale.set(0.85, 1.15, 0.75);
    hand.position.y = -foreLen - 0.04;
    elbowPivot.add(hand);

    if (propBuilder) {
      const propMount = new THREE.Group();
      propMount.position.copy(hand.position);
      elbowPivot.add(propMount);
      propBuilder(propMount);
    }
  };

  // Helper: Stack of classic Vietnamese woodblock books on plinth
  const addBookStack = (x, z, count = 3) => {
    const stack = new THREE.Group();
    stack.position.set(x, 0.09, z);
    for (let i = 0; i < count; i++) {
      const bk = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.065, 0.24), i % 2 === 0 ? darkBronzeMat : goldMat);
      bk.position.y = i * 0.068 + 0.032;
      bk.rotation.y = (i - 1) * 0.18;
      bk.castShadow = true;
      stack.add(bk);
    }
    fig.add(stack);
  };

  if (id === 'chu-van-an') {
    // 1. CHU VĂN AN: High Tư Nghiệp Scholar Hat + Long 3-strand Sage Beard + Thất Trảm Sớ Scroll + Books
    addBeard(0.48, 0.11, darkBronzeMat);

    // Tall scholar hat (Mũ Tư nghiệp Quốc Tử Giám)
    const hatBase = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.215, 0.12, 24), darkBronzeMat);
    hatBase.position.y = 0.18;
    headGroup.add(hatBase);
    const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.20, 0.24, 16), goldMat);
    hatCrown.position.y = 0.34;
    headGroup.add(hatCrown);
    const hatBadge = new THREE.Mesh(new THREE.OctahedronGeometry(0.045), goldMat);
    hatBadge.position.set(0, 0.22, 0.215);
    headGroup.add(hatBadge);

    // Left hand holds unrolled Thất Trảm Sớ petition scroll
    addArm({
      side: 'left',
      shoulderRot: [-0.45, 0, -0.22],
      forearmRot: [-0.85, -0.25, 0],
      propBuilder: (mount) => {
        const scroll = new THREE.Group();
        scroll.rotation.set(0.3, 0.2, 0.15);
        const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 0.02), scrollMat);
        scroll.add(sheet);
        [-0.21, 0.21].forEach((sy) => {
          const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.34, 12), goldMat);
          rod.rotation.z = Math.PI / 2;
          rod.position.y = sy;
          scroll.add(rod);
        });
        mount.add(scroll);
      }
    });

    // Right hand raised in dignified teaching / upright gesture
    addArm({
      side: 'right',
      shoulderRot: [-0.55, 0, 0.18],
      forearmRot: [-1.05, 0.35, 0]
    });

    addBookStack(-0.46, 0.28, 4);
  } else if (id === 'nguyen-trai') {
    // 2. NGUYỄN TRÃI: Mũ Cánh Chuồn (Dragonfly-wing Mandarin Crown) + Bình Ngô Đại Cáo + Lam Sơn Sword
    addBeard(0.36, 0.105, darkBronzeMat);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.215, 0.13, 24), darkBronzeMat);
    cap.position.y = 0.17;
    headGroup.add(cap);
    const backTier = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.22, 20), goldMat);
    backTier.position.set(0, 0.31, -0.03);
    headGroup.add(backTier);
    // Iconic horizontal Cánh Chuồn wings
    [-0.30, 0.30].forEach((wx) => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.075, 0.02), goldMat);
      wing.position.set(wx, 0.27, -0.05);
      wing.rotation.z = wx > 0 ? 0.08 : -0.08;
      headGroup.add(wing);
    });

    // Right hand raising Bình Ngô Đại Cáo scroll
    addArm({
      side: 'right',
      shoulderRot: [-0.75, 0, 0.25],
      forearmRot: [-0.75, 0.15, 0],
      propBuilder: (mount) => {
        const proclamation = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.52, 16), goldMat);
        proclamation.rotation.z = 0.45;
        mount.add(proclamation);
      }
    });

    // Left hand resting near ceremonial sword hilt
    addArm({
      side: 'left',
      shoulderRot: [-0.20, 0, -0.18],
      forearmRot: [-0.55, -0.2, 0]
    });

    // Ceremonial Lam Sơn Sword at left hip
    const sword = new THREE.Group();
    sword.position.set(0.42, 0.92, 0.12);
    sword.rotation.set(0.38, 0, -0.12);
    const scabbard = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.022, 0.92, 10), darkBronzeMat);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.06), goldMat);
    guard.position.y = 0.46;
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.18, 10), goldMat);
    hilt.position.y = 0.56;
    sword.add(scabbard, guard, hilt);
    fig.add(sword);
  } else if (id === 'le-huu-trac') {
    // 3. LÊ HỮU TRÁC (Hải Thượng Lãn Ông): Hermit Turban + Long Sage Beard + Medicine Gourd (Hồ lô) + Bamboo Staff
    addBeard(0.50, 0.115, bronzeMat);

    // Soft wrapped hermit cloth turban (Khăn vấn)
    const turban = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.065, 12, 24), darkBronzeMat);
    turban.rotation.x = Math.PI / 2 - 0.1;
    turban.position.y = 0.17;
    headGroup.add(turban);
    const topBun = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), bronzeMat);
    topBun.position.set(0, 0.28, -0.02);
    headGroup.add(topBun);

    // Left hand holds iconic double-bulb Medicine Gourd (Bầu Hồ Lô Y Dược)
    addArm({
      side: 'left',
      shoulderRot: [-0.48, 0, -0.2],
      forearmRot: [-0.88, -0.2, 0],
      propBuilder: (mount) => {
        const gourd = new THREE.Group();
        const botBulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 14), goldMat);
        botBulb.position.y = -0.12;
        const topBulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 14), goldMat);
        topBulb.position.y = 0.05;
        const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.08, 10), darkBronzeMat);
        spout.position.y = 0.14;
        gourd.add(botBulb, topBulb, spout);
        mount.add(gourd);
      }
    });

    // Right hand holds tall herbalist Bamboo Staff (Gậy trúc)
    addArm({
      side: 'right',
      shoulderRot: [-0.38, 0, 0.22],
      forearmRot: [-0.62, 0, 0],
      propBuilder: (mount) => {
        const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 2.25, 12), goldMat);
        staff.position.set(-0.04, -0.35, 0.05);
        mount.add(staff);
      }
    });

    addBookStack(0.45, 0.25, 3);
  } else if (id === 'nguyen-du') {
    // 4. NGUYỄN DU: Khăn Đóng Chữ Nhân + Refined Goatee + Calligraphy Brush + Truyện Kiều Book
    addBeard(0.24, 0.075, darkBronzeMat);

    // Multi-layered Khăn đóng chữ Nhân
    for (let r = 0; r < 3; r++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.195 - r * 0.012, 0.036, 10, 28), r === 1 ? goldMat : darkBronzeMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.14 + r * 0.048;
      headGroup.add(ring);
    }

    // Left hand cradling Truyện Kiều (Đoạn Trường Tân Thanh) against heart
    addArm({
      side: 'left',
      shoulderRot: [-0.45, 0, -0.12],
      forearmRot: [-1.15, -0.48, 0],
      wideSleeve: false,
      propBuilder: (mount) => {
        const book = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.055), goldMat);
        book.rotation.set(0.25, -0.3, 0.1);
        mount.add(book);
      }
    });

    // Right hand poised holding poetic Calligraphy Brush (Bút lông)
    addArm({
      side: 'right',
      shoulderRot: [-0.52, 0, 0.18],
      forearmRot: [-1.0, 0.25, 0],
      wideSleeve: false,
      propBuilder: (mount) => {
        const brush = new THREE.Group();
        brush.rotation.set(0.5, 0, -0.35);
        const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 10), darkBronzeMat);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.08, 10), goldMat);
        tip.position.y = 0.21;
        brush.add(handle, tip);
        mount.add(brush);
      }
    });
  } else if (id === 'ho-xuan-huong') {
    // 5. HỒ XUÂN HƯƠNG: Traditional Vấn Tóc Halo + Lotus Hairpin + Folding Fan (Quạt giấy) + Nón Quai Thao
    // Halo hair wrap (Vấn tóc trần)
    const hairHalo = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.052, 12, 28), darkBronzeMat);
    hairHalo.rotation.x = Math.PI / 2 - 0.18;
    hairHalo.position.set(0, 0.15, -0.02);
    headGroup.add(hairHalo);

    const hairCrown = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), darkBronzeMat);
    hairCrown.position.set(0, 0.12, -0.04);
    headGroup.add(hairCrown);

    // Golden lotus hairpin (Trâm cài hoa sen)
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.30, 8), goldMat);
    pin.rotation.z = 1.15;
    pin.position.set(0.12, 0.20, -0.04);
    headGroup.add(pin);
    const pinGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.032), goldMat);
    pinGem.position.set(0.25, 0.26, -0.04);
    headGroup.add(pinGem);

    // Iconic Nón Quai Thao slung gracefully behind her shoulders
    const nonQuaiThao = new THREE.Group();
    nonQuaiThao.position.set(0, 1.72, -0.30);
    nonQuaiThao.rotation.x = Math.PI / 2 - 0.18;
    const flatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.025, 32), goldMat);
    const rimWall = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.46, 0.08, 32, 1, true), darkBronzeMat);
    rimWall.position.y = -0.04;
    nonQuaiThao.add(flatTop, rimWall);
    fig.add(nonQuaiThao);

    // Right hand holding iconic Open Folding Paper Fan (Quạt giấy xòe — "Vịnh cái quạt")
    addArm({
      side: 'right',
      shoulderRot: [-0.52, 0, 0.15],
      forearmRot: [-1.08, 0.38, 0],
      propBuilder: (mount) => {
        const fan = new THREE.Group();
        fan.position.set(0.04, 0.04, 0.06);
        fan.rotation.set(-0.2, 0.25, -0.15);
        for (let f = -4; f <= 4; f++) {
          const rib = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.26, 0.012), f % 2 === 0 ? goldMat : scrollMat);
          rib.rotation.z = f * 0.16;
          rib.position.set(-Math.sin(f * 0.16) * 0.11, Math.cos(f * 0.16) * 0.11, f * 0.002);
          fan.add(rib);
        }
        mount.add(fan);
      }
    });

    // Left hand holding Lưu Hương Ký poetry scroll
    addArm({
      side: 'left',
      shoulderRot: [-0.35, 0, -0.18],
      forearmRot: [-0.75, -0.2, 0],
      propBuilder: (mount) => {
        const poemScroll = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.36, 12), scrollMat);
        poemScroll.rotation.z = 0.65;
        mount.add(poemScroll);
      }
    });
  } else if (id === 'nguyen-dinh-chieu') {
    // 6. NGUYỄN ĐÌNH CHIỂU: Khăn Đóng Nam Bộ + Upright Moral Brush ("Đâm mấy thằng gian") + Lục Vân Tiên
    addBeard(0.28, 0.085, darkBronzeMat);

    // Neat Southern Khăn đóng turban
    for (let r = 0; r < 4; r++) {
      const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.20 - r * 0.012, 0.032, 10, 28), r === 2 ? goldMat : darkBronzeMat);
      wrap.rotation.x = Math.PI / 2;
      wrap.position.y = 0.13 + r * 0.042;
      headGroup.add(wrap);
    }

    // Right hand gripping upright giant Moral Brush ("Đâm mấy thằng gian bút chẳng tà")
    addArm({
      side: 'right',
      shoulderRot: [-0.58, 0, 0.2],
      forearmRot: [-0.88, 0.15, 0],
      wideSleeve: false,
      propBuilder: (mount) => {
        const giantBrush = new THREE.Group();
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.02, 0.68, 12), darkBronzeMat);
        shaft.position.y = 0.15;
        const bristle = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.14, 12), goldMat);
        bristle.position.y = 0.55;
        giantBrush.add(shaft, bristle);
        mount.add(giantBrush);
      }
    });

    // Left hand holding Lục Vân Tiên book
    addArm({
      side: 'left',
      shoulderRot: [-0.42, 0, -0.15],
      forearmRot: [-0.95, -0.3, 0],
      wideSleeve: false,
      propBuilder: (mount) => {
        const lvt = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.32, 0.06), goldMat);
        lvt.rotation.set(0.35, -0.2, 0);
        mount.add(lvt);
      }
    });
  } else if (id === 'ho-chi-minh') {
    // 7. CHỦ TỊCH HỒ CHÍ MINH: Bare High Forehead + Wispy Beard + Iconic Right Arm Raised Waving to the People
    addBeard(0.32, 0.068, bronzeMat);

    // Side & back hair (leaving high noble forehead clear)
    const hairBack = new THREE.Mesh(
      new THREE.SphereGeometry(0.228, 20, 16, 0, Math.PI * 2, 0.15, Math.PI * 0.55),
      darkBronzeMat
    );
    hairBack.rotation.x = -0.45;
    hairBack.position.set(0, 0.04, -0.03);
    headGroup.add(hairBack);

    // Iconic Right Arm raised high waving warmly
    addArm({
      side: 'right',
      shoulderRot: [-2.35, 0, 0.32],
      forearmRot: [-0.38, 0, -0.12],
      wideSleeve: false
    });

    // Left arm relaxed naturally by jacket side
    addArm({
      side: 'left',
      shoulderRot: [-0.14, 0, -0.12],
      forearmRot: [-0.28, -0.1, 0],
      wideSleeve: false
    });
  } else {
    // 8. LÊ QUÝ ĐÔN: Bảng Nhãn Court Hat + Celestial Sphere / Encyclopedic Scroll + Tall Stack of Books
    addBeard(0.34, 0.095, darkBronzeMat);

    const scholarCap = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.215, 0.14, 24), darkBronzeMat);
    scholarCap.position.y = 0.17;
    headGroup.add(scholarCap);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.12), goldMat);
    fin.position.set(0, 0.32, -0.04);
    headGroup.add(fin);
    [-0.25, 0.25].forEach((wx) => {
      const earWing = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.065, 0.02), goldMat);
      earWing.position.set(wx, 0.25, -0.04);
      earWing.rotation.z = wx > 0 ? 0.25 : -0.25;
      headGroup.add(earWing);
    });

    // Left hand holding brass Armillary / Celestial Knowledge Globe (Biểu tượng Bách khoa Bác học)
    addArm({
      side: 'left',
      shoulderRot: [-0.50, 0, -0.2],
      forearmRot: [-0.95, -0.2, 0],
      propBuilder: (mount) => {
        const globe = new THREE.Group();
        globe.position.y = 0.06;
        const core = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 14), bronzeMat);
        const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.014, 8, 28), goldMat);
        const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.014, 8, 28), goldMat);
        r2.rotation.x = Math.PI / 2;
        globe.add(core, r1, r2);
        mount.add(globe);
      }
    });

    // Right hand holding Vân Đài Loại Ngữ scroll
    addArm({
      side: 'right',
      shoulderRot: [-0.45, 0, 0.2],
      forearmRot: [-0.85, 0.2, 0],
      propBuilder: (mount) => {
        const scroll = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 14), scrollMat);
        scroll.rotation.z = 0.5;
        mount.add(scroll);
      }
    });

    addBookStack(-0.46, 0.26, 5);
  }

  // Subtle golden halo ring behind shoulders for monumental presence
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.58, 0.63, 48),
    new THREE.MeshBasicMaterial({
      color: 0xffd978,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide
    })
  );
  halo.position.set(0, headY, -0.24);
  fig.add(halo);
  root.userData.halo = halo;

  return root;
}

// ─── MÔ HÌNH 3D THẬT (GLB / SKETCHFAB) ────────────────────────────────────

const THREE_CDN = 'https://unpkg.com/three@0.165.0/examples/jsm/';
const GLB_TARGET_HEIGHT = 4.2; // chiều cao chuẩn (đơn vị cảnh) để GLB khớp với bệ & camera hiện có
const GLB_MAX_WIDTH = 2.6;     // giới hạn bề ngang để mô hình rộng không tràn khung
let gltfLoaderPromise = null;

function getGLTFLoader() {
  if (!gltfLoaderPromise) {
    gltfLoaderPromise = Promise.all([
      import('three/addons/loaders/GLTFLoader.js'),
      import('three/addons/loaders/DRACOLoader.js'),
      import('three/addons/libs/meshopt_decoder.module.js')
    ]).then(([{ GLTFLoader }, { DRACOLoader }, { MeshoptDecoder }]) => {
      const loader = new GLTFLoader();
      const draco = new DRACOLoader();
      draco.setDecoderPath(THREE_CDN + 'libs/draco/gltf/');
      loader.setDRACOLoader(draco);
      loader.setMeshoptDecoder(MeshoptDecoder);
      return loader;
    });
  }
  return gltfLoaderPromise;
}

/** Có file GLB khai báo cho danh nhân này không. */
export function hasStatueGLB(person) {
  return !!(person && person.model3d && person.model3d.glb);
}

/** Thông tin bản quét Sketchfab (hoặc null). */
export function getSketchfabInfo(person) {
  return (person && person.model3d && person.model3d.sketchfab) || null;
}

/**
 * Tải tượng từ file .glb (nén Draco/Meshopt đều được), chuẩn hóa kích thước,
 * đặt đáy tượng ở y = 0 và căn giữa, để thay thế trực tiếp tượng mô phỏng.
 * Trả về Promise<THREE.Group>; reject nếu không tải được.
 */
export async function loadStatueGLB(THREE, person, { onProgress } = {}) {
  if (!hasStatueGLB(person)) throw new Error('Không có GLB cho ' + (person && person.id));
  const loader = await getGLTFLoader();
  const gltf = await loader.loadAsync(person.model3d.glb, (e) => {
    if (onProgress && e.total) onProgress(e.loaded / e.total);
  });
  const model = gltf.scene;
  model.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });

  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const fit = Math.min(
    GLB_TARGET_HEIGHT / (size.y || 1),
    GLB_MAX_WIDTH / (Math.max(size.x, size.z) || 1)
  );
  model.scale.setScalar(fit);
  box.setFromObject(model);
  const center = box.getCenter(new THREE.Vector3());
  model.position.set(-center.x, -box.min.y, -center.z);

  const root = new THREE.Group();
  root.name = `statue-glb-${person.id}`;
  root.userData.isScan = true;
  root.add(model);
  return root;
}

/** URL nhúng Sketchfab với giao diện tối giản. */
export function sketchfabEmbedUrl(uid) {
  const q = 'autostart=1&preload=1&dnt=1&ui_infos=0&ui_watermark=0&ui_ar=0&ui_help=0' +
    '&ui_settings=0&ui_vr=0&ui_annotations=0&ui_theme=dark&ui_inspector=0';
  return `https://sketchfab.com/models/${encodeURIComponent(uid)}/embed?${q}`;
}

/** Thẻ ghi nguồn bắt buộc khi dùng mô hình của người khác. */
export function sketchfabCreditHTML(sf) {
  const esc = (t) => String(t || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const modelUrl = `https://sketchfab.com/3d-models/${encodeURIComponent(sf.uid)}`;
  return `Mô hình: <a href="${modelUrl}" target="_blank" rel="noopener">${esc(sf.title)}</a>` +
    ` — tác giả <a href="${esc(sf.authorUrl)}" target="_blank" rel="noopener">${esc(sf.author)}</a> (Sketchfab)`;
}

/** Tạo iframe Sketchfab trong container (thay toàn bộ nội dung). */
export function mountSketchfabEmbed(container, sf) {
  container.innerHTML = '';
  const iframe = document.createElement('iframe');
  iframe.src = sketchfabEmbedUrl(sf.uid);
  iframe.title = sf.title;
  iframe.loading = 'lazy';
  iframe.allow = 'autoplay; fullscreen; xr-spatial-tracking';
  iframe.setAttribute('allowfullscreen', '');
  iframe.style.cssText = 'width:100%;height:100%;border:0;display:block;';
  container.appendChild(iframe);
  return iframe;
}

function createLoadingBadge(container) {
  const el = document.createElement('div');
  el.style.cssText = 'position:absolute;left:50%;bottom:14px;transform:translateX(-50%);' +
    'padding:6px 14px;border-radius:999px;background:rgba(0,0,0,.55);color:#ffd978;' +
    'font:600 11px Inter,sans-serif;letter-spacing:.08em;pointer-events:none;';
  el.textContent = 'ĐANG TẢI MÔ HÌNH 3D…';
  container.appendChild(el);
  return el;
}

/**
 * Mounts an interactive 360° 3D Statue Viewer inside any HTML container (used on detail.html).
 */
export function mountStatueViewer({ THREE, OrbitControls, container, person }) {
  if (!container || !person) return null;
  container.innerHTML = '';

  const w = container.clientWidth || 600;
  const h = container.clientHeight || 420;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const envMap = getStatueEnvMap(THREE, renderer);
  if (envMap) scene.environment = envMap;

  const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
  camera.position.set(0, 2.85, 6.8);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 4.2;
  controls.maxDistance = 10.5;
  controls.minPolarAngle = Math.PI / 5;
  controls.maxPolarAngle = Math.PI / 1.85;
  controls.target.set(0, 2.35, 0);
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.1;

  // Lighting
  scene.add(new THREE.AmbientLight(0xffe8c2, 0.9));
  const keyLight = new THREE.DirectionalLight(0xfff1cc, 2.2);
  keyLight.position.set(4, 8, 6);
  keyLight.castShadow = true;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xffb84d, 1.4);
  rimLight.position.set(-5, 5, -5);
  scene.add(rimLight);

  const underGlow = new THREE.PointLight(0xd4af37, 1.6, 8);
  underGlow.position.set(0, 0.8, 2.4);
  scene.add(underGlow);

  // Floor reflection ring
  const floorDisc = new THREE.Mesh(
    new THREE.CircleGeometry(2.4, 64),
    new THREE.MeshStandardMaterial({ color: 0x1a0708, roughness: 0.35, metalness: 0.6 })
  );
  floorDisc.rotation.x = -Math.PI / 2;
  floorDisc.receiveShadow = true;
  scene.add(floorDisc);

  const floorRing = new THREE.Mesh(
    new THREE.RingGeometry(2.15, 2.28, 64),
    new THREE.MeshBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
  );
  floorRing.rotation.x = -Math.PI / 2;
  floorRing.position.y = 0.01;
  scene.add(floorRing);

  // Build statue: tượng mô phỏng hiện ngay, nếu có GLB thì tải rồi thay thế
  let statue = createDanhNhanStatue(THREE, person, { envMap, accentHex: 0xd4af37 });
  scene.add(statue);
  let disposed = false;
  if (hasStatueGLB(person)) {
    if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
    const badge = createLoadingBadge(container);
    loadStatueGLB(THREE, person, {
      onProgress: (f) => { badge.textContent = `ĐANG TẢI MÔ HÌNH 3D… ${Math.round(f * 100)}%`; }
    }).then((glb) => {
      if (disposed) return;
      scene.remove(statue);
      statue = glb;
      scene.add(statue);
      badge.remove();
    }).catch((err) => {
      console.warn('Không tải được GLB, giữ tượng mô phỏng:', err);
      badge.remove();
    });
  }

  // Floating golden dust particles
  const pCount = 45;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 4.2;
    pPos[i * 3 + 1] = Math.random() * 4.8 + 0.2;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 4.2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: 0xffdf80, size: 0.045, transparent: true, opacity: 0.65 })
  );
  scene.add(particles);

  let animId = null;
  const clock = new THREE.Clock();

  function tick() {
    animId = requestAnimationFrame(tick);
    const t = clock.getElapsedTime();
    if (statue.userData.halo) {
      statue.userData.halo.rotation.z = t * 0.25;
    }
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3 + 1] += 0.005;
      if (pPos[i * 3 + 1] > 5.0) pPos[i * 3 + 1] = 0.2;
    }
    pGeo.attributes.position.needsUpdate = true;
    controls.update();
    renderer.render(scene, camera);
  }
  tick();

  const onResize = () => {
    if (!container.clientWidth || !container.clientHeight) return;
    const nw = container.clientWidth;
    const nh = container.clientHeight;
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
    renderer.setSize(nw, nh);
  };
  window.addEventListener('resize', onResize);

  return {
    controls,
    camera,
    resetView() {
      camera.position.set(0, 2.85, 6.8);
      controls.target.set(0, 2.35, 0);
      controls.update();
    },
    toggleAutoRotate() {
      controls.autoRotate = !controls.autoRotate;
      return controls.autoRotate;
    },
    dispose() {
      disposed = true;
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    }
  };
}
