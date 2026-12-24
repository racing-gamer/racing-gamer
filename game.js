import * as THREE from 'three';
import { WHEEL_CATEGORIES, VEHICLE_TYPES, buildVehicleMesh, createTrafficMesh } from './vehicles.js';
import { BIOMES, DIFFICULTIES, TrackManager } from './tracks.js';

// ---------- DOM REFERENCES ----------
const container = document.getElementById('game-container');
const homeScreen = document.getElementById('home-screen');
const coinDisplay = document.getElementById('coin-display');
const categoryTabs = document.getElementById('category-tabs');
const vehicleTabs = document.getElementById('vehicle-tabs');
const modelList = document.getElementById('model-list');
const statSpeed = document.getElementById('stat-speed');
const statHandling = document.getElementById('stat-handling');
const statArmor = document.getElementById('stat-armor');
const biomeList = document.getElementById('biome-list');
const modeList = document.getElementById('mode-list');
const btnAction = document.getElementById('btn-action');

const hud = document.getElementById('hud');
const scoreEl = document.getElementById('score-val');
const runCoinsEl = document.getElementById('run-coins');
const bestEl = document.getElementById('best-val');
const speedEl = document.getElementById('speed-val');
const shieldsWrap = document.getElementById('shields-wrap');
const btnSound = document.getElementById('btn-sound');
const btnPause = document.getElementById('btn-pause');

const nitroWrap = document.getElementById('nitro-wrap');
const nitroFill = document.getElementById('nitro-fill');
const nitroText = document.getElementById('nitro-text');
const controls = document.getElementById('controls');
const btnLeft = document.getElementById('btn-left');
const btnRight = document.getElementById('btn-right');
const btnHorn = document.getElementById('btn-horn');
const btnNitro = document.getElementById('btn-nitro');

const popupEl = document.getElementById('popup');
const damageFlash = document.getElementById('damage-flash');
const gameoverOverlay = document.getElementById('gameover-overlay');
const gameoverMsg = document.getElementById('gameover-msg');
const finalScoreEl = document.getElementById('final-score');
const finalBestEl = document.getElementById('final-best');
const finalCoinsEl = document.getElementById('final-coins');
const btnGarage = document.getElementById('btn-garage');
const btnRestart = document.getElementById('btn-restart');

// ---------- SAVE DATA (LOCALSTORAGE) ----------
const STORAGE_KEY = 'wheelRush3D_save_v1';
function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { coins: 500, bestScore: 0, unlocked: [] };
}

const save = loadSave();
function persistSave() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch (e) {}
}

function isModelUnlocked(model) {
  return model.cost === 0 || save.unlocked.includes(model.id);
}

// ---------- WEB AUDIO ENGINE (ZERO EXTERNAL FILES) ----------
class AudioSystem {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.engineOsc = null;
    this.engineGain = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.engineOsc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      this.engineGain = this.ctx.createGain();

      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.value = 60;
      filter.type = 'lowpass';
      filter.frequency.value = 240;
      this.engineGain.gain.value = 0;

