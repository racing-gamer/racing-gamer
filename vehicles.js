import * as THREE from 'three';

export const WHEEL_CATEGORIES = [
  { id: '2w', label: '2-Wheelers', types: ['bicycle', 'motorcycle'] },
  { id: '3w', label: '3-Wheelers', types: ['auto', 'erickshaw'] },
  { id: '4w', label: '4-Wheelers', types: ['car', 'tractor', 'backhoe', 'thela'] },
  { id: 'heavy', label: 'Heavy (6+)', types: ['truck', 'dumper', 'bus'] }
];

export const VEHICLE_TYPES = {
  bicycle: {
    id: 'bicycle',
    label: 'Bicycle',
    horn: 'bell',
    hitW: 0.9,
    hitD: 2.1,
    models: [
      { id: 'bic_1', name: 'Classic Roadster', primary: 0x1e293b, secondary: 0x94a3b8, accent: 0xf59e0b, speed: 34, handling: 94, armor: 22, cost: 0 },
      { id: 'bic_2', name: 'Street BMX', primary: 0xef4444, secondary: 0x111827, accent: 0xfacc15, speed: 40, handling: 98, armor: 26, cost: 150 },
      { id: 'bic_3', name: 'Trail Climber', primary: 0x16a34a, secondary: 0x1f2937, accent: 0x4ade80, speed: 46, handling: 92, armor: 32, cost: 300 },
      { id: 'bic_4', name: 'Aero Sprinter', primary: 0x0284c7, secondary: 0xe2e8f0, accent: 0x38bdf8, speed: 56, handling: 95, armor: 28, cost: 500 },
      { id: 'bic_5', name: 'Neon Pulse Cycle', primary: 0x0f172a, secondary: 0x22d3ee, accent: 0xe879f9, speed: 66, handling: 99, armor: 36, cost: 850, neon: true }
    ]
  },

  motorcycle: {
    id: 'motorcycle',
    label: 'Motorcycle',
    horn: 'bike',
    hitW: 1.0,
    hitD: 2.3,
    models: [
      { id: 'moto_1', name: 'City Commuter', primary: 0x2563eb, secondary: 0x1e293b, accent: 0x93c5fd, speed: 60, handling: 88, armor: 35, cost: 0 },
      { id: 'moto_2', name: 'Highway Cruiser', primary: 0x7f1d1d, secondary: 0xd4d4d8, accent: 0xfbbf24, speed: 68, handling: 82, armor: 44, cost: 250 },
      { id: 'moto_3', name: 'Dirt Scrambler', primary: 0xea580c, secondary: 0x18181b, accent: 0xfde047, speed: 74, handling: 92, armor: 46, cost: 450 },
      { id: 'moto_4', name: 'Apex Superbike', primary: 0x10b981, secondary: 0x0f172a, accent: 0x34d399, speed: 88, handling: 90, armor: 42, cost: 750 },
      { id: 'moto_5', name: 'Cyber Light-Bike', primary: 0x090d1f, secondary: 0x38bdf8, accent: 0xf43f5e, speed: 96, handling: 96, armor: 50, cost: 1200, neon: true }
    ]
  },

  auto: {
    id: 'auto',
    label: 'Auto-Rickshaw',
    horn: 'auto',
    hitW: 1.55,
    hitD: 2.6,
    models: [
      { id: 'auto_1', name: 'Classic Yellow-Black', primary: 0x18181b, secondary: 0xfacc15, accent: 0xfef08a, speed: 54, handling: 84, armor: 48, cost: 0 },
      { id: 'auto_2', name: 'Eco Green Cruiser', primary: 0x15803d, secondary: 0xfacc15, accent: 0x4ade80, speed: 60, handling: 86, armor: 52, cost: 200 },
      { id: 'auto_3', name: 'Festive Express', primary: 0xd97706, secondary: 0xdc2626, accent: 0xfde047, speed: 66, handling: 85, armor: 55, cost: 400 },
      { id: 'auto_4', name: 'Turbo Street Three', primary: 0x0284c7, secondary: 0xf8fafc, accent: 0x38bdf8, speed: 78, handling: 89, armor: 58, cost: 700 },
      { id: 'auto_5', name: 'Neon Cyber Auto', primary: 0x111827, secondary: 0xe879f9, accent: 0x22d3ee, speed: 88, handling: 92, armor: 64, cost: 1100, neon: true }
    ]
  },

  erickshaw: {
    id: 'erickshaw',
    label: 'E-Rickshaw',
    horn: 'erick',
    hitW: 1.55,
    hitD: 2.7,
    models: [
      { id: 'er_1', name: 'Metro Blue', primary: 0x1d4ed8, secondary: 0xf8fafc, accent: 0x60a5fa, speed: 50, handling: 86, armor: 46, cost: 0 },
      { id: 'er_2', name: 'Solar Glide', primary: 0x0d9488, secondary: 0x0f172a, accent: 0x5eead4, speed: 58, handling: 88, armor: 50, cost: 200 },
      { id: 'er_3', name: 'Cargo Volt', primary: 0xb91c1c, secondary: 0xe2e8f0, accent: 0xfca5a5, speed: 62, handling: 82, armor: 60, cost: 380 },
      { id: 'er_4', name: 'VIP Lounge E-Ride', primary: 0x6d28d9, secondary: 0xfef3c7, accent: 0xc084fc, speed: 72, handling: 90, armor: 58, cost: 650 },
      { id: 'er_5', name: 'Hyper-Volt Drift', primary: 0x0f172a, secondary: 0x06b6d4, accent: 0xfacc15, speed: 84, handling: 94, armor: 62, cost: 1000, neon: true }
    ]
  },

  car: {
    id: 'car',
    label: 'Car',
    horn: 'car',
    hitW: 1.8,
    hitD: 3.5,
    models: [
      { id: 'car_1', name: 'Urban Hatch', primary: 0xe2e8f0, secondary: 0x334155, accent: 0x38bdf8, speed: 70, handling: 82, armor: 58, cost: 0 },
      { id: 'car_2', name: 'Executive Sedan', primary: 0x1e3a8a, secondary: 0x0f172a, accent: 0x93c5fd, speed: 78, handling: 80, armor: 64, cost: 300 },
      { id: 'car_3', name: 'Ridge 4x4 SUV', primary: 0x166534, secondary: 0x18181b, accent: 0x86efac, speed: 80, handling: 74, armor: 78, cost: 550 },
      { id: 'car_4', name: 'Apex Drift Coupe', primary: 0xdc2626, secondary: 0x111827, accent: 0xfbbf24, speed: 92, handling: 88, armor: 62, cost: 900 },
      { id: 'car_5', name: 'Photon Hypercar', primary: 0x090d1f, secondary: 0x22d3ee, accent: 0xe879f9, speed: 100, handling: 94, armor: 70, cost: 1500, neon: true }
    ]
  },

  tractor: {
    id: 'tractor',
    label: 'Tractor',
    horn: 'heavy',
    hitW: 1.95,
    hitD: 3.4,
    models: [
      { id: 'tr_1', name: 'Harvest Red', primary: 0xdc2626, secondary: 0x1f2937, accent: 0xfacc15, speed: 52, handling: 68, armor: 82, cost: 0 },
      { id: 'tr_2', name: 'Meadow Green', primary: 0x15803d, secondary: 0xfacc15, accent: 0x4ade80, speed: 58, handling: 70, armor: 85, cost: 250 },
      { id: 'tr_3', name: 'Field Blue', primary: 0x1d4ed8, secondary: 0xe2e8f0, accent: 0x60a5fa, speed: 64, handling: 72, armor: 88, cost: 480 },
      { id: 'tr_4', name: 'Mud Titan', primary: 0xd97706, secondary: 0x111827, accent: 0xfde047, speed: 72, handling: 74, armor: 92, cost: 780 },
      { id: 'tr_5', name: 'Nitro Agro-Mech', primary: 0x0f172a, secondary: 0x22c55e, accent: 0x38bdf8, speed: 84, handling: 78, armor: 96, cost: 1200, neon: true }
    ]
  },

  backhoe: {
    id: 'backhoe',
    label: 'Backhoe Loader',
    horn: 'heavy',
    hitW: 2.05,
    hitD: 3.9,
    models: [
      { id: 'bh_1', name: 'Site Yellow', primary: 0xeab308, secondary: 0x18181b, accent: 0xfef08a, speed: 50, handling: 62, armor: 90, cost: 0 },
      { id: 'bh_2', name: 'Quarry Orange', primary: 0xea580c, secondary: 0x1f2937, accent: 0xfdba74, speed: 56, handling: 65, armor: 92, cost: 300 },
      { id: 'bh_3', name: 'Arctic Plow', primary: 0xf1f5f9, secondary: 0x0284c7, accent: 0x38bdf8, speed: 62, handling: 68, armor: 94, cost: 550 },
      { id: 'bh_4', name: 'Steel Titan', primary: 0x475569, secondary: 0x0f172a, accent: 0xf59e0b, speed: 70, handling: 70, armor: 97, cost: 850 },
      { id: 'bh_5', name: 'Cyber Excavator', primary: 0x090d1f, secondary: 0xfacc15, accent: 0xe879f9, speed: 82, handling: 76, armor: 100, cost: 1350, neon: true }
    ]
  },

  thela: {
    id: 'thela',
    label: 'Push Cart (Thela)',
    horn: 'bell',
    hitW: 1.5,
    hitD: 2.8,
    models: [
      { id: 'th_1', name: 'Classic Timber Cart', primary: 0x92400e, secondary: 0x78350f, accent: 0xfbbf24, speed: 38, handling: 88, armor: 34, cost: 0 },
      { id: 'th_2', name: 'Fresh Fruit Stall', primary: 0xb45309, secondary: 0x16a34a, accent: 0xf97316, speed: 46, handling: 90, armor: 38, cost: 180 },
      { id: 'th_3', name: 'Bazaar Chai Cart', primary: 0x0369a1, secondary: 0xfef3c7, accent: 0x38bdf8, speed: 54, handling: 91, armor: 42, cost: 350 },
      { id: 'th_4', name: 'Iron Hauler', primary: 0x334155, secondary: 0x94a3b8, accent: 0xef4444, speed: 64, handling: 86, armor: 55, cost: 600 },
      { id: 'th_5', name: 'Rocket Neon Thela', primary: 0x111827, secondary: 0xe879f9, accent: 0x22d3ee, speed: 86, handling: 95, armor: 60, cost: 1100, neon: true }
    ]
  },

  truck: {
    id: 'truck',
    label: 'Truck',
    horn: 'airhorn',
    hitW: 2.2,
    hitD: 4.8,
    models: [
      { id: 'tk_1', name: 'Highway Hauler', primary: 0xd97706, secondary: 0xb91c1c, accent: 0xfde047, speed: 64, handling: 60, armor: 88, cost: 0 },
      { id: 'tk_2', name: 'Dairy Tanker', primary: 0xf8fafc, secondary: 0x0284c7, accent: 0x38bdf8, speed: 70, handling: 62, armor: 90, cost: 350 },
      { id: 'tk_3', name: 'Cargo Container', primary: 0x1e40af, secondary: 0x1e293b, accent: 0x93c5fd, speed: 74, handling: 58, armor: 94, cost: 600 },
      { id: 'tk_4', name: 'Convoy Tactical', primary: 0x3f6212, secondary: 0x1a2e05, accent: 0xa3e635, speed: 78, handling: 64, armor: 98, cost: 950 },
      { id: 'tk_5', name: 'Cyber Freightliner', primary: 0x090d1f, secondary: 0x38bdf8, accent: 0xe879f9, speed: 90, handling: 72, armor: 100, cost: 1500, neon: true }
    ]
  },

  dumper: {
    id: 'dumper',
    label: 'Dumper',
    horn: 'airhorn',
    hitW: 2.35,
    hitD: 4.6,
    models: [
      { id: 'dm_1', name: 'Mining Yellow', primary: 0xeab308, secondary: 0x334155, accent: 0xfef08a, speed: 56, handling: 54, armor: 94, cost: 0 },
      { id: 'dm_2', name: 'Quarry Crimson', primary: 0xb91c1c, secondary: 0x1f2937, accent: 0xfca5a5, speed: 62, handling: 56, armor: 96, cost: 350 },
      { id: 'dm_3', name: 'Coal Giant', primary: 0x1e293b, secondary: 0x64748b, accent: 0xf59e0b, speed: 68, handling: 58, armor: 98, cost: 650 },
      { id: 'dm_4', name: 'Armored Bedrock', primary: 0x4d7c0f, secondary: 0x18181b, accent: 0xbef264, speed: 74, handling: 62, armor: 100, cost: 1000 },
      { id: 'dm_5', name: 'Plasma Ore-Rig', primary: 0x090d1f, secondary: 0xf97316, accent: 0x22d3ee, speed: 86, handling: 68, armor: 100, cost: 1550, neon: true }
    ]
  },

  bus: {
    id: 'bus',
    label: 'Bus',
    horn: 'airhorn',
    hitW: 2.25,
    hitD: 5.2,
    models: [
      { id: 'bs_1', name: 'City Metro Bus', primary: 0x0284c7, secondary: 0xf8fafc, accent: 0x38bdf8, speed: 64, handling: 58, armor: 86, cost: 0 },
      { id: 'bs_2', name: 'School Express', primary: 0xfacc15, secondary: 0x18181b, accent: 0xfef08a, speed: 68, handling: 62, armor: 88, cost: 300 },
      { id: 'bs_3', name: 'Highway Sleeper', primary: 0xbe123c, secondary: 0xf1f5f9, accent: 0xfda4af, speed: 76, handling: 60, armor: 90, cost: 600 },
      { id: 'bs_4', name: 'Royal Double-Deck', primary: 0xdc2626, secondary: 0xfef3c7, accent: 0xfbbf24, speed: 80, handling: 56, armor: 94, cost: 950 },
      { id: 'bs_5', name: 'Bullet Cyber Coach', primary: 0x090d1f, secondary: 0xe879f9, accent: 0x22d3ee, speed: 92, handling: 70, armor: 98, cost: 1500, neon: true }
    ]
  }
};

