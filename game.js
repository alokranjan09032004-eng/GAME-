// ==========================================================
//  CUSTOMIZE YOUR 3D BIRTHDAY ADVENTURE HERE!
// ==========================================================
const CONFIG = {
  girlfriendName: "Aarti",
  nickname: "Bbu",
  yourName: "Alok",
  introLines: [
    "Happy Birthday, Bbu!! 🎉 Welcome to your very own 3D Birthday World!",
    "Look behind you as you walk — flowers bloom with every single step you take, Aarti! 🌸",
    "Collect all 6 momos & ice creams, bowl down the 3 pins, and meet me at the birthday cake! 💖"
  ],
  bowlingWinLine: "STRIKE, Bbu!! Okay you're officially a pro momo bowler! 🎳🥟",
  bridgeUnlockLine: "Yay Aarti! You got all the treats! Cross the golden bridge to your birthday surprise, Bbu! 🎂✨",
  finalBirthdayMessage:
    "Happy Birthday, my sweetest Bbu (Aarti)! 🎂 Just like hot steamed momos and ice cream, you make every single day brighter, warmer, and happier. Thank you for being my favorite person — wishing you endless smiles, laughter, and all the happiness in the world! ❤️"
};

// Apply names to UI
document.getElementById("herLabel").textContent = `${CONFIG.girlfriendName} (${CONFIG.nickname})`;
document.getElementById("hisLabel").textContent = CONFIG.yourName;
document.getElementById("startTitle").textContent = `Happy Birthday, ${CONFIG.nickname}!`;
document.getElementById("finaleTitle").textContent = `Happy Birthday, ${CONFIG.girlfriendName} (${CONFIG.nickname})! 🎂`;
document.getElementById("finaleMessage").textContent = CONFIG.finalBirthdayMessage;
document.getElementById("finaleSignature").textContent = `— Love, ${CONFIG.yourName} 💕`;
document.getElementById("speakerName").textContent = CONFIG.yourName;

// ==========================================================
//  THREE.JS 3D SCENE SETUP
// ==========================================================
const canvas = document.getElementById("threeCanvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffdfe8);
scene.fog = new THREE.FogExp2(0xffdfe8, 0.016);

const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 140);
camera.position.set(0, 8, 12);

// Lighting
const hemiLight = new THREE.HemisphereLight(0xfff5f8, 0xb7e4c7, 0.95);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xfff1e6, 0.85);
dirLight.position.set(12, 24, 14);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 1024;
dirLight.shadow.mapSize.height = 1024;
dirLight.shadow.camera.near = 1;
dirLight.shadow.camera.far = 75;
const d = 28;
dirLight.shadow.camera.left = -d;
dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d;
dirLight.shadow.camera.bottom = -d;
scene.add(dirLight);