      this.engineOsc.connect(filter);
      filter.connect(this.engineGain);
      this.engineGain.connect(this.ctx.destination);
      this.engineOsc.start();
    } catch (e) {
      this.ctx = null;
    }
  }

  updateEngine(speedRatio, isNitro, active) {
    if (!this.ctx || !this.engineGain) return;
    const targetGain = (!active || this.muted) ? 0 : (isNitro ? 0.075 : 0.04);
    const targetFreq = 52 + speedRatio * 95 + (isNitro ? 50 : 0);
    const now = this.ctx.currentTime;
    this.engineGain.gain.setTargetAtTime(targetGain, now, 0.08);
    this.engineOsc.frequency.setTargetAtTime(targetFreq, now, 0.08);
  }

  tone(f1, f2, dur, type = 'sine', vol = 0.14) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(25, f2), now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  playHorn(hornType) {
    this.init();
    if (this.muted) return;
    if (hornType === 'bell') {
      this.tone(1650, 1600, 0.14, 'sine', 0.16);
      setTimeout(() => this.tone(1950, 1880, 0.18, 'sine', 0.14), 110);
    } else if (hornType === 'bike' || hornType === 'erick') {
      this.tone(620, 620, 0.18, 'square', 0.11);
    } else if (hornType === 'auto') {
      this.tone(440, 460, 0.14, 'sawtooth', 0.13);
      setTimeout(() => this.tone(440, 460, 0.14, 'sawtooth', 0.13), 160);
    } else if (hornType === 'car') {
      this.tone(360, 360, 0.25, 'sawtooth', 0.12);
      this.tone(450, 450, 0.25, 'sawtooth', 0.1);
    } else if (hornType === 'heavy' || hornType === 'airhorn') {
      this.tone(185, 180, 0.42, 'sawtooth', 0.16);
      this.tone(233, 228, 0.42, 'sawtooth', 0.14);
    }
  }

  coin() { this.tone(640, 1280, 0.14, 'triangle', 0.15); }
  nearMiss() { this.tone(760, 1520, 0.12, 'sine', 0.12); }
  pad() { this.tone(240, 900, 0.26, 'sawtooth', 0.12); }
  crash() { this.tone(140, 32, 0.34, 'sawtooth', 0.24); }
}

const sfx = new AudioSystem();

// ---------- THREE.JS SETUP ----------
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 240);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
// Cap pixel ratio at 1.5 for smooth 60 FPS on Android devices
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
container.appendChild(renderer.domElement);

const track = new TrackManager(scene);

// ---------- SELECTION & GAME STATE ----------
let selectedCatId = WHEEL_CATEGORIES[0].id;
let selectedTypeId = WHEEL_CATEGORIES[0].types[0];
let selectedModelIdx = 0;
let selectedBiomeId = BIOMES[0].id;
let selectedDiffId = DIFFICULTIES[1].id; // Moderate default

let playerMesh = null;
let entities = [];
let modeState = 'home'; // 'home' | 'playing' | 'paused' | 'gameover'

let score = 0;
let runCoins = 0;
let shields = 3;
let maxShields = 3;
let nitro = 50;
let baseSpeed = 42;
let maxBaseSpeed = 80;
let handlingRate = 12;
let padBoostTimer = 0;
let invulnTimer = 0;
let shakeTimer = 0;
let spawnTimer = 0;
let popupTimeout = null;

const input = { left: false, right: false, nitro: false };
const LANES = [-3.6, 0, 3.6];

function getSelectedModel() {
  return VEHICLE_TYPES[selectedTypeId].models[selectedModelIdx];
}

function getSelectedDiff() {
  return DIFFICULTIES.find(d => d.id === selectedDiffId) || DIFFICULTIES[1];
}

function rebuildPlayerMesh() {
  if (playerMesh) scene.remove(playerMesh);
  playerMesh = buildVehicleMesh(selectedTypeId, getSelectedModel());
  playerMesh.position.set(0, 0, 1.5);
  scene.add(playerMesh);
}