// Helper: add a rotating wheel
function addWheel(group, wheels, x, y, z, radius, width, isNeon) {
  const geo = new THREE.CylinderGeometry(radius, radius, width, 14);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.7,
    emissive: isNeon ? 0x06b6d4 : 0x000000,
    emissiveIntensity: isNeon ? 0.55 : 0
  });
  const w = new THREE.Mesh(geo, mat);
  w.rotation.z = Math.PI / 2;
  w.position.set(x, y, z);
  group.add(w);
  wheels.push(w);
}

// Helper: add box part
function addBox(group, w, h, d, x, y, z, mat) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  group.add(m);
  return m;
}

export function buildVehicleMesh(typeId, model) {
  const group = new THREE.Group();
  const wheels = [];
  const isNeon = Boolean(model.neon);

  const primaryMat = new THREE.MeshStandardMaterial({
    color: model.primary,
    metalness: isNeon ? 0.8 : 0.45,
    roughness: isNeon ? 0.2 : 0.4
  });
  const secondaryMat = new THREE.MeshStandardMaterial({
    color: model.secondary,
    metalness: 0.35,
    roughness: 0.45,
    emissive: isNeon ? model.secondary : 0x000000,
    emissiveIntensity: isNeon ? 0.45 : 0
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: model.accent,
    emissive: model.accent,
    emissiveIntensity: isNeon ? 1.1 : 0.25
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    metalness: 0.9,
    roughness: 0.1,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });

  let flameZ = 1.9;
  let flameSpacing = 0.42;

  switch (typeId) {
    case 'bicycle': {
      addWheel(group, wheels, 0, 0.42, -0.82, 0.42, 0.12, isNeon);
      addWheel(group, wheels, 0, 0.42, 0.82, 0.42, 0.12, isNeon);
      addBox(group, 0.12, 0.12, 1.55, 0, 0.65, 0, primaryMat);
      addBox(group, 0.12, 0.72, 0.12, 0, 0.85, -0.68, secondaryMat);
      addBox(group, 0.75, 0.08, 0.1, 0, 1.2, -0.68, accentMat); // handlebars
      addBox(group, 0.26, 0.1, 0.36, 0, 0.98, 0.25, darkMat); // seat
      // Stylized rider silhouette
      addBox(group, 0.42, 0.58, 0.3, 0, 1.38, 0.05, primaryMat);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), accentMat);
      head.position.set(0, 1.82, -0.05);
      group.add(head);
      flameZ = 1.35;
      flameSpacing = 0.15;
      break;
    }

    case 'motorcycle': {
      addWheel(group, wheels, 0, 0.4, -0.95, 0.4, 0.24, isNeon);
      addWheel(group, wheels, 0, 0.4, 0.95, 0.4, 0.26, isNeon);
      addBox(group, 0.46, 0.52, 1.65, 0, 0.68, 0, primaryMat);
      addBox(group, 0.38, 0.35, 0.7, 0, 0.98, -0.58, secondaryMat); // fairing
      addBox(group, 0.85, 0.09, 0.12, 0, 1.15, -0.55, darkMat); // handlebars
      addBox(group, 0.34, 0.16, 0.65, 0, 0.94, 0.32, darkMat); // seat
      addBox(group, 0.46, 0.56, 0.34, 0, 1.35, 0.12, secondaryMat); // rider torso
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 12), accentMat);
      helmet.position.set(0, 1.78, 0.0);
      group.add(helmet);
      flameZ = 1.55;
      flameSpacing = 0.2;
      break;
    }

    case 'auto': {
      addWheel(group, wheels, 0, 0.32, -1.05, 0.32, 0.24, isNeon);
      addWheel(group, wheels, -0.68, 0.32, 0.85, 0.32, 0.24, isNeon);
      addWheel(group, wheels, 0.68, 0.32, 0.85, 0.32, 0.24, isNeon);
      addBox(group, 1.45, 0.55, 2.35, 0, 0.58, 0.05, primaryMat);
      addBox(group, 1.48, 0.18, 2.25, 0, 1.65, 0.1, secondaryMat); // canopy roof
      addBox(group, 1.3, 0.78, 0.1, 0, 1.22, -0.82, glassMat); // windshield
      addBox(group, 0.1, 0.85, 0.1, -0.65, 1.22, 1.05, secondaryMat);
      addBox(group, 0.1, 0.85, 0.1, 0.65, 1.22, 1.05, secondaryMat);
      addBox(group, 0.45, 0.22, 0.15, 0, 0.68, -1.18, accentMat); // headlight
      flameZ = 1.6;
      break;
    }

    case 'erickshaw': {
      addWheel(group, wheels, 0, 0.32, -1.1, 0.32, 0.22, isNeon);
      addWheel(group, wheels, -0.68, 0.32, 0.92, 0.32, 0.22, isNeon);
      addWheel(group, wheels, 0.68, 0.32, 0.92, 0.32, 0.22, isNeon);
      addBox(group, 1.42, 0.48, 2.45, 0, 0.54, 0.05, primaryMat);
      addBox(group, 1.46, 0.14, 2.48, 0, 1.72, 0.05, secondaryMat); // flat roof
      addBox(group, 1.28, 0.72, 0.08, 0, 1.25, -0.95, glassMat);
      // 4 slim corner pillars
      addBox(group, 0.08, 0.95, 0.08, -0.66, 1.22, -0.95, accentMat);
      addBox(group, 0.08, 0.95, 0.08, 0.66, 1.22, -0.95, accentMat);
      addBox(group, 0.08, 0.95, 0.08, -0.66, 1.22, 1.15, accentMat);
      addBox(group, 0.08, 0.95, 0.08, 0.66, 1.22, 1.15, accentMat);
      flameZ = 1.65;
      break;
    }

    case 'car': {
      [[-0.9, 0.36, -1.05], [0.9, 0.36, -1.05], [-0.9, 0.36, 1.1], [0.9, 0.36, 1.1]].forEach(([x, y, z]) => {
        addWheel(group, wheels, x, y, z, 0.36, 0.28, isNeon);
      });
      addBox(group, 1.75, 0.55, 3.45, 0, 0.52, 0, primaryMat);
      addBox(group, 1.35, 0.48, 1.75, 0, 1.0, 0.1, glassMat);
      addBox(group, 1.82, 0.1, 0.36, 0, 0.98, 1.5, secondaryMat); // spoiler
      addBox(group, 1.65, 0.14, 0.12, 0, 0.55, -1.73, accentMat); // headlights
      flameZ = 2.15;
      break;
    }

    case 'tractor': {
      addWheel(group, wheels, -0.82, 0.42, -1.15, 0.42, 0.32, isNeon);
      addWheel(group, wheels, 0.82, 0.42, -1.15, 0.42, 0.32, isNeon);
      addWheel(group, wheels, -0.95, 0.72, 0.85, 0.72, 0.46, isNeon); // big rear wheels
      addWheel(group, wheels, 0.95, 0.72, 0.85, 0.72, 0.46, isNeon);
      addBox(group, 1.15, 0.82, 1.95, 0, 0.95, -0.45, primaryMat); // engine hood
      addBox(group, 1.35, 1.05, 1.15, 0, 1.48, 0.78, glassMat); // cab
      addBox(group, 1.45, 0.14, 1.25, 0, 2.04, 0.78, secondaryMat); // roof
      addBox(group, 0.14, 0.9, 0.14, 0.48, 1.65, -0.9, darkMat); // exhaust stack
      flameZ = 1.9;
      break;
    }

    case 'backhoe': {
      addWheel(group, wheels, -0.92, 0.48, -1.1, 0.48, 0.38, isNeon);
      addWheel(group, wheels, 0.92, 0.48, -1.1, 0.48, 0.38, isNeon);
      addWheel(group, wheels, -0.98, 0.68, 0.95, 0.68, 0.44, isNeon);
      addWheel(group, wheels, 0.98, 0.68, 0.95, 0.68, 0.44, isNeon);
      addBox(group, 1.55, 0.75, 2.4, 0, 0.92, 0, primaryMat);
      addBox(group, 1.38, 1.05, 1.25, 0, 1.72, 0.25, glassMat);
      addBox(group, 1.48, 0.14, 1.35, 0, 2.28, 0.25, primaryMat);
      // Front loader bucket
      addBox(group, 1.95, 0.62, 0.68, 0, 0.55, -1.85, secondaryMat);
      // Rear folded backhoe arm
      addBox(group, 0.26, 1.2, 0.26, 0, 1.45, 1.55, secondaryMat);
      addBox(group, 0.55, 0.45, 0.45, 0, 0.95, 1.85, accentMat);
      flameZ = 2.1;
      break;
    }

    case 'thela': {
      [[-0.72, 0.34, -0.85], [0.72, 0.34, -0.85], [-0.72, 0.34, 0.85], [0.72, 0.34, 0.85]].forEach(([x, y, z]) => {
        addWheel(group, wheels, x, y, z, 0.34, 0.14, isNeon);
      });
      addBox(group, 1.45, 0.22, 2.45, 0, 0.74, 0, primaryMat); // wooden flatbed
      addBox(group, 1.48, 0.28, 0.12, 0, 0.96, -1.18, secondaryMat);
      addBox(group, 1.48, 0.28, 0.12, 0, 0.96, 1.18, secondaryMat);
      // Colorful crates/cargo on cart
      addBox(group, 0.55, 0.42, 0.65, -0.35, 1.05, -0.35, accentMat);
      addBox(group, 0.55, 0.38, 0.65, 0.35, 1.03, 0.25, secondaryMat);
      addBox(group, 0.5, 0.34, 0.5, -0.25, 1.0, 0.55, glassMat);
      // Push handles at rear
      addBox(group, 0.1, 0.1, 0.65, -0.58, 0.85, 1.5, darkMat);
      addBox(group, 0.1, 0.1, 0.65, 0.58, 0.85, 1.5, darkMat);
      flameZ = 1.85;
      break;
    }

    case 'truck': {
      [[-1.02, 0.46, -1.55], [1.02, 0.46, -1.55], [-1.02, 0.46, 0.75], [1.02, 0.46, 0.75], [-1.02, 0.46, 1.75], [1.02, 0.46, 1.75]].forEach(([x, y, z]) => {
        addWheel(group, wheels, x, y, z, 0.46, 0.36, isNeon);
      });
      addBox(group, 2.0, 1.45, 1.45, 0, 1.25, -1.45, primaryMat); // cabin
      addBox(group, 1.85, 0.62, 0.12, 0, 1.48, -2.18, glassMat); // windshield
      addBox(group, 2.1, 1.85, 3.1, 0, 1.48, 0.88, secondaryMat); // cargo box
      addBox(group, 2.14, 0.2, 3.14, 0, 2.42, 0.88, accentMat); // top trim
      flameZ = 2.8;
      flameSpacing = 0.62;
      break;
    }

    case 'dumper': {
      [[-1.12, 0.56, -1.45], [1.12, 0.56, -1.45], [-1.12, 0.56, 0.65], [1.12, 0.56, 0.65], [-1.12, 0.56, 1.7], [1.12, 0.56, 1.7]].forEach(([x, y, z]) => {
        addWheel(group, wheels, x, y, z, 0.56, 0.44, isNeon);
      });
      addBox(group, 2.1, 1.35, 1.35, 0, 1.32, -1.45, primaryMat);
      addBox(group, 1.9, 0.58, 0.12, 0, 1.55, -2.14, glassMat);
      // Heavy angled dump bed
      addBox(group, 2.25, 1.35, 3.0, 0, 1.45, 0.82, secondaryMat);
      addBox(group, 2.3, 0.22, 0.8, 0, 2.22, -0.55, primaryMat); // visor
      flameZ = 2.75;
      flameSpacing = 0.65;
      break;
    }

    case 'bus': {
      [[-1.05, 0.45, -1.75], [1.05, 0.45, -1.75], [-1.05, 0.45, 1.05], [1.05, 0.45, 1.05], [-1.05, 0.45, 1.95], [1.05, 0.45, 1.95]].forEach(([x, y, z]) => {
        addWheel(group, wheels, x, y, z, 0.45, 0.34, isNeon);
      });
      addBox(group, 2.12, 2.05, 4.95, 0, 1.48, 0, primaryMat);
      addBox(group, 2.16, 0.68, 4.65, 0, 1.75, -0.05, glassMat); // wraparound windows
      addBox(group, 2.18, 0.22, 5.0, 0, 0.92, 0, secondaryMat); // side stripe
      addBox(group, 1.85, 0.16, 0.12, 0, 0.72, -2.49, accentMat); // headlights
      flameZ = 2.9;
      flameSpacing = 0.65;
      break;
    }
  }

  // Dual Nitro Thruster Flames
  const flameGeo = new THREE.ConeGeometry(0.22, 1.25, 8);
  flameGeo.rotateX(Math.PI / 2);
  const flameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 });
  const flameL = new THREE.Mesh(flameGeo, flameMat);
  flameL.position.set(-flameSpacing, 0.48, flameZ);
  const flameR = new THREE.Mesh(flameGeo, flameMat);
  flameR.position.set(flameSpacing, 0.48, flameZ);
  group.add(flameL, flameR);

  group.userData = {
    wheels,
    flameL,
    flameR,
    flameMat,
    hitW: VEHICLE_TYPES[typeId].hitW,
    hitD: VEHICLE_TYPES[typeId].hitD
  };

  return group;
}

// Lightweight rival traffic car generator
export function createTrafficMesh(isCyber) {
  const group = new THREE.Group();
  const colors = isCyber ? [0xf97316, 0xe879f9, 0x06b6d4] : [0xdc2626, 0x2563eb, 0xeab308, 0x16a34a, 0x475569];
  const color = colors[Math.floor(Math.random() * colors.length)];

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.72, 3.3),
    new THREE.MeshStandardMaterial({
      color,
      metalness: 0.45,
      roughness: 0.4,
      emissive: isCyber ? color : 0x000000,
      emissiveIntensity: isCyber ? 0.35 : 0
    })
  );
  body.position.y = 0.58;

  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.5, 1.65),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.8 })
  );
  cabin.position.set(0, 1.12, 0.15);

  const tail = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.16, 0.12),
    new THREE.MeshBasicMaterial({ color: 0xff2a55 })
  );
  tail.position.set(0, 0.65, 1.66);

  group.add(body, cabin, tail);
  return group;
}