// ==========================================================
//  BUILD STYLIZED 3D AVATARS (HER + ALOK)
// ==========================================================
function createGirlAvatar() {
  const group = new THREE.Group();

  // Skin & Outfit Materials (matching her sage-green suit & dark layered hair)
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf7cbb0, roughness: 0.6 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x231918, roughness: 0.75 });
  const suitMat = new THREE.MeshStandardMaterial({ color: 0xb7d8a8, roughness: 0.55 });
  const dupattaMat = new THREE.MeshStandardMaterial({ color: 0xcce6be, roughness: 0.5 });

  // Kurti Dress Body
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.46, 1.05, 16), suitMat);
  body.position.y = 0.85;
  body.castShadow = true;
  group.add(body);

  // Dupatta Scarf around neck + flowing tail
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.07, 10, 20), dupattaMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 1.35;
  group.add(scarf);

  const dupattaTail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.85, 0.06), dupattaMat);
  dupattaTail.position.set(-0.28, 0.95, -0.25);
  dupattaTail.rotation.x = 0.25;
  group.add(dupattaTail);

  // Chibi Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 20, 20), skinMat);
  head.position.y = 1.82;
  head.castShadow = true;
  group.add(head);

  // Dark Layered Hair (back + side locks)
  const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.49, 20, 20), hairMat);
  hairBack.position.set(0, 1.86, -0.06);
  group.add(hairBack);

  const hairFlow = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.54, 0.85, 16), hairMat);
  hairFlow.position.set(0, 1.48, -0.14);
  group.add(hairFlow);

  // Cute Eyes & Blush
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x2b1d1b });
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), eyeMat);
  eyeL.position.set(-0.15, 1.82, 0.42);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.15;
  group.add(eyeL, eyeR);

  const blushMat = new THREE.MeshBasicMaterial({ color: 0xff8fab });
  const blushL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), blushMat);
  blushL.scale.set(1.2, 0.6, 0.4);
  blushL.position.set(-0.24, 1.73, 0.39);
  const blushR = blushL.clone();
  blushR.position.x = 0.24;
  group.add(blushL, blushR);

  // Legs (animated while walking)
  const legGeo = new THREE.CylinderGeometry(0.1, 0.09, 0.45, 10);
  const legL = new THREE.Mesh(legGeo, suitMat);
  legL.position.set(-0.16, 0.25, 0);
  const legR = new THREE.Mesh(legGeo, suitMat);
  legR.position.set(0.16, 0.25, 0);
  group.add(legL, legR);

  group.userData = { legL, legR, dupattaTail };
  return group;
}

function createAlokAvatar() {
  const group = new THREE.Group();

  // Styled after Alok's photo: curly dark hair, clear-frame glasses, black jacket & tee
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xd99b72, roughness: 0.6 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x181414, roughness: 0.85 });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0x1f2024, roughness: 0.65 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x2b2d42, roughness: 0.7 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xe0fbfc,
    transparent: true,
    opacity: 0.65,
    roughness: 0.2
  });

  // Torso (Black Jacket)
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.38, 1.05, 16), jacketMat);
  torso.position.y = 0.88;
  torso.castShadow = true;
  group.add(torso);

  // Legs
  const legGeo = new THREE.CylinderGeometry(0.11, 0.1, 0.45, 10);
  const legL = new THREE.Mesh(legGeo, pantsMat);
  legL.position.set(-0.16, 0.25, 0);
  const legR = new THREE.Mesh(legGeo, pantsMat);
  legR.position.set(0.16, 0.25, 0);
  group.add(legL, legR);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.45, 20, 20), skinMat);
  head.position.y = 1.82;
  head.castShadow = true;
  group.add(head);

  // Fluffy Curly Hair Cluster
  const curlPositions = [
    [0, 2.22, 0, 0.36],
    [-0.24, 2.16, 0.08, 0.28],
    [0.24, 2.16, 0.08, 0.28],
    [-0.32, 1.98, -0.05, 0.26],
    [0.32, 1.98, -0.05, 0.26],
    [0, 2.12, -0.24, 0.32],
    [-0.14, 2.24, 0.18, 0.24],
    [0.14, 2.24, 0.18, 0.24]
  ];
  curlPositions.forEach(([x, y, z, r]) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 12), hairMat);
    puff.position.set(x, y, z);
    group.add(puff);
  });

  // Clear-Frame Rectangular Glasses
  const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.04), glassMat);
  frameL.position.set(-0.15, 1.84, 0.43);
  const frameR = frameL.clone();
  frameR.position.x = 0.15;
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.04), glassMat);
  bridge.position.set(0, 1.86, 0.44);
  group.add(frameL, frameR, bridge);

  // Eyes & Light Beard/Mustache
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a1414 });
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), eyeMat);
  eyeL.position.set(-0.15, 1.84, 0.42);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.15;
  group.add(eyeL, eyeR);

  const beardMat = new THREE.MeshStandardMaterial({ color: 0x26201e, roughness: 0.9 });
  const goatee = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), beardMat);
  goatee.scale.set(1.1, 0.55, 0.6);
  goatee.position.set(0, 1.54, 0.36);
  group.add(goatee);

  return group;
}