// ---------- GARAGE UI RENDERING ----------
function renderGarageUI() {
  coinDisplay.textContent = save.coins.toLocaleString();
  bestEl.textContent = save.bestScore.toLocaleString();

  // 1. Wheel Categories
  categoryTabs.innerHTML = '';
  WHEEL_CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `pill-btn ${cat.id === selectedCatId ? 'active' : ''}`;
    btn.textContent = cat.label;
    btn.onclick = () => {
      selectedCatId = cat.id;
      selectedTypeId = cat.types[0];
      selectedModelIdx = 0;
      rebuildPlayerMesh();
      renderGarageUI();
    };
    categoryTabs.appendChild(btn);
  });

  // 2. Vehicle Types in Category
  vehicleTabs.innerHTML = '';
  const activeCat = WHEEL_CATEGORIES.find(c => c.id === selectedCatId);
  activeCat.types.forEach(tId => {
    const vType = VEHICLE_TYPES[tId];
    const btn = document.createElement('button');
    btn.className = `pill-btn ${tId === selectedTypeId ? 'active' : ''}`;
    btn.textContent = vType.label;
    btn.onclick = () => {
      selectedTypeId = tId;
      selectedModelIdx = 0;
      rebuildPlayerMesh();
      renderGarageUI();
    };
    vehicleTabs.appendChild(btn);
  });

  // 3. 5 Models for Vehicle Type
  modelList.innerHTML = '';
  const models = VEHICLE_TYPES[selectedTypeId].models;
  models.forEach((m, idx) => {
    const unlocked = isModelUnlocked(m);
    const btn = document.createElement('button');
    btn.className = `pill-btn ${idx === selectedModelIdx ? 'active' : ''} ${!unlocked ? 'locked' : ''}`;
    btn.textContent = unlocked ? m.name : `🔒 ${m.name} (${m.cost})`;
    btn.onclick = () => {
      selectedModelIdx = idx;
      rebuildPlayerMesh();
      renderGarageUI();
    };
    modelList.appendChild(btn);
  });

  // Update Stat Bars
  const model = getSelectedModel();
  statSpeed.style.width = `${model.speed}%`;
  statHandling.style.width = `${model.handling}%`;
  statArmor.style.width = `${model.armor}%`;

  // 4. Biomes
  biomeList.innerHTML = '';
  BIOMES.forEach(b => {
    const btn = document.createElement('button');
    btn.className = `pill-btn ${b.id === selectedBiomeId ? 'active' : ''}`;
    btn.textContent = b.label;
    btn.onclick = () => {
      selectedBiomeId = b.id;
      track.applyBiome(b.id);
      renderGarageUI();
    };
    biomeList.appendChild(btn);
  });

  // 5. Difficulty Modes
  modeList.innerHTML = '';
  DIFFICULTIES.forEach(d => {
    const btn = document.createElement('button');
    btn.className = `pill-btn ${d.css} ${d.id === selectedDiffId ? 'active' : ''}`;
    btn.textContent = d.label;
    btn.onclick = () => {
      selectedDiffId = d.id;
      renderGarageUI();
    };
    modeList.appendChild(btn);
  });

  // Main Action Button (Start vs Unlock)
  if (isModelUnlocked(model)) {
    btnAction.textContent = 'START RACE';
    btnAction.classList.remove('unlock-mode');
  } else {
    btnAction.textContent = `UNLOCK MODEL (🪙 ${model.cost})`;
    btnAction.classList.add('unlock-mode');
  }
}

function showPopup(text, color = '#fbbf24') {
  popupEl.textContent = text;
  popupEl.style.color = color;
  popupEl.classList.add('show');
  clearTimeout(popupTimeout);
  popupTimeout = setTimeout(() => popupEl.classList.remove('show'), 750);
}

function renderShields() {
  shieldsWrap.innerHTML = '';
  for (let i = 0; i < maxShields; i++) {
    const pip = document.createElement('div');
    pip.className = `shield-pip ${i >= shields ? 'lost' : ''}`;
    shieldsWrap.appendChild(pip);
  }
}

// ---------- RACE LIFECYCLE ----------
function clearEntities() {
  entities.forEach(e => scene.remove(e.mesh));
  entities = [];
}

function startRace() {
  sfx.init();
  clearEntities();

  const model = getSelectedModel();
  const diff = getSelectedDiff();

  // Scale performance from vehicle stats & difficulty
  baseSpeed = (34 + model.speed * 0.24) * diff.speedMult;
  maxBaseSpeed = (62 + model.speed * 0.36) * diff.speedMult;
  handlingRate = 8.5 + model.handling * 0.075;
  maxShields = diff.shields + (model.armor >= 85 ? 1 : 0);
  shields = maxShields;

  score = 0;
  runCoins = 0;
  nitro = 55;
  padBoostTimer = 0;
  invulnTimer = 0;
  shakeTimer = 0;
  spawnTimer = 0.5;

  rebuildPlayerMesh();
  playerMesh.position.set(0, 0, 1.5);
  playerMesh.rotation.set(0, 0, 0);

  homeScreen.classList.add('hidden');
  gameoverOverlay.classList.add('hidden');
  hud.classList.remove('hidden');
  nitroWrap.classList.remove('hidden');
  controls.classList.remove('hidden');

  btnPause.textContent = '⏸';
  renderShields();
  modeState = 'playing';
}

