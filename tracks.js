import * as THREE from 'three';

export const BIOMES = [
  {
    id: 'plains',
    label: 'Plains',
    sky: 0x38bdf8,
    fog: 0x7dd3fc,
    fogDensity: 0.0065,
    ground: 0x22c55e,
    roadBase: '#334155',
    border: '#f8fafc',
    dash: '#facc15',
    ambient: 0xffffff,
    sunColor: 0xfef08a,
    isCyber: false
  },
  {
    id: 'mountain',
    label: 'Mountains',
    sky: 0x64748b,
    fog: 0x94a3b8,
    fogDensity: 0.0095,
    ground: 0x3f6212,
    roadBase: '#1e293b',
    border: '#f59e0b',
    dash: '#f8fafc',
    ambient: 0xe2e8f0,
    sunColor: 0xfde68a,
    isCyber: false
  },
  {
    id: 'bridge',
    label: 'Bridges',
    sky: 0x0284c7,
    fog: 0x38bdf8,
    fogDensity: 0.007,
    ground: 0x0369a1, // river water below
    roadBase: '#334155',
    border: '#cbd5e1',
    dash: '#ffffff',
    ambient: 0xf0f9ff,
    sunColor: 0xfbbf24,
    isCyber: false
  },
  {
    id: 'street',
    label: 'Local Street',
    sky: 0xfb923c,
    fog: 0xfdba74,
    fogDensity: 0.0085,
    ground: 0x78716c,
    roadBase: '#292524',
    border: '#fde047',
    dash: '#f8fafc',
    ambient: 0xffedd5,
    sunColor: 0xf97316,
    isCyber: false
  },
  {
    id: 'city',
    label: 'High-Tech City',
    sky: 0x0f172a,
    fog: 0x1e293b,
    fogDensity: 0.0095,
    ground: 0x0f172a,
    roadBase: '#111827',
    border: '#38bdf8',
    dash: '#94a3b8',
    ambient: 0x93c5fd,
    sunColor: 0x38bdf8,
    isCyber: false
  },
  {
    id: 'cyber',
    label: 'Cyber Road',
    sky: 0x050514,
    fog: 0x090620,
    fogDensity: 0.011,
    ground: 0x050514,
    roadBase: '#090b1e',
    border: '#22d3ee',
    dash: '#e879f9',
    ambient: 0x8899ff,
    sunColor: 0xf43f5e,
    isCyber: true
  }
];

export const DIFFICULTIES = [
  { id: 'easy', label: 'Easy', css: 'mode-easy', speedMult: 0.82, shields: 4, spawnBase: 0.98, coinMult: 1.0 },
  { id: 'moderate', label: 'Moderate', css: 'mode-moderate', speedMult: 1.0, shields: 3, spawnBase: 0.76, coinMult: 1.5 },
  { id: 'hard', label: 'Hard', css: 'mode-hard', speedMult: 1.24, shields: 2, spawnBase: 0.56, coinMult: 2.2 }
];

export const ROAD_WIDTH = 12;