// ==========================================================
//  BUILD THE 3D FLOATING ISLANDS & MINI-GAMES
// ==========================================================
const platforms = []; // { minX, maxX, minZ, maxZ, y }

function addPlatform(x, y, z, w, d, color) {
  const geo = new THREE.BoxGeometry(w, 1.2, d);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.75 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y - 0.6, z);
  mesh.receiveShadow = true;
  scene.add(mesh);

  platforms.push({
    minX: x - w / 2,
    maxX: x + w / 2,
    minZ: z - d / 2,
    maxZ: z + d / 2,
    y
  });
  return mesh;
}

// Island 1: Starting Meadow
addPlatform(0, 0, 0, 12, 12, 0xcbe8ba);

// Bridge to Bowling Plaza
addPlatform(0, 0, -9, 3.6, 6, 0xffe5ec);

// Island 2: Momo Bowling & Treat Plaza
addPlatform(0, 0, -19, 14, 14, 0xd8f3dc);

// Rainbow Bridge to Finale Cake Island (unlocks when treats/pins are done!)
const finaleBridgeMesh = addPlatform(0, 0, -29.5, 3.6, 7, 0xffd166);
const finaleBridgeData = platforms[platforms.length - 1];
finaleBridgeMesh.visible = false;
finaleBridgeData.disabled = true;

// Island 3: Birthday Cake Pedestal Island
addPlatform(0, 0, -39, 12, 12, 0xffccd5);

// Decorative Trees & Balloons
function addTree(x, z) {
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.3, 1.4, 10),
    new THREE.MeshStandardMaterial({ color: 0x9c6644 })
  );
  trunk.position.set(x, 0.7, z);
  trunk.castShadow = true;

  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(1.1, 14, 14),
    new THREE.MeshStandardMaterial({ color: 0xffb3c6, roughness: 0.7 })
  );
  crown.position.set(x, 2.0, z);
  crown.castShadow = true;
  scene.add(trunk, crown);
}
addTree(-4.5, -4);
addTree(4.5, -4);
addTree(-5.5, -14);
addTree(5.5, -24);
addTree(-4.5, -43);
addTree(4.5, -43);

// ==========================================================
//  INTERACTIVE COLLECTIBLES (MOMOS & ICE CREAM)
// ==========================================================
const collectibles = [];

function createTreatMesh(isIceCream) {
  const g = new THREE.Group();
  if (isIceCream) {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.28, 0.7, 12),
      new THREE.MeshStandardMaterial({ color: 0xe6b87d })
    );
    cone.rotation.x = Math.PI;
    cone.position.y = 0.35;
    const scoop = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 14, 14),
      new THREE.MeshStandardMaterial({ color: 0xff8fab })
    );
    scoop.position.y = 0.75;
    g.add(cone, scoop);
  } else {
    // Steamed Momo
    const momo = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 16, 14),
      new THREE.MeshStandardMaterial({ color: 0xfff8eb, roughness: 0.4 })
    );
    momo.scale.set(1.1, 0.85, 1.1);
    momo.position.y = 0.45;
    const topPinch = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.22, 10),
      new THREE.MeshStandardMaterial({ color: 0xf5ebe0 })
    );
    topPinch.position.y = 0.78;
    g.add(momo, topPinch);
  }
  return g;
}

const treatCoords = [
  [-3, -2, false],
  [3, -2, true],
  [0, -9, false],
  [-4.5, -18, true],
  [4.5, -18, false],
  [0, -23, true]
];

treatCoords.forEach(([x, z, isIceCream]) => {
  const mesh = createTreatMesh(isIceCream);
  mesh.position.set(x, 0.3, z);
  scene.add(mesh);
  collectibles.push({ mesh, collected: false });
});

// ==========================================================
//  MOMO BOWLING MINI-GAME (Inspired by the video's bowling!)
// ==========================================================
const bowlingPins = [];
const pinPositions = [
  [-0.9, -21.5],
  [0.9, -21.5],
  [0, -22.7]
];