function returnToGarage() {
  modeState = 'home';
  sfx.updateEngine(0, false, false);
  clearEntities();
  gameoverOverlay.classList.add('hidden');
  hud.classList.add('hidden');
  nitroWrap.classList.add('hidden');
  controls.classList.add('hidden');
  homeScreen.classList.remove('hidden');
  rebuildPlayerMesh();
  renderGarageUI();
}

function endRace() {
  modeState = 'gameover';
  sfx.updateEngine(0, false, false);

  const diff = getSelectedDiff();
  const finalPts = Math.floor(score);
  const earnedCoins = Math.floor(runCoins + (finalPts / 45) * diff.coinMult);

  save.coins += earnedCoins;
  if (finalPts > save.bestScore) {
    save.bestScore = finalPts;
    gameoverMsg.textContent = 'NEW RECORD! Incredible driving!';
  } else {
    gameoverMsg.textContent = `Finished on ${track.currentBiome.label} (${diff.label})`;
  }
  persistSave();

  finalScoreEl.textContent = finalPts.toLocaleString();
  finalBestEl.textContent = save.bestScore.toLocaleString();
  finalCoinsEl.textContent = `+${earnedCoins}`;
  gameoverOverlay.classList.remove('hidden');
}

// ---------- SPAWNING TRAFFIC, COINS & PADS ----------
function spawnEntity() {
  const laneX = LANES[Math.floor(Math.random() * LANES.length)];
  const spawnZ = -175 - Math.random() * 25;

  for (const e of entities) {
    if (Math.abs(e.mesh.position.z - spawnZ) < 17 && Math.abs(e.mesh.position.x - laneX) < 1.6) {
      return;
    }
  }

  const roll = Math.random();
  if (roll < 0.45) {
    const mesh = createTrafficMesh(track.currentBiome.isCyber);
    mesh.position.set(laneX, 0, spawnZ);
    scene.add(mesh);
    entities.push({ type: 'car', mesh, speedOffset: 14, hitW: 1.65, hitD: 3.1, nearMissed: false });
  } else if (roll < 0.67) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 1.2, 0.7),
      new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xdc2626,
        emissiveIntensity: track.currentBiome.isCyber ? 1.2 : 0.4
      })
    );
    mesh.position.set(laneX, 0.62, spawnZ);
    scene.add(mesh);
    entities.push({ type: 'barrier', mesh, speedOffset: 0, hitW: 2.25, hitD: 1.0, nearMissed: false });
  } else if (roll < 0.88) {
    const mesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.65, 0),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.9, metalness: 0.5 })
    );
    mesh.position.set(laneX, 1.0, spawnZ);
    scene.add(mesh);
    entities.push({ type: 'coin', mesh, speedOffset: 0, hitW: 1.4, hitD: 1.4 });
  } else {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.08, 4.0),
      new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x34d399, emissiveIntensity: 1.1 })
    );
    mesh.position.set(laneX, 0.05, spawnZ);
    scene.add(mesh);
    entities.push({ type: 'pad', mesh, speedOffset: 0, hitW: 2.2, hitD: 3.5 });
  }
}

// ---------- INPUT & BUTTON LISTENERS ----------
btnAction.addEventListener('click', () => {
  const model = getSelectedModel();
  if (isModelUnlocked(model)) {
    startRace();
  } else if (save.coins >= model.cost) {
    save.coins -= model.cost;
    save.unlocked.push(model.id);
    persistSave();
    sfx.init();
    sfx.coin();
    showPopup(`UNLOCKED ${model.name.toUpperCase()}!`, '#4ade80');
    renderGarageUI();
  } else {
    showPopup(`NEED ${model.cost - save.coins} MORE COINS`, '#f87171');
  }
});

btnRestart.addEventListener('click', startRace);
btnGarage.addEventListener('click', returnToGarage);

btnSound.addEventListener('click', () => {
  sfx.muted = !sfx.muted;
  btnSound.textContent = sfx.muted ? '🔇' : '🔊';
  if (sfx.muted) sfx.updateEngine(0, false, false);
});