function createRoadTexture(biome) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = biome.roadBase;
  ctx.fillRect(0, 0, 512, 512);

  if (biome.isCyber) {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 512; i += 64) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }
  }

  // Outer road borders
  ctx.fillStyle = biome.border;
  ctx.fillRect(10, 0, 12, 512);
  ctx.fillRect(490, 0, 12, 512);

  // Dashed lane lines (3 lanes)
  ctx.fillStyle = biome.dash;
  for (let y = 0; y < 512; y += 128) {
    ctx.fillRect(170, y + 18, 8, 68);
    ctx.fillRect(334, y + 18, 8, 68);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 22);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class TrackManager {
  constructor(scene) {
    this.scene = scene;
    this.propsGroup = new THREE.Group();
    this.scene.add(this.propsGroup);
    this.props = [];
    this.currentBiome = BIOMES[0];

    // Lighting
    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    this.scene.add(this.ambientLight);

    this.dirLight = new THREE.DirectionalLight(0xffffff, 1.3);
    this.dirLight.position.set(12, 24, 12);
    this.scene.add(this.dirLight);

    // Road mesh
    this.roadMat = new THREE.MeshStandardMaterial({ roughness: 0.65, metalness: 0.2 });
    this.road = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_WIDTH, 240), this.roadMat);
    this.road.rotation.x = -Math.PI / 2;
    this.road.position.z = -95;
    this.scene.add(this.road);

    // Surrounding ground / water
    this.groundMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.9 });
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(320, 280), this.groundMat);
    this.ground.rotation.x = -Math.PI / 2;
    this.ground.position.set(0, -0.08, -95);
    this.scene.add(this.ground);

    // Cyber wireframe grid (visible only in Cyber Road)
    this.cyberGrid = new THREE.GridHelper(260, 52, 0xe879f9, 0x1e1b4b);
    this.cyberGrid.position.set(0, -0.04, -90);
    this.scene.add(this.cyberGrid);

    // Horizon Sun
    this.sunMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, fog: false });
    this.sun = new THREE.Mesh(new THREE.CircleGeometry(22, 32), this.sunMat);
    this.sun.position.set(0, 24, -195);
    this.scene.add(this.sun);

    this.applyBiome(BIOMES[0].id);
  }

  applyBiome(biomeId) {
    const biome = BIOMES.find(b => b.id === biomeId) || BIOMES[0];
    this.currentBiome = biome;

    this.scene.background = new THREE.Color(biome.sky);
    this.scene.fog = new THREE.FogExp2(biome.fog, biome.fogDensity);

    this.ambientLight.color.setHex(biome.ambient);
    this.sunMat.color.setHex(biome.sunColor);

    this.groundMat.color.setHex(biome.ground);
    this.ground.position.y = biome.id === 'bridge' ? -3.2 : -0.08;
    this.cyberGrid.visible = biome.isCyber;

    if (this.roadTex) this.roadTex.dispose();
    this.roadTex = createRoadTexture(biome);
    this.roadMat.map = this.roadTex;
    this.roadMat.needsUpdate = true;

    this.rebuildProps(biome);
  }

  rebuildProps(biome) {
    while (this.propsGroup.children.length > 0) {
      this.propsGroup.remove(this.propsGroup.children[0]);
    }
    this.props = [];

    for (let i = 0; i < 20; i++) {
      const z = -i * 12;
      const leftProp = this.createSideProp(biome, -1);
      leftProp.position.z = z;
      const rightProp = this.createSideProp(biome, 1);
      rightProp.position.z = z;

      this.propsGroup.add(leftProp, rightProp);
      this.props.push(leftProp, rightProp);
    }
  }

  createSideProp(biome, side) {
    const g = new THREE.Group();
    const xBase = side * (ROAD_WIDTH / 2 + 2.4);

    if (biome.id === 'plains') {
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.35, 2.2, 8),
        new THREE.MeshStandardMaterial({ color: 0x78350f })
      );
      trunk.position.set(xBase + side * 1.5, 1.1, 0);
      const foliage = new THREE.Mesh(
        new THREE.ConeGeometry(1.6, 3.8, 8),
        new THREE.MeshStandardMaterial({ color: 0x15803d })
      );
      foliage.position.set(xBase + side * 1.5, 3.6, 0);
      g.add(trunk, foliage);
    } else if (biome.id === 'mountain') {
      const rock = new THREE.Mesh(
        new THREE.ConeGeometry(4.5, 10 + Math.random() * 6, 6),
        new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 })
      );
      rock.position.set(xBase + side * 4.5, 4.5, 0);
      const pine = new THREE.Mesh(
        new THREE.ConeGeometry(1.3, 4.0, 7),
        new THREE.MeshStandardMaterial({ color: 0x14532d })
      );
      pine.position.set(xBase + side * 0.4, 2.0, 0);
      g.add(rock, pine);
    } else if (biome.id === 'bridge') {
      const pillar = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 8.5, 0.6),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.5 })
      );
      pillar.position.set(side * (ROAD_WIDTH / 2 + 0.6), 2.5, 0);
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 1.1, 12),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8 })
      );
      rail.position.set(side * (ROAD_WIDTH / 2 + 0.4), 0.55, 0);
      g.add(pillar, rail);
    } else if (biome.id === 'street') {
      const shopColors = [0xf59e0b, 0x0ea5e9, 0xec4899, 0x10b981, 0xeab308];
      const h = 4 + Math.random() * 3.5;
      const shop = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, h, 7.5),
        new THREE.MeshStandardMaterial({ color: shopColors[Math.floor(Math.random() * shopColors.length)] })
      );
      shop.position.set(xBase + side * 2.2, h / 2, 0);
      const awning = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.3, 7.5),
        new THREE.MeshStandardMaterial({ color: 0xfef08a })
      );
      awning.position.set(xBase - side * 0.2, 2.6, 0);
      g.add(shop, awning);
    } else if (biome.id === 'city') {
      const h = 10 + Math.random() * 14;
      const tower = new THREE.Mesh(
        new THREE.BoxGeometry(4.5, h, 6.5),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.25 })
      );
      tower.position.set(xBase + side * 3.2, h / 2, 0);
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, h * 0.85, 0.4),
        new THREE.MeshBasicMaterial({ color: side < 0 ? 0x38bdf8 : 0xfbbf24 })
      );
      strip.position.set(xBase + side * 0.9, h / 2, 0);
      g.add(tower, strip);
    } else {
      // Cyber Road neon pylons
      const pylon = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 5.5, 0.45),
        new THREE.MeshStandardMaterial({
          color: side < 0 ? 0x06b6d4 : 0xe879f9,
          emissive: side < 0 ? 0x06b6d4 : 0xe879f9,
          emissiveIntensity: 1.4
        })
      );
      pylon.position.set(side * (ROAD_WIDTH / 2 + 1.2), 2.75, 0);
      g.add(pylon);
    }

    return g;
  }

  update(dt, speed) {
    if (this.roadTex) {
      this.roadTex.offset.y -= dt * speed * 0.088;
    }
    for (const p of this.props) {
      p.position.z += speed * dt;
      if (p.position.z > 14) p.position.z -= 240;
    }
  }
}