pinPositions.forEach(([x, z]) => {
  const pin = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.26, 1.1, 14),
    new THREE.MeshStandardMaterial({ color: 0xffffff })
  );
  body.position.y = 0.55;
  const stripe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.19, 0.16, 14),
    new THREE.MeshStandardMaterial({ color: 0xff4d6d })
  );
  stripe.position.y = 0.85;
  pin.add(body, stripe);
  pin.position.set(x, 0, z);
  pin.castShadow = true;
  scene.add(pin);
  bowlingPins.push({ mesh: pin, knocked: false, fallAngle: 0 });
});

// Giant Rolling Momo Ball
const momoBall = new THREE.Mesh(
  new THREE.SphereGeometry(0.55, 18, 16),
  new THREE.MeshStandardMaterial({ color: 0xfff3d6, roughness: 0.45 })
);
momoBall.scale.set(1.05, 0.9, 1.05);
momoBall.position.set(0, 0.5, -15.5);
momoBall.castShadow = true;
scene.add(momoBall);
let momoBallVelZ = 0;

// ==========================================================
//  BIRTHDAY CAKE PEDESTAL (FINALE)
// ==========================================================
const cakeGroup = new THREE.Group();
const pedestal = new THREE.Mesh(
  new THREE.CylinderGeometry(1.3, 1.5, 0.8, 20),
  new THREE.MeshStandardMaterial({ color: 0xfffdf9 })
);
pedestal.position.y = 0.4;
const cakeBase = new THREE.Mesh(
  new THREE.CylinderGeometry(0.85, 0.85, 0.65, 20),
  new THREE.MeshStandardMaterial({ color: 0xff8fab })
);
cakeBase.position.y = 1.1;
const candle = new THREE.Mesh(
  new THREE.CylinderGeometry(0.06, 0.06, 0.45, 10),
  new THREE.MeshStandardMaterial({ color: 0xffd166 })
);
candle.position.y = 1.62;
const flame = new THREE.Mesh(
  new THREE.SphereGeometry(0.1, 10, 10),
  new THREE.MeshBasicMaterial({ color: 0xff9f1c })
);
flame.position.y = 1.92;
cakeGroup.add(pedestal, cakeBase, candle, flame);
cakeGroup.position.set(0, 0, -40);
scene.add(cakeGroup);

// ==========================================================
//  AVATARS & BLOOMING FLOWER TRAIL
// ==========================================================
const player = createGirlAvatar();
player.position.set(0, 0, 3);
scene.add(player);

const alokNPC = createAlokAvatar();
alokNPC.position.set(1.8, 0, 0.5);
alokNPC.rotation.y = -0.4;
scene.add(alokNPC);

let alokAtFinale = false;

// Blooming Flower Trail behind her footsteps (signature detail from the video!)
const flowers = [];
const flowerColors = [0xff758f, 0xffd166, 0xa0c4ff, 0xcaffbf, 0xffadad];
let flowerSpawnDist = 0;

function spawnFlower(x, z) {
  const flower = new THREE.Group();
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 0.25, 6),
    new THREE.MeshBasicMaterial({ color: 0x52b788 })
  );
  stem.position.y = 0.12;
  const petal = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 8, 8),
    new THREE.MeshBasicMaterial({ color: flowerColors[Math.floor(Math.random() * flowerColors.length)] })
  );
  petal.scale.set(1.2, 0.5, 1.2);
  petal.position.y = 0.26;
  flower.add(stem, petal);
  flower.position.set(x + (Math.random() - 0.5) * 0.5, 0, z + (Math.random() - 0.5) * 0.5);
  flower.scale.set(0.01, 0.01, 0.01);
  scene.add(flower);
  flowers.push({ mesh: flower, age: 0 });
}