function togglePause() {
  if (modeState === 'playing') {
    modeState = 'paused';
    btnPause.textContent = '▶';
    sfx.updateEngine(0, false, false);
  } else if (modeState === 'paused') {
    modeState = 'playing';
    btnPause.textContent = '⏸';
  }
}
btnPause.addEventListener('click', togglePause);

btnHorn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  sfx.playHorn(VEHICLE_TYPES[selectedTypeId].horn);
});

function bindHold(el, key) {
  const down = (e) => { e.preventDefault(); input[key] = true; el.classList.add('active'); };
  const up = (e) => { e.preventDefault(); input[key] = false; el.classList.remove('active'); };
  el.addEventListener('pointerdown', down);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointerleave', up);
  el.addEventListener('pointercancel', up);
}
bindHold(btnLeft, 'left');
bindHold(btnRight, 'right');
bindHold(btnNitro, 'nitro');

// Touch drag steering on canvas
let dragX = null;
renderer.domElement.addEventListener('pointerdown', (e) => {
  if (modeState !== 'playing') return;
  dragX = e.clientX;
});
renderer.domElement.addEventListener('pointermove', (e) => {
  if (dragX === null || modeState !== 'playing') return;
  const dx = e.clientX - dragX;
  dragX = e.clientX;
  playerMesh.position.x = THREE.MathUtils.clamp(playerMesh.position.x + dx * 0.032, -4.4, 4.4);
});
window.addEventListener('pointerup', () => { dragX = null; });