// ==========================================================
//  GAME STATE, DIALOGUE & CONTROLS
// ==========================================================
let gameStarted = false;
let treatsCollected = 0;
let pinsKnocked = 0;
let bridgeUnlocked = false;
let finaleReached = false;

let dialogueQueue = [];
const speechBubble = document.getElementById("speechBubble");
const speechText = document.getElementById("speechText");
const actionPrompt = document.getElementById("actionPrompt");
const questHint = document.getElementById("questHint");

function showDialogue(lines) {
  dialogueQueue = [...lines];
  advanceDialogue();
}

function advanceDialogue() {
  if (dialogueQueue.length === 0) {
    speechBubble.classList.add("hidden");
    return;
  }
  speechText.textContent = dialogueQueue.shift();
  speechBubble.classList.remove("hidden");
}

document.getElementById("nextDialogueBtn").addEventListener("click", advanceDialogue);

// Physics & Movement
const playerState = {
  vx: 0,
  vy: 0,
  vz: 0,
  grounded: true,
  walkCycle: 0
};

const joyInput = { x: 0, y: 0 };
const keyInput = { left: false, right: false, up: false, down: false };

function jumpPlayer() {
  if (gameStarted && playerState.grounded) {
    playerState.vy = 8.2;
    playerState.grounded = false;
  }
}

function triggerInteract() {
  if (!gameStarted) return;

  // If dialogue is open, advance it
  if (!speechBubble.classList.contains("hidden")) {
    advanceDialogue();
    return;
  }

  // Check distance to Momo Bowling Ball
  const distBall = player.position.distanceTo(momoBall.position);
  if (distBall < 2.6 && momoBallVelZ === 0) {
    momoBallVelZ = -11;
    return;
  }

  // Check distance to Alok NPC
  const distAlok = player.position.distanceTo(alokNPC.position);
  if (distAlok < 2.8) {
    if (alokAtFinale) {
      document.getElementById("finaleOverlay").classList.add("active");
    } else {
      showDialogue([
        `You got this, ${CONFIG.nickname}! Collect all 6 treats & knock down the 3 pins! 💖`
      ]);
    }
    return;
  }

  // Check distance to Birthday Cake
  const distCake = player.position.distanceTo(cakeGroup.position);
  if (distCake < 3.0) {
    finaleReached = true;
    document.getElementById("finaleOverlay").classList.add("active");
  }
}

// Virtual Joystick (Touch)
const joystickZone = document.getElementById("joystickZone");
const joystickKnob = document.getElementById("joystickKnob");
let joyActive = false;
let joyOrigin = { x: 0, y: 0 };

joystickZone.addEventListener("pointerdown", (e) => {
  joyActive = true;
  const rect = joystickZone.getBoundingClientRect();
  joyOrigin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  updateJoystick(e.clientX, e.clientY);
});

window.addEventListener("pointermove", (e) => {
  if (!joyActive) return;
  updateJoystick(e.clientX, e.clientY);
});

window.addEventListener("pointerup", () => {
  joyActive = false;
  joyInput.x = 0;
  joyInput.y = 0;
  joystickKnob.style.transform = "translate(0px, 0px)";
});

function updateJoystick(cx, cy) {
  const maxR = 34;
  let dx = cx - joyOrigin.x;
  let dy = cy - joyOrigin.y;
  const dist = Math.hypot(dx, dy);
  if (dist > maxR) {
    dx = (dx / dist) * maxR;
    dy = (dy / dist) * maxR;
  }
  joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  joyInput.x = dx / maxR;
  joyInput.y = dy / maxR;
}

// Buttons & Keyboard
document.getElementById("jumpBtn").addEventListener("pointerdown", jumpPlayer);
document.getElementById("interactBtn").addEventListener("pointerdown", triggerInteract);

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a") keyInput.left = true;
  if (e.key === "ArrowRight" || e.key === "d") keyInput.right = true;
  if (e.key === "ArrowUp" || e.key === "w") keyInput.up = true;
  if (e.key === "ArrowDown" || e.key === "s") keyInput.down = true;
  if (e.key === " ") jumpPlayer();
  if (e.key === "e" || e.key === "Enter") triggerInteract();
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a") keyInput.left = false;
  if (e.key === "ArrowRight" || e.key === "d") keyInput.right = false;
  if (e.key === "ArrowUp" || e.key === "w") keyInput.up = false;
  if (e.key === "ArrowDown" || e.key === "s") keyInput.down = false;
});