// Keyboard controls
window.addEventListener('keydown', (e) => {
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = true;
  if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = true;
  if (e.code === 'Space' || e.code === 'ArrowUp') input.nitro = true;
  if (e.code === 'KeyH' && modeState === 'playing') sfx.playHorn(VEHICLE_TYPES[selectedTypeId].horn);
  if (e.code === 'KeyP') togglePause();
});
window.addEventListener('keyup', (e) => {
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = false;
  if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = false;
  if (e.code === 'Space' || e.code === 'ArrowUp') input.nitro = false;
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------- MAIN ANIMATION LOOP ----------
rebuildPlayerMesh();
renderGarageUI();

let lastTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (modeState === 'home') {
    // Live 3D showroom preview
    track.update(dt, 14);
    if (playerMesh) {
      playerMesh.rotation.y += dt * 0.7;
      playerMesh.position.set(0, 0.15, 0);
      playerMesh.userData.flameL.visible = false;
      playerMesh.userData.flameR.visible = false;
    }
    camera.fov = 52;
    camera.updateProjectionMatrix();
    camera.position.set(0, 2.7, 6.2);
    camera.lookAt(0, 0.65, 0);
    renderer.render(scene, camera);
    return;
  }

  if (modeState !== 'playing') {
    renderer.render(scene, camera);
    return;
  }

  const diff = getSelectedDiff();
  baseSpeed = Math.min(maxBaseSpeed, baseSpeed + dt * 0.7 * diff.speedMult);

  const isNitro = input.nitro && nitro > 2;
  nitro = isNitro ? Math.max(0, nitro - dt * 28) : Math.min(100, nitro + dt * 5.5);
  if (padBoostTimer > 0) padBoostTimer -= dt;
  if (invulnTimer > 0) invulnTimer -= dt;
  if (shakeTimer > 0) shakeTimer -= dt;

  const currentSpeed = baseSpeed + (isNitro ? 34 : 0) + (padBoostTimer > 0 ? 26 : 0);
  const speedRatio = Math.min(1.5, currentSpeed / 80);

  score += dt * currentSpeed * (isNitro ? 0.65 : 0.34);

  // Steering & vehicle lean
  const steerDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  playerMesh.position.x = THREE.MathUtils.clamp(playerMesh.position.x + steerDir * handlingRate * dt, -4.4, 4.4);
  playerMesh.rotation.y = 0;
  playerMesh.rotation.z = THREE.MathUtils.lerp(playerMesh.rotation.z, -steerDir * 0.18, dt * 10);
  playerMesh.visible = invulnTimer <= 0 || Math.floor(now / 70) % 2 === 0;

  // Spin wheels & animate nitro flames
  const { wheels, flameL, flameR, flameMat, hitW, hitD } = playerMesh.userData;
  for (const w of wheels) w.rotation.x -= dt * currentSpeed * 0.45;
  const boosting = isNitro || padBoostTimer > 0;
  flameL.visible = boosting;
  flameR.visible = boosting;
  if (boosting) {
    const s = 1.4 + Math.random() * 0.6;
    flameL.scale.set(1, 1, s);
    flameR.scale.set(1, 1, s);
    flameMat.color.setHex(isNitro ? 0xe879f9 : 0x34d399);
  }

  track.update(dt, currentSpeed);

  // Spawn traffic/items
  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    spawnEntity();
    spawnTimer = Math.max(0.28, diff.spawnBase - speedRatio * 0.25);
  }

  // Update entities & collisions
  for (let i = entities.length - 1; i >= 0; i--) {
    const e = entities[i];
    e.mesh.position.z += (currentSpeed - e.speedOffset) * dt;
    if (e.type === 'coin') e.mesh.rotation.y += dt * 3.5;

    const dx = Math.abs(e.mesh.position.x - playerMesh.position.x);
    const dz = Math.abs(e.mesh.position.z - playerMesh.position.z);

    if (dx < (e.hitW * 0.5 + hitW * 0.45) && dz < (e.hitD * 0.5 + hitD * 0.45)) {
      if (e.type === 'coin') {
        runCoins += 15;
        score += 100;
        nitro = Math.min(100, nitro + 18);
        sfx.coin();
        showPopup('+15 COINS', '#fde047');
        scene.remove(e.mesh);
        entities.splice(i, 1);
        continue;
      } else if (e.type === 'pad') {
        padBoostTimer = 1.3;
        score += 75;
        nitro = Math.min(100, nitro + 15);
        sfx.pad();
        showPopup('SPEED BOOST!', '#34d399');
        scene.remove(e.mesh);
        entities.splice(i, 1);
        continue;
      } else if (invulnTimer <= 0) {
        shields--;
        renderShields();
        sfx.crash();
        invulnTimer = 1.5;
        shakeTimer = 0.35;
        damageFlash.style.opacity = '1';
        setTimeout(() => { damageFlash.style.opacity = '0'; }, 220);
        scene.remove(e.mesh);
        entities.splice(i, 1);

        if (shields <= 0) {
          endRace();
          return;
        }
        showPopup('SHIELD HIT!', '#f87171');
        continue;
      }
    }

    // Near-miss bonus
    if ((e.type === 'car' || e.type === 'barrier') && !e.nearMissed && e.mesh.position.z > playerMesh.position.z + 1.8) {
      if (dx < 2.6) {
        e.nearMissed = true;
        score += 150;
        runCoins += 10;
        nitro = Math.min(100, nitro + 12);
        sfx.nearMiss();
        showPopup('NEAR MISS! +150', '#38bdf8');
      }
    }

    if (e.mesh.position.z > 16) {
      scene.remove(e.mesh);
      entities.splice(i, 1);
    }
  }

  // Camera follow + FOV warp + shake
  const targetFov = boosting ? 76 : 62;
  camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, dt * 6);
  camera.updateProjectionMatrix();

  const shakeX = shakeTimer > 0 ? (Math.random() - 0.5) * 0.6 : 0;
  const shakeY = shakeTimer > 0 ? (Math.random() - 0.5) * 0.4 : 0;
  camera.position.x = THREE.MathUtils.lerp(camera.position.x, playerMesh.position.x * 0.55, dt * 7) + shakeX;
  camera.position.y = 3.5 + shakeY;
  camera.position.z = 7.8;
  camera.lookAt(playerMesh.position.x * 0.35, 1.0, -18);

  // Update HUD & Engine SFX
  scoreEl.textContent = Math.floor(score).toLocaleString();
  runCoinsEl.textContent = runCoins;
  speedEl.textContent = Math.round(currentSpeed * 2.8);
  nitroFill.style.width = `${nitro}%`;
  nitroText.textContent = isNitro ? '⚡ HYPER NITRO 2X ⚡' : (nitro >= 20 ? 'NITRO READY' : 'RECHARGING...');
  sfx.updateEngine(speedRatio, boosting, true);

  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