document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("startOverlay").classList.remove("active");
  gameStarted = true;
  showDialogue(CONFIG.introLines);
});

document.getElementById("replayBtn").addEventListener("click", () => {
  location.reload();
});

// ==========================================================
//  MAIN 3D ANIMATION LOOP
// ==========================================================
const clock = new THREE.Clock();

function checkUnlockBridge() {
  if (!bridgeUnlocked && treatsCollected >= 6 && pinsKnocked >= 3) {
    bridgeUnlocked = true;
    finaleBridgeMesh.visible = true;
    finaleBridgeData.disabled = false;
    alokNPC.position.set(2.2, 0, -39.5);
    alokNPC.rotation.y = -0.35;
    alokAtFinale = true;
    questHint.textContent = "Rainbow bridge unlocked! Go to the cake! 🎂";
    showDialogue([CONFIG.bridgeUnlockLine]);
  }
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, clock.getDelta());
  const elapsed = clock.getElapsedTime();

  // Idle floating animations
  collectibles.forEach((c, idx) => {
    if (!c.collected) {
      c.mesh.rotation.y += dt * 2.2;
      c.mesh.position.y = 0.35 + Math.sin(elapsed * 3 + idx) * 0.12;
    }
  });

  flame.scale.setScalar(0.9 + Math.sin(elapsed * 12) * 0.18);
  alokNPC.position.y = Math.abs(Math.sin(elapsed * 2.5)) * 0.08;

  if (gameStarted) {
    // Combine joystick + keyboard
    let moveX = joyInput.x + (keyInput.right ? 1 : 0) - (keyInput.left ? 1 : 0);
    let moveZ = joyInput.y + (keyInput.down ? 1 : 0) - (keyInput.up ? 1 : 0);
    const mag = Math.hypot(moveX, moveZ);
    if (mag > 1) {
      moveX /= mag;
      moveZ /= mag;
    }

    const speed = 5.6;
    const prevX = player.position.x;
    const prevZ = player.position.z;

    player.position.x += moveX * speed * dt;
    player.position.z += moveZ * speed * dt;

    // Rotate character toward movement direction
    if (mag > 0.12) {
      const targetAngle = Math.atan2(moveX, moveZ);
      player.rotation.y = targetAngle;
      playerState.walkCycle += dt * 12;
      player.userData.legL.rotation.x = Math.sin(playerState.walkCycle) * 0.55;
      player.userData.legR.rotation.x = -Math.sin(playerState.walkCycle) * 0.55;
      player.userData.dupattaTail.rotation.x = 0.35 + Math.sin(playerState.walkCycle) * 0.15;

      // Spawn flower trail
      flowerSpawnDist += Math.hypot(player.position.x - prevX, player.position.z - prevZ);
      if (flowerSpawnDist > 0.65 && playerState.grounded) {
        flowerSpawnDist = 0;
        spawnFlower(player.position.x, player.position.z);
      }
    } else {
      player.userData.legL.rotation.x = 0;
      player.userData.legR.rotation.x = 0;
    }

    // Gravity & Ground Collision
    playerState.vy -= 20 * dt;
    player.position.y += playerState.vy * dt;

    let onGround = false;
    for (const p of platforms) {
      if (p.disabled) continue;
      if (
        player.position.x >= p.minX &&
        player.position.x <= p.maxX &&
        player.position.z >= p.minZ &&
        player.position.z <= p.maxZ &&
        player.position.y <= p.y + 0.05 &&
        player.position.y >= p.y - 0.8 &&
        playerState.vy <= 0
      ) {
        player.position.y = p.y;
        playerState.vy = 0;
        playerState.grounded = true;
        onGround = true;
        break;
      }
    }
    if (!onGround && player.position.y < 0) {
      playerState.grounded = false;
    }

    // Respawn if she falls off an island
    if (player.position.y < -6) {
      player.position.set(0, 1.5, bridgeUnlocked ? -34 : 2);
      playerState.vy = 0;
    }

    // Collectibles pickup
    collectibles.forEach((c) => {
      if (!c.collected && player.position.distanceTo(c.mesh.position) < 1.25) {
        c.collected = true;
        c.mesh.visible = false;
        treatsCollected++;
        document.getElementById("treatCount").textContent = `${treatsCollected} / 6`;
        checkUnlockBridge();
      }
    });

    // Momo Bowling Ball Physics
    if (momoBallVelZ !== 0) {
      momoBall.position.z += momoBallVelZ * dt;
      momoBall.rotation.x -= 10 * dt;

      bowlingPins.forEach((pin) => {
        if (!pin.knocked && momoBall.position.distanceTo(pin.mesh.position) < 1.35) {
          pin.knocked = true;
          pinsKnocked++;
          document.getElementById("pinCount").textContent = `${pinsKnocked} / 3`;
          if (pinsKnocked === 3) {
            showDialogue([CONFIG.bowlingWinLine]);
            checkUnlockBridge();
          }
        }
      });

      if (momoBall.position.z < -25) {
        // Reset ball if she wants to roll again
        momoBallVelZ = 0;
        momoBall.position.set(0, 0.5, -15.5);
      }
    }

    // Animate knocked bowling pins
    bowlingPins.forEach((pin) => {
      if (pin.knocked && pin.fallAngle < Math.PI / 2) {
        pin.fallAngle += dt * 5;
        pin.mesh.rotation.x = -pin.fallAngle;
      }
    });

    // Context-sensitive Interact Prompt
    const nearBall = player.position.distanceTo(momoBall.position) < 2.6 && momoBallVelZ === 0;
    const nearAlok = player.position.distanceTo(alokNPC.position) < 2.8;
    const nearCake = player.position.distanceTo(cakeGroup.position) < 3.0;

    if (nearBall) {
      actionPrompt.textContent = "Tap ✨ to Bowl the Giant Momo!";
      actionPrompt.classList.remove("hidden");
    } else if (nearAlok) {
      actionPrompt.textContent = `Tap ✨ to Talk to ${CONFIG.yourName}!`;
      actionPrompt.classList.remove("hidden");
    } else if (nearCake) {
      actionPrompt.textContent = "Tap ✨ to Open Birthday Surprise! 🎂";
      actionPrompt.classList.remove("hidden");
    } else {
      actionPrompt.classList.add("hidden");
    }
  }

  // Grow & fade flower trail
  for (let i = flowers.length - 1; i >= 0; i--) {
    const f = flowers[i];
    f.age += dt;
    if (f.age < 0.3) {
      const s = f.age / 0.3;
      f.mesh.scale.set(s, s, s);
    } else if (f.age > 8.0) {
      const s = Math.max(0.01, 1 - (f.age - 8.0) / 1.5);
      f.mesh.scale.set(s, s, s);
      if (f.age > 9.5) {
        scene.remove(f.mesh);
        flowers.splice(i, 1);
      }
    }
  }

  // Smooth third-person camera follow
  const desiredCamX = player.position.x * 0.65;
  const desiredCamY = Math.max(2, player.position.y) + 6.4;
  const desiredCamZ = player.position.z + 8.6;

  camera.position.x += (desiredCamX - camera.position.x) * 6 * dt;
  camera.position.y += (desiredCamY - camera.position.y) * 6 * dt;
  camera.position.z += (desiredCamZ - camera.position.z) * 6 * dt;
  camera.lookAt(player.position.x, player.position.y + 1.1, player.position.z - 1.5);

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
