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
  slapLines: [
    "OWW Bbu!! Why did you slap me?! 😭👋",
    "Hey! That slap had 100% momo chutney power! 😵‍💫",
    "Okay okay I surrender, Birthday Queen!! 🏳️😂"
  ],
  punchLines: [
    "KAPOW!! Bbu's punch sent me flying!! 👊💥",
    "Aarti!! My glasses almost flew off!! 👓💫",
    "Note to self: NEVER eat Bbu's last momo! 🥟😭"
  ],
  bridgeUnlockLine: "Yay Aarti! You got all the treats! Cross the golden bridge — I'm waiting at the birthday cake for our cake cutting ceremony, Bbu! 🎂✨",
  cakeCeremonyLines: [
    "Happy Birthday, my sweetest Bbu! 🎂💖",
    "Even though we're miles apart and I can't be right beside you to cut the cake today, my heart is always with you...",
    "I promise one day soon we will celebrate together and cut our birthday cake side by side! 🕯️✨",
    "Make a wish and blow out the candle, Bbu — now let's cut the cake together! 🍰🎉"
  ],
  afterFeedLine: "Mmm, so sweet! Thank you Bbu!! 😋🍰 Now come here and give me a big birthday hug! 🤗💖",
  afterHugLine: "Best birthday hug ever, Bbu! ❤️ Tap ✨ to read your birthday letter!",

  finalBirthdayMessage:
    "Happy Birthday, Bbu! 🎂 Even though distance keeps us apart today and I can't be there in person to cut the cake with you, know that I am always right beside you in spirit. One day soon, we will celebrate side by side and cut our birthday cake together! Until then, keep smiling, enjoy all the momos and ice cream in the world, and have the happiest birthday, my favorite person! ❤️"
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
//  WEB AUDIO SOUND EFFECTS ENGINE (Zero External Audio Files)
// ==========================================================
let soundEnabled = true;
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

document.getElementById("soundToggleBtn").addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  document.getElementById("soundToggleBtn").textContent = soundEnabled ? "🔊" : "🔇";
  if (soundEnabled) initAudio();
});

function playSFX(type) {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;

  if (type === "SLAP") {
    // Crisp snappy hand-slap noise burst + high pop
    const bufferSize = audioCtx.sampleRate * 0.14;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.025));
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1650, now);
    filter.Q.setValueAtTime(1.4, now);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.95, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(now);

    // Quick pitch smack transient
    const osc = audioCtx.createOscillator();
    const oGain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.07);
    oGain.gain.setValueAtTime(0.5, now);
    oGain.gain.exponentialRampToValueAtTime(0.01, now + 0.07);
    osc.connect(oGain);
    oGain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  } else if (type === "PUNCH") {
    // Heavy comic punch thud + impact crunch
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.22);
    gain.gain.setValueAtTime(0.95, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.23);

    // Impact crunch noise
    const bufLen = audioCtx.sampleRate * 0.12;
    const buf = audioCtx.createBuffer(1, bufLen, audioCtx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.03));
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(750, now);
    const nGain = audioCtx.createGain();
    nGain.gain.setValueAtTime(0.6, now);
    nGain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
    src.connect(lp);
    lp.connect(nGain);
    nGain.connect(audioCtx.destination);
    src.start(now);
  } else if (type === "CAKE_CUT") {
    // Soft metallic knife shimmer + gentle slice sound + celebratory birthday melody!
    const sliceOsc = audioCtx.createOscillator();
    const sliceGain = audioCtx.createGain();
    sliceOsc.type = "sine";
    sliceOsc.frequency.setValueAtTime(2400, now);
    sliceOsc.frequency.exponentialRampToValueAtTime(980, now + 0.28);
    sliceGain.gain.setValueAtTime(0.22, now);
    sliceGain.gain.exponentialRampToValueAtTime(0.005, now + 0.28);
    sliceOsc.connect(sliceGain);
    sliceGain.connect(audioCtx.destination);
    sliceOsc.start(now);
    sliceOsc.stop(now + 0.3);

    // Soft sponge-cake slice noise
    const sLen = audioCtx.sampleRate * 0.35;
    const sBuf = audioCtx.createBuffer(1, sLen, audioCtx.sampleRate);
    const sd = sBuf.getChannelData(0);
    for (let i = 0; i < sLen; i++) {
      sd[i] = (Math.random() * 2 - 1) * Math.sin((i / sLen) * Math.PI) * 0.35;
    }
    const sSrc = audioCtx.createBufferSource();
    sSrc.buffer = sBuf;
    const bp = audioCtx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(900, now + 0.15);
    const sGain = audioCtx.createGain();
    sGain.gain.setValueAtTime(0.45, now + 0.15);
    sGain.gain.exponentialRampToValueAtTime(0.01, now + 0.55);
    sSrc.connect(bp);
    bp.connect(sGain);
    sGain.connect(audioCtx.destination);
    sSrc.start(now + 0.15);

    // "Happy Birthday to You" celebratory chime notes after slice!
    const notes = [
      [523.25, 0.55, 0.18], // C5
      [523.25, 0.76, 0.18], // C5
      [587.33, 0.98, 0.32], // D5
      [523.25, 1.34, 0.32], // C5
      [698.46, 1.70, 0.32], // F5
      [659.25, 2.06, 0.55]  // E5
    ];
    notes.forEach(([freq, delay, dur]) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(freq, now + delay);
      g.gain.setValueAtTime(0.001, now + delay);
      g.gain.linearRampToValueAtTime(0.32, now + delay + 0.03);
      g.gain.exponentialRampToValueAtTime(0.005, now + delay + dur);
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start(now + delay);
      o.stop(now + delay + dur + 0.02);
    });
  } else if (type === "BLOW") {
    // Candle whoosh blow sound
    const bLen = audioCtx.sampleRate * 0.35;
    const bBuf = audioCtx.createBuffer(1, bLen, audioCtx.sampleRate);
    const bd = bBuf.getChannelData(0);
    for (let i = 0; i < bLen; i++) bd[i] = (Math.random() * 2 - 1) * Math.sin((i / bLen) * Math.PI);
    const src = audioCtx.createBufferSource();
    src.buffer = bBuf;
    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(520, now);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.55, now);
    g.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
    src.connect(lp);
    lp.connect(g);
    g.connect(audioCtx.destination);
    src.start(now);
  } else if (type === "COLLECT") {
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(587.33, now);
    o.frequency.setValueAtTime(880, now + 0.08);
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.005, now + 0.22);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start(now);
    o.stop(now + 0.23);
  } else if (type === "JUMP") {
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(260, now);
    o.frequency.exponentialRampToValueAtTime(540, now + 0.14);
    g.gain.setValueAtTime(0.2, now);
    g.gain.exponentialRampToValueAtTime(0.005, now + 0.15);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start(now);
    o.stop(now + 0.16);
  } else if (type === "STRIKE") {
    [440, 554.37, 659.25, 880].forEach((f, idx) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(f, now + idx * 0.06);
      g.gain.setValueAtTime(0.25, now + idx * 0.06);
      g.gain.exponentialRampToValueAtTime(0.005, now + idx * 0.06 + 0.25);
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start(now + idx * 0.06);
      o.stop(now + idx * 0.06 + 0.26);
    });
  } else if (type === "HUG") {
    // Warm major-7th romantic harp/bell chord
    [523.25, 659.25, 783.99, 987.77].forEach((f, idx) => {
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, now + idx * 0.08);
      g.gain.setValueAtTime(0.001, now + idx * 0.08);
      g.gain.linearRampToValueAtTime(0.22, now + idx * 0.08 + 0.05);
      g.gain.exponentialRampToValueAtTime(0.004, now + idx * 0.08 + 1.1);
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start(now + idx * 0.08);
      o.stop(now + idx * 0.08 + 1.15);
    });
  }
}

// ==========================================================
//  THREE.JS 3D SCENE SETUP
// ==========================================================
const canvas = document.getElementById("threeCanvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xd8f3dc);
scene.fog = new THREE.FogExp2(0xd8f3dc, 0.013);

const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 140);
camera.position.set(0, 8, 12);

// Lighting
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x52b788, 0.95);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xfff8f0, 0.95);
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
const rimLight = new THREE.DirectionalLight(0xffd166, 0.45);
rimLight.position.set(-14, 14, -18);
scene.add(rimLight);

// ==========================================================
//  BUILD HIGH-DETAIL 3D AVATARS (AARTI & ALOK)
// ==========================================================
function createFloralKurtiTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d");

  // Pale sage-green base matching Aarti's outfit
  g.fillStyle = "#b8d8a8";
  g.fillRect(0, 0, 256, 256);

  // Subtle embroidered floral motifs
  g.strokeStyle = "#94bc82";
  g.lineWidth = 2;
  g.fillStyle = "#d4ecc7";
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 6; col++) {
      const cx = col * 44 + (row % 2) * 22 + 12;
      const cy = row * 44 + 14;
      for (let p = 0; p < 5; p++) {
        const ang = (p * Math.PI * 2) / 5;
        g.beginPath();
        g.ellipse(
          cx + Math.cos(ang) * 7,
          cy + Math.sin(ang) * 7,
          5,
          3,
          ang,
          0,
          Math.PI * 2
        );
        g.fill();
        g.stroke();
      }
      g.beginPath();
      g.arc(cx, cy, 2.5, 0, Math.PI * 2);
      g.fillStyle = "#88b077";
      g.fill();
      g.fillStyle = "#d4ecc7";
    }
  }

  // Embroidered hem border
  g.fillStyle = "#9ec48d";
  g.fillRect(0, 232, 256, 24);
  g.strokeStyle = "#7ea66d";
  g.strokeRect(2, 234, 252, 20);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createGirlAvatar() {
  const group = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf6c6a8, roughness: 0.55 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1e1514, roughness: 0.65 });
  const kurtiTex = createFloralKurtiTexture();
  const suitMat = new THREE.MeshStandardMaterial({ map: kurtiTex, roughness: 0.55 });
  const salwarMat = new THREE.MeshStandardMaterial({ color: 0xb5d6a6, roughness: 0.6 });
  const dupattaMat = new THREE.MeshStandardMaterial({
    color: 0xcce8be,
    roughness: 0.45,
    side: THREE.DoubleSide
  });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf4c430, metalness: 0.65, roughness: 0.25 });

  // Embroidered Sleeveless Kurti Torso + Flared Hem
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.36, 0.62, 20), suitMat);
  torso.position.y = 1.12;
  torso.castShadow = true;
  group.add(torso);

  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.48, 0.52, 20), suitMat);
  skirt.position.y = 0.58;
  skirt.castShadow = true;
  group.add(skirt);

  // Delicate Kurti Shoulder Straps
  const strapGeo = new THREE.BoxGeometry(0.05, 0.14, 0.22);
  const strapL = new THREE.Mesh(strapGeo, suitMat);
  strapL.position.set(-0.2, 1.44, 0);
  const strapR = strapL.clone();
  strapR.position.x = 0.2;
  group.add(strapL, strapR);

  // Choker-style Draped Dupatta Scarf + Flowing Back Pallu
  const scarfCollar = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.065, 12, 24), dupattaMat);
  scarfCollar.rotation.x = Math.PI / 2;
  scarfCollar.scale.set(1.05, 1.0, 1.35);
  scarfCollar.position.set(0, 1.44, 0.02);
  group.add(scarfCollar);

  const dupattaBack = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.98, 0.03), dupattaMat);
  dupattaBack.position.set(-0.24, 0.94, -0.26);
  dupattaBack.rotation.set(0.22, 0.15, 0.12);
  dupattaBack.castShadow = true;
  group.add(dupattaBack);

  // Arms + Hands + Golden Bangle
  const armL = new THREE.Group();
  const upperArmL = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.058, 0.52, 12), skinMat);
  upperArmL.position.y = -0.24;
  const handL = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), skinMat);
  handL.position.y = -0.5;
  const bangle = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.014, 8, 16), goldMat);
  bangle.rotation.x = Math.PI / 2;
  bangle.position.y = -0.43;
  armL.add(upperArmL, handL, bangle);
  armL.position.set(-0.36, 1.38, 0);
  armL.rotation.z = 0.18;

  const armR = new THREE.Group();
  const upperArmR = upperArmL.clone();
  const handR = handL.clone();
  armR.add(upperArmR, handR);
  armR.position.set(0.36, 1.38, 0);
  armR.rotation.z = -0.18;
  group.add(armL, armR);

  // Salwar Legs + Cute Golden Jutti Shoes
  const legL = new THREE.Group();
  const pantL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.36, 12), salwarMat);
  pantL.position.y = -0.16;
  const shoeL = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), goldMat);
  shoeL.scale.set(0.95, 0.55, 1.45);
  shoeL.position.set(0, -0.34, 0.04);
  legL.add(pantL, shoeL);
  legL.position.set(-0.16, 0.38, 0);

  const legR = legL.clone();
  legR.position.set(0.16, 0.38, 0);
  group.add(legL, legR);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 12), skinMat);
  neck.position.y = 1.48;
  group.add(neck);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 24), skinMat);
  head.position.y = 1.88;
  head.castShadow = true;
  group.add(head);

  // Layered Shoulder-Length Dark Hair (positioned cleanly behind her face!)
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.485, 24, 24), hairMat);
  hairCap.position.set(0, 1.93, -0.08);
  group.add(hairCap);

  // Parted front bangs curving neatly over forehead
  const bangL = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), hairMat);
  bangL.scale.set(1.15, 0.55, 0.7);
  bangL.position.set(-0.21, 2.15, 0.28);
  bangL.rotation.z = 0.25;
  const bangR = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), hairMat);
  bangR.scale.set(1.15, 0.55, 0.7);
  bangR.position.set(0.21, 2.15, 0.28);
  bangR.rotation.z = -0.25;
  group.add(bangL, bangR);

  // Flowing back hair curtain behind shoulders (never blocking chin/neck!)
  const hairBackFlow = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.54, 0.88, 20), hairMat);
  hairBackFlow.scale.set(1.05, 1.0, 0.62);
  hairBackFlow.position.set(0, 1.48, -0.26);
  hairBackFlow.castShadow = true;
  group.add(hairBackFlow);

  // Soft Side Hair Locks hanging down beside her ears/cheeks
  const sideLockGeo = new THREE.CylinderGeometry(0.09, 0.055, 0.52, 12);
  const sideLockL = new THREE.Mesh(sideLockGeo, hairMat);
  sideLockL.position.set(-0.42, 1.56, 0.04);
  sideLockL.rotation.set(0.05, 0, 0.12);
  const sideLockR = new THREE.Mesh(sideLockGeo, hairMat);
  sideLockR.position.set(0.42, 1.56, 0.04);
  sideLockR.rotation.set(0.05, 0, -0.12);
  group.add(sideLockL, sideLockR);

  // Golden Drop Earring
  const earring = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.13, 8), goldMat);
  earring.position.set(0.44, 1.72, 0.05);
  group.add(earring);

  // Expressive Eyes with White Sparkle Catchlights
  const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const irisMat = new THREE.MeshBasicMaterial({ color: 0x241614 });

  [-0.155, 0.155].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 12), irisMat);
    eye.scale.set(1.05, 1.15, 0.65);
    eye.position.set(ex, 1.88, 0.41);

    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), eyeWhiteMat);
    glint.position.set(ex + 0.022, 1.905, 0.445);
    group.add(eye, glint);
  });

  // Defined Eyebrows
  const browMat = new THREE.MeshBasicMaterial({ color: 0x1a1110 });
  const browL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.026, 0.03), browMat);
  browL.position.set(-0.16, 1.99, 0.41);
  browL.rotation.z = 0.08;
  const browR = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.026, 0.03), browMat);
  browR.position.set(0.16, 1.99, 0.41);
  browR.rotation.z = -0.08;
  group.add(browL, browR);

  // Tiny Bindi + Nose Pin + Sweet Smile + Rosy Blush
  const bindi = new THREE.Mesh(
    new THREE.SphereGeometry(0.015, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0x2b1d1b })
  );
  bindi.position.set(0, 1.97, 0.445);

  const nosePin = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), goldMat);
  nosePin.position.set(-0.048, 1.81, 0.455);

  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.065, 0.016, 8, 16, Math.PI),
    new THREE.MeshBasicMaterial({ color: 0xd94e67 })
  );
  smile.rotation.x = Math.PI;
  smile.position.set(0, 1.74, 0.43);

  const blushMat = new THREE.MeshBasicMaterial({ color: 0xff85a1 });
  const blushL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), blushMat);
  blushL.scale.set(1.25, 0.55, 0.4);
  blushL.position.set(-0.25, 1.79, 0.38);
  const blushR = blushL.clone();
  blushR.position.x = 0.25;

  group.add(bindi, nosePin, smile, blushL, blushR);

  group.userData = { legL, legR, armL, armR, dupattaTail: dupattaBack };
  return group;
}

function createAlokAvatar() {
  const group = new THREE.Group();

  // Styled closely after Alok's photo: voluminous curly black hair, clear-frame square glasses,
  // defined brows, light mustache & goatee, open-collar black zip jacket over black tee
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf6cbb0, roughness: 0.52 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x161313, roughness: 0.85 });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0x232529, roughness: 0.65 });
  const teeMat = new THREE.MeshStandardMaterial({ color: 0x111214, roughness: 0.8 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x262936, roughness: 0.7 });
  const zipperMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.25 });
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.72,
    roughness: 0.15
  });
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.22,
    roughness: 0.1
  });

  // Black Inner T-Shirt + Open Black Denim/Cotton Jacket Panels
  const innerShirt = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.37, 1.04, 18), teeMat);
  innerShirt.position.y = 0.9;
  innerShirt.castShadow = true;
  group.add(innerShirt);

  // Left & Right Jacket Panels + Open Collar + Silver Zipper Teeth
  const panelGeo = new THREE.CylinderGeometry(0.365, 0.395, 1.02, 16, 1, false, 0.22, Math.PI * 0.86);
  const jacketShell = new THREE.Mesh(panelGeo, jacketMat);
  jacketShell.position.y = 0.9;
  jacketShell.rotation.y = Math.PI * 0.07;
  jacketShell.castShadow = true;
  group.add(jacketShell);

  const collarL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.22), jacketMat);
  collarL.position.set(-0.22, 1.43, 0.06);
  collarL.rotation.set(0.25, 0.2, 0.25);
  const collarR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.22), jacketMat);
  collarR.position.set(0.22, 1.43, 0.06);
  collarR.rotation.set(0.25, -0.2, -0.25);
  group.add(collarL, collarR);

  // Metallic Zipper Strips on both open edges
  const zipL = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.92, 0.03), zipperMat);
  zipL.position.set(-0.11, 0.88, 0.36);
  const zipR = zipL.clone();
  zipR.position.x = 0.11;
  group.add(zipL, zipR);

  // Sleeves + Hands
  const armGeo = new THREE.CylinderGeometry(0.085, 0.075, 0.56, 12);
  const armL = new THREE.Mesh(armGeo, jacketMat);
  armL.position.set(-0.42, 1.12, 0);
  armL.rotation.z = 0.16;
  const handL = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 10), skinMat);
  handL.position.set(-0.47, 0.83, 0);

  const armR = new THREE.Mesh(armGeo, jacketMat);
  armR.position.set(0.42, 1.12, 0);
  armR.rotation.z = -0.16;
  const handR = handL.clone();
  handR.position.set(0.47, 0.83, 0);
  group.add(armL, handL, armR, handR);

  // Pants & Sneakers
  const sneakerMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
  [-0.17, 0.17].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.1, 0.42, 12), pantsMat);
    leg.position.set(lx, 0.25, 0);
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 10), sneakerMat);
    shoe.scale.set(0.95, 0.58, 1.5);
    shoe.position.set(lx, 0.06, 0.04);
    group.add(leg, shoe);
  });

  // Neck & Head
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.18, 12), skinMat);
  neck.position.y = 1.48;
  group.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 24), skinMat);
  head.position.y = 1.88;
  head.castShadow = true;
  group.add(head);

  // Full Curly Hair Mop (multi-layered textured curls on top & sides)
  const curlPositions = [
    [0, 2.30, 0.02, 0.34],
    [-0.22, 2.26, 0.12, 0.27],
    [0.22, 2.26, 0.12, 0.27],
    [-0.08, 2.34, 0.20, 0.24],
    [0.12, 2.33, 0.19, 0.24],
    [-0.35, 2.12, 0.04, 0.26],
    [0.35, 2.12, 0.04, 0.26],
    [-0.38, 1.96, -0.06, 0.23],
    [0.38, 1.96, -0.06, 0.23],
    [0, 2.18, -0.24, 0.34],
    [-0.24, 2.10, -0.22, 0.28],
    [0.24, 2.10, -0.22, 0.28],
    [0, 1.90, -0.34, 0.30]
  ];
  curlPositions.forEach(([cx, cy, cz, cr]) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(cr, 12, 12), hairMat);
    puff.position.set(cx, cy, cz);
    puff.castShadow = true;
    group.add(puff);
  });

  // Clear-Frame Square Spectacles (rims + lenses + bridge + temple arms)
  [-0.155, 0.155].forEach((gx) => {
    const topRim = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.024, 0.03), frameMat);
    topRim.position.set(gx, 1.96, 0.44);
    const botRim = topRim.clone();
    botRim.position.y = 1.81;
    const outerRim = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.17, 0.03), frameMat);
    outerRim.position.set(gx + (gx < 0 ? -0.11 : 0.11), 1.885, 0.44);
    const innerRim = outerRim.clone();
    innerRim.position.x = gx + (gx < 0 ? 0.11 : -0.11);
    const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.14), lensMat);
    lens.position.set(gx, 1.885, 0.442);
    group.add(topRim, botRim, outerRim, innerRim, lens);
  });

  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.024, 0.03), frameMat);
  bridge.position.set(0, 1.92, 0.45);
  group.add(bridge);

  // Expressive Eyes & Thick Eyebrows
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x181211 });
  const eyeWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });
  [-0.155, 0.155].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 10), eyeMat);
    eye.position.set(ex, 1.885, 0.42);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 8), eyeWhite);
    glint.position.set(ex + 0.016, 1.902, 0.45);
    group.add(eye, glint);
  });

  const browMat = new THREE.MeshBasicMaterial({ color: 0x161211 });
  const browL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.034, 0.03), browMat);
  browL.position.set(-0.155, 1.99, 0.42);
  browL.rotation.z = 0.06;
  const browR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.034, 0.03), browMat);
  browR.position.set(0.155, 1.99, 0.42);
  browR.rotation.z = -0.06;
  group.add(browL, browR);

  // Light Mustache, Chin Goatee & Warm Smile
  const facialHairMat = new THREE.MeshStandardMaterial({ color: 0x221c1a, roughness: 0.9 });
  const stacheL = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.022, 0.025), facialHairMat);
  stacheL.position.set(-0.055, 1.765, 0.44);
  stacheL.rotation.z = 0.14;
  const stacheR = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.022, 0.025), facialHairMat);
  stacheR.position.set(0.055, 1.765, 0.44);
  stacheR.rotation.z = -0.14;

  const goatee = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), facialHairMat);
  goatee.scale.set(1.2, 0.55, 0.55);
  goatee.position.set(0, 1.60, 0.37);

  const smile = new THREE.Mesh(
    new THREE.TorusGeometry(0.06, 0.014, 8, 16, Math.PI),
    new THREE.MeshBasicMaterial({ color: 0x9e5a4a })
  );
  smile.rotation.x = Math.PI;
  smile.position.set(0, 1.72, 0.435);

  group.add(stacheL, stacheR, goatee, smile);
  group.userData = { armL, armR };

  return group;
}

// ==========================================================
//  BUILD THE 3D FLOATING ISLANDS & LUSH GREENERY
// ==========================================================
function createGrassTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d");

  // Deep lush botanical meadow green
  g.fillStyle = "#2d8a4e";
  g.fillRect(0, 0, 256, 256);

  // Rich natural moss, clover & emerald grass variation
  const shades = ["#1b6ca8", "#237a42", "#3da35d", "#1e6036", "#52b788"];
  for (let i = 0; i < 220; i++) {
    g.fillStyle = shades[i % shades.length];
    g.globalAlpha = 0.35;
    g.beginPath();
    g.arc(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 14, 0, Math.PI * 2);
    g.fill();
  }
  // Tiny grass blade strokes
  g.globalAlpha = 0.55;
  g.strokeStyle = "#2d6a4f";
  g.lineWidth = 2;
  for (let i = 0; i < 160; i++) {
    const gx = Math.random() * 256;
    const gy = Math.random() * 256;
    g.beginPath();
    g.moveTo(gx, gy);
    g.lineTo(gx - 2, gy - 7);
    g.moveTo(gx, gy);
    g.lineTo(gx + 3, gy - 6);
    g.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

const grassTex = createGrassTexture();
const platforms = []; // { minX, maxX, minZ, maxZ, y }

function addPlatform(x, y, z, w, d, color, useGrass = true) {
  const geo = new THREE.BoxGeometry(w, 1.2, d);
  const topMat = useGrass
    ? new THREE.MeshStandardMaterial({ map: grassTex, color, roughness: 0.78 })
    : new THREE.MeshStandardMaterial({ color, roughness: 0.65 });
  const dirtMat = new THREE.MeshStandardMaterial({ color: 0x8d5b4c, roughness: 0.9 });
  const mats = [dirtMat, dirtMat, topMat, dirtMat, dirtMat, dirtMat];

  const mesh = new THREE.Mesh(geo, mats);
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

// Island 1: Lush Green Starting Meadow
addPlatform(0, 0, 0, 14, 14, 0x74c69d, true);

// Garden Moss & Wood Stepping Bridge
addPlatform(0, 0, -9, 4.0, 6, 0x52b788, true);

// Island 2: Emerald Momo Bowling & Treat Plaza
addPlatform(0, 0, -19, 16, 16, 0x52b788, true);

// Golden Rainbow Bridge to Finale Cake Island
const finaleBridgeMesh = addPlatform(0, 0, -29.5, 3.8, 7, 0xffd166, false);
const finaleBridgeData = platforms[platforms.length - 1];
finaleBridgeMesh.visible = false;
finaleBridgeData.disabled = true;

// Island 3: Garden Birthday Cake Pedestal Island
addPlatform(0, 0, -39, 14, 14, 0x52b788, true);

// Lush Green & Blossom Trees
function addTree(x, z, blossom = false) {
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.34, 1.5, 12),
    new THREE.MeshStandardMaterial({ color: 0x7f4f24, roughness: 0.85 })
  );
  trunk.position.set(x, 0.75, z);
  trunk.castShadow = true;
  scene.add(trunk);

  const leafColors = blossom ? [0xff8fab, 0xffb3c6, 0xffccd5] : [0x2d6a4f, 0x40916c, 0x52b788];
  const puffs = [
    [0, 2.1, 0, 1.05],
    [-0.55, 1.85, 0.35, 0.75],
    [0.55, 1.85, 0.35, 0.75],
    [0, 1.9, -0.55, 0.8],
    [0, 2.65, 0, 0.72]
  ];
  puffs.forEach(([px, py, pz, pr], idx) => {
    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(pr, 14, 14),
      new THREE.MeshStandardMaterial({ color: leafColors[idx % leafColors.length], roughness: 0.72 })
    );
    crown.position.set(x + px, py, z + pz);
    crown.castShadow = true;
    scene.add(crown);
  });
}

// Scatter lush emerald forest trees & occasional pink blossoms around island edges
addTree(-5.4, -4.8, false);
addTree(5.4, -4.8, false);
addTree(-5.5, 4.6, false);
addTree(5.5, 4.6, true);
addTree(-6.2, 0.0, false);
addTree(6.2, -0.5, false);
addTree(-6.6, -13.5, false);
addTree(6.6, -13.5, false);
addTree(-6.6, -24.5, true);
addTree(6.6, -24.5, false);
addTree(-6.8, -19.0, false);
addTree(6.8, -19.0, false);
addTree(-5.4, -43.5, false);
addTree(5.4, -43.5, false);
addTree(-5.6, -35.0, true);
addTree(5.6, -35.0, false);

// Add background scenic green floating hills for deep nature immersion!
const scenicHills = [
  [-18, -6, -10, 7],
  [19, -5, -14, 8],
  [-21, -7, -28, 9],
  [20, -6, -32, 7.5],
  [0, -9, -55, 11]
];
scenicHills.forEach(([hx, hy, hz, hr]) => {
  const hillTop = new THREE.Mesh(
    new THREE.CylinderGeometry(hr, hr * 0.7, 3.5, 18),
    new THREE.MeshStandardMaterial({ color: 0x40916c, roughness: 0.85 })
  );
  hillTop.position.set(hx, hy, hz);
  scene.add(hillTop);
  // Put mini trees on distant hills
  const miniTrunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.35, 1.8, 8),
    new THREE.MeshStandardMaterial({ color: 0x6f4518 })
  );
  miniTrunk.position.set(hx, hy + 2.4, hz);
  const miniCrown = new THREE.Mesh(
    new THREE.SphereGeometry(1.6, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0x2d6a4f })
  );
  miniCrown.position.set(hx, hy + 3.9, hz);
  scene.add(miniTrunk, miniCrown);
});

// Add 3D Grass Tufts, Bushes & Garden Rocks for rich greenery!
function addGreeneryCluster(x, z) {
  const bushMat = new THREE.MeshStandardMaterial({ color: 0x40916c, roughness: 0.75 });
  const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 10), bushMat);
  b1.scale.set(1.2, 0.8, 1.2);
  b1.position.set(x, 0.25, z);
  b1.castShadow = true;

  const b2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0x74c69d, roughness: 0.7 })
  );
  b2.position.set(x + 0.32, 0.2, z + 0.18);
  scene.add(b1, b2);
}

function addGrassBladeTuft(x, z) {
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.7 });
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.34, 5), bladeMat);
    const ang = (i * Math.PI) / 2;
    blade.position.set(x + Math.cos(ang) * 0.08, 0.16, z + Math.sin(ang) * 0.08);
    blade.rotation.set(Math.sin(ang) * 0.25, 0, -Math.cos(ang) * 0.25);
    scene.add(blade);
  }
}

const bushSpots = [
  [-4.6, 1.5], [4.7, 1.2], [-3.8, -5.2], [4.1, -5.0],
  [-6.2, -19.0], [6.2, -19.0], [-5.4, -24.8], [5.4, -24.8],
  [-4.8, -36.0], [4.8, -36.0], [-4.2, -43.5], [4.2, -43.5]
];
bushSpots.forEach(([bx, bz]) => addGreeneryCluster(bx, bz));

const tuftSpots = [
  [-2.2, 4.4], [2.4, 4.1], [-4.0, -1.8], [3.9, -2.5], [-1.8, -4.8], [2.1, -4.5],
  [-3.1, 2.2], [3.3, 1.8], [-1.2, 5.2], [1.5, 5.0], [-5.0, -2.2], [5.1, -2.0],
  [-4.8, -15.5], [4.9, -16.2], [-3.5, -23.5], [3.8, -23.2], [-5.2, -21.0], [5.2, -21.5],
  [-3.2, -37.5], [3.4, -38.0], [-2.5, -42.5], [2.7, -42.2], [-4.5, -40.5], [4.5, -40.5]
];
tuftSpots.forEach(([tx, tz]) => addGrassBladeTuft(tx, tz));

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
//  BIRTHDAY CAKE CEREMONY PEDESTAL (FINALE)
// ==========================================================
const cakeGroup = new THREE.Group();
const pedestal = new THREE.Mesh(
  new THREE.CylinderGeometry(1.45, 1.65, 0.85, 24),
  new THREE.MeshStandardMaterial({ color: 0xfffdf9, roughness: 0.5 })
);
pedestal.position.y = 0.425;
pedestal.receiveShadow = true;

// Golden Cake Platter
const platter = new THREE.Mesh(
  new THREE.CylinderGeometry(1.12, 1.05, 0.08, 24),
  new THREE.MeshStandardMaterial({ color: 0xffd166, metalness: 0.45, roughness: 0.3 })
);
platter.position.y = 0.88;

// Two-tier Cake (Left Half + Right Half that separates when cut!)
const cakeLeftHalf = new THREE.Group();
const lowerLeft = new THREE.Mesh(
  new THREE.CylinderGeometry(0.92, 0.92, 0.48, 24, 1, false, 0, Math.PI),
  new THREE.MeshStandardMaterial({ color: 0xff8fab, roughness: 0.45 })
);
lowerLeft.position.y = 1.15;
const upperLeft = new THREE.Mesh(
  new THREE.CylinderGeometry(0.62, 0.62, 0.38, 24, 1, false, 0, Math.PI),
  new THREE.MeshStandardMaterial({ color: 0xffccd5, roughness: 0.45 })
);
upperLeft.position.y = 1.56;
cakeLeftHalf.add(lowerLeft, upperLeft);

const cakeRightHalf = new THREE.Group();
const lowerRight = new THREE.Mesh(
  new THREE.CylinderGeometry(0.92, 0.92, 0.48, 24, 1, false, Math.PI, Math.PI),
  new THREE.MeshStandardMaterial({ color: 0xff8fab, roughness: 0.45 })
);
lowerRight.position.y = 1.15;
const upperRight = new THREE.Mesh(
  new THREE.CylinderGeometry(0.62, 0.62, 0.38, 24, 1, false, Math.PI, Math.PI),
  new THREE.MeshStandardMaterial({ color: 0xffccd5, roughness: 0.45 })
);
upperRight.position.y = 1.56;
cakeRightHalf.add(lowerRight, upperRight);

// Birthday Candle & Glowing Flame
const candle = new THREE.Mesh(
  new THREE.CylinderGeometry(0.055, 0.055, 0.42, 12),
  new THREE.MeshStandardMaterial({ color: 0xffd166 })
);
candle.position.y = 1.94;
const flame = new THREE.Mesh(
  new THREE.SphereGeometry(0.095, 10, 10),
  new THREE.MeshBasicMaterial({ color: 0xff9f1c })
);
flame.position.y = 2.22;

// 3D Cake Cutting Knife floating beside the cake
const cakeKnife = new THREE.Group();
const blade = new THREE.Mesh(
  new THREE.BoxGeometry(0.04, 0.14, 0.78),
  new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.85, roughness: 0.2 })
);
blade.position.z = 0.25;
const handle = new THREE.Mesh(
  new THREE.CylinderGeometry(0.055, 0.06, 0.34, 10),
  new THREE.MeshStandardMaterial({ color: 0xe05772, roughness: 0.4 })
);
handle.rotation.x = Math.PI / 2;
handle.position.z = -0.28;
cakeKnife.add(blade, handle);
cakeKnife.position.set(0, 2.35, 0.65);
cakeKnife.rotation.x = 0.2;

cakeGroup.add(pedestal, platter, cakeLeftHalf, cakeRightHalf, candle, flame, cakeKnife);
cakeGroup.position.set(0, 0, -40);
scene.add(cakeGroup);

// 3D Cake Slice for Aarti to feed Alok
const cakeSliceMesh = new THREE.Group();
const sliceBase = new THREE.Mesh(
  new THREE.BoxGeometry(0.28, 0.22, 0.34),
  new THREE.MeshStandardMaterial({ color: 0xff8fab, roughness: 0.45 })
);
const sliceCream = new THREE.Mesh(
  new THREE.BoxGeometry(0.29, 0.06, 0.35),
  new THREE.MeshStandardMaterial({ color: 0xfff8eb, roughness: 0.35 })
);
sliceCream.position.y = 0.12;
const cherry = new THREE.Mesh(
  new THREE.SphereGeometry(0.055, 8, 8),
  new THREE.MeshStandardMaterial({ color: 0xe01e37 })
);
cherry.position.set(0, 0.18, 0.06);
cakeSliceMesh.add(sliceBase, sliceCream, cherry);
cakeSliceMesh.visible = false;
scene.add(cakeSliceMesh);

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
let ceremonyStage = "NONE"; // NONE, TALKING, READY_TO_CUT, CUTTING, READY_TO_FEED, FEEDING, READY_TO_HUG, HUGGING, DONE
let ceremonyTimer = 0;
let hugTimer = 0;

// Blooming Flower Trail behind her footsteps (signature detail from the video!)
const flowers = [];
const flowerColors = [0xff758f, 0xffd166, 0xa0c4ff, 0xcaffbf, 0xffadad];
let flowerSpawnDist = 0;

function spawnFlower(x, z) {
  const flower = new THREE.Group();
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.28, 6),
    new THREE.MeshBasicMaterial({ color: 0x2d6a4f })
  );
  stem.position.y = 0.14;
  flower.add(stem);

  const pColor = flowerColors[Math.floor(Math.random() * flowerColors.length)];
  const pMat = new THREE.MeshBasicMaterial({ color: pColor });
  for (let p = 0; p < 5; p++) {
    const ang = (p * Math.PI * 2) / 5;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 8), pMat);
    petal.scale.set(1.1, 0.45, 1.1);
    petal.position.set(Math.cos(ang) * 0.11, 0.29, Math.sin(ang) * 0.11);
    flower.add(petal);
  }
  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.065, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xffd166 })
  );
  center.position.y = 0.30;
  flower.add(center);

  flower.position.set(x + (Math.random() - 0.5) * 0.55, 0, z + (Math.random() - 0.5) * 0.55);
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
    if (ceremonyStage === "TALKING") {
      ceremonyStage = "READY_TO_CUT";
    }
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
    playSFX("JUMP");
  }
}

// ==========================================================
//  PLAYFUL SLAP & PUNCH COMBAT SYSTEM
// ==========================================================
let alokHits = 0;
const attackState = {
  type: null, // "SLAP" or "PUNCH"
  timer: 0
};
const alokPhysics = {
  vx: 0,
  vy: 0,
  vz: 0,
  spin: 0,
  stunTimer: 0
};
const hitParticles = [];

function showComicHitPopup(label) {
  const el = document.createElement("div");
  el.className = "comic-hit";
  el.textContent = label;
  document.getElementById("game-container").appendChild(el);
  setTimeout(() => el.remove(), 680);
}

function spawnHitStars(x, y, z, color) {
  for (let i = 0; i < 12; i++) {
    const star = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.14, 0),
      new THREE.MeshBasicMaterial({ color })
    );
    star.position.set(x, y, z);
    const ang = (Math.PI * 2 * i) / 12;
    const spd = 2.5 + Math.random() * 3.0;
    scene.add(star);
    hitParticles.push({
      mesh: star,
      vx: Math.cos(ang) * spd,
      vy: 2.5 + Math.random() * 2.5,
      vz: Math.sin(ang) * spd,
      life: 0.65
    });
  }
}

function performAttack(type) {
  if (!gameStarted || attackState.timer > 0) return;
  attackState.type = type;
  attackState.timer = 0.34;

  // Face Alok automatically if close so hits feel super responsive on mobile!
  const toAlok = new THREE.Vector3().subVectors(alokNPC.position, player.position);
  toAlok.y = 0;
  const dist = toAlok.length();

  if (dist < 3.2) {
    player.rotation.y = Math.atan2(toAlok.x, toAlok.z);
    const dir = dist > 0.01 ? toAlok.normalize() : new THREE.Vector3(0, 0, -1);

    alokHits++;
    document.getElementById("hitCount").textContent = alokHits;

    if (type === "SLAP") {
      playSFX("SLAP");
      alokPhysics.vx = dir.x * 6.5;
      alokPhysics.vz = dir.z * 6.5;
      alokPhysics.vy = 3.2;
      alokPhysics.spin = 14;
      alokPhysics.stunTimer = 0.65;
      showComicHitPopup("SLAP!! 👋💥");
      spawnHitStars(alokNPC.position.x, 1.8, alokNPC.position.z, 0xff8fab);
      const line = CONFIG.slapLines[(alokHits - 1) % CONFIG.slapLines.length];
      showDialogue([line]);
    } else {
      playSFX("PUNCH");
      alokPhysics.vx = dir.x * 11.5;
      alokPhysics.vz = dir.z * 11.5;
      alokPhysics.vy = 5.8;
      alokPhysics.spin = -20;
      alokPhysics.stunTimer = 0.85;
      showComicHitPopup("PUNCH!! 👊💫");
      spawnHitStars(alokNPC.position.x, 1.8, alokNPC.position.z, 0xffd166);
      const line = CONFIG.punchLines[(alokHits - 1) % CONFIG.punchLines.length];
      showDialogue([line]);
    }
  } else {
    playSFX(type);
    showComicHitPopup(type === "SLAP" ? "WHOOSH! 👋" : "POW! 👊");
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

  // Check distance to Birthday Cake or Alok at Finale for Cake Cutting Ceremony
  const distCake = player.position.distanceTo(cakeGroup.position);
  const distAlok = player.position.distanceTo(alokNPC.position);

  if (alokAtFinale && (distCake < 3.6 || distAlok < 3.4)) {
    if (ceremonyStage === "NONE") {
      // Position Aarti & Alok side-by-side in front of the cake for the ceremony
      player.position.set(-1.15, 0, -38.3);
      player.rotation.y = Math.atan2(1.15, -1.7);
      alokNPC.position.set(1.25, 0, -38.4);
      alokNPC.rotation.y = Math.atan2(-1.25, -1.6);
      ceremonyStage = "TALKING";
      showDialogue(CONFIG.cakeCeremonyLines);
      return;
    } else if (ceremonyStage === "READY_TO_CUT") {
      ceremonyStage = "CUTTING";
      ceremonyTimer = 0;
      flame.visible = false; // Candle blown out!
      playSFX("BLOW");
      setTimeout(() => playSFX("CAKE_CUT"), 280);
      showComicHitPopup("HAPPY BIRTHDAY BBU!! 🎂🎉");
      spawnHitStars(0, 2.0, -40, 0xffd166);
      spawnHitStars(-0.8, 2.2, -39.5, 0xff8fab);
      spawnHitStars(0.8, 2.2, -39.5, 0x74c69d);
      return;
    } else if (ceremonyStage === "READY_TO_FEED") {
      ceremonyStage = "FEEDING";
      ceremonyTimer = 0;
      // Turn Aarti and Alok toward each other so she can feed him cake!
      player.position.set(-0.75, 0, -38.4);
      player.rotation.y = Math.PI / 2;
      alokNPC.position.set(0.85, 0, -38.4);
      alokNPC.rotation.y = -Math.PI / 2;
      cakeSliceMesh.visible = true;
      cakeSliceMesh.position.set(-0.35, 1.35, -38.4);
      showComicHitPopup("SAY AHH ALOK!! 🍰😋");
      return;
    } else if (ceremonyStage === "READY_TO_HUG") {
      startHugCeremony();
      return;
    } else if (ceremonyStage === "DONE") {
      document.getElementById("finaleOverlay").classList.add("active");
      return;
    }
  }

  if (distAlok < 2.8 && !alokAtFinale) {
    showDialogue([
      `You got this, ${CONFIG.nickname}! Collect all 6 treats & knock down the 3 pins! 💖`
    ]);
    return;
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
document.getElementById("slapBtn").addEventListener("pointerdown", () => performAttack("SLAP"));
document.getElementById("punchBtn").addEventListener("pointerdown", () => performAttack("PUNCH"));
function startHugCeremony() {
  if (!gameStarted || !alokAtFinale) return;
  if (ceremonyStage === "READY_TO_HUG" || ceremonyStage === "DONE") {
    ceremonyStage = "HUGGING";
    hugTimer = 0;
    playSFX("HUG");
    document.getElementById("hugBtn").classList.add("hidden");
    showComicHitPopup("BIG BIRTHDAY HUG!! 🤗💖");
    spawnHitStars(0.1, 1.8, -38.4, 0xff4d6d);
    spawnHitStars(-0.3, 2.2, -38.4, 0xff8fab);
    spawnHitStars(0.4, 2.2, -38.4, 0xffd166);
  }
}

document.getElementById("hugBtn").addEventListener("pointerdown", startHugCeremony);

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a") keyInput.left = true;
  if (e.key === "ArrowRight" || e.key === "d") keyInput.right = true;
  if (e.key === "ArrowUp" || e.key === "w") keyInput.up = true;
  if (e.key === "ArrowDown" || e.key === "s") keyInput.down = true;
  if (e.key === " ") jumpPlayer();
  if (e.key === "e" || e.key === "Enter") triggerInteract();
  if (e.key === "z" || e.key === "j") performAttack("SLAP");
  if (e.key === "x" || e.key === "k") performAttack("PUNCH");
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a") keyInput.left = false;
  if (e.key === "ArrowRight" || e.key === "d") keyInput.right = false;
  if (e.key === "ArrowUp" || e.key === "w") keyInput.up = false;
  if (e.key === "ArrowDown" || e.key === "s") keyInput.down = false;
});

document.getElementById("startBtn").addEventListener("click", () => {
  initAudio();
  playSFX("COLLECT");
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
    alokNPC.position.set(1.35, 0, -38.5);
    alokNPC.rotation.y = -0.45;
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

  // Animate Aarti's Slap or Punch arm swing
  if (attackState.timer > 0) {
    attackState.timer -= dt;
    const progress = 1 - Math.max(0, attackState.timer / 0.34);
    const swing = Math.sin(progress * Math.PI);
    if (attackState.type === "SLAP") {
      // Wide horizontal right-hand slap swing
      player.userData.armR.rotation.x = -1.4 * swing;
      player.userData.armR.rotation.z = -0.35 - 1.1 * swing;
      player.rotation.y += swing * 0.25;
    } else {
      // Straight left-right power punch lunge
      player.userData.armL.rotation.x = -1.75 * swing;
      player.userData.armR.rotation.x = 0.55 * swing;
    }
  } else {
    player.userData.armR.rotation.z = -0.18;
  }

  // Update Alok knockback & bounce physics when slapped/punched
  if (alokPhysics.stunTimer > 0 || alokNPC.position.y > 0.09) {
    alokPhysics.stunTimer = Math.max(0, alokPhysics.stunTimer - dt);
    alokNPC.position.x += alokPhysics.vx * dt;
    alokNPC.position.z += alokPhysics.vz * dt;
    alokPhysics.vy -= 18 * dt;
    alokNPC.position.y += alokPhysics.vy * dt;
    alokNPC.rotation.y += alokPhysics.spin * dt;

    // Friction
    alokPhysics.vx *= Math.pow(0.08, dt);
    alokPhysics.vz *= Math.pow(0.08, dt);
    alokPhysics.spin *= Math.pow(0.1, dt);

    if (alokNPC.position.y <= 0) {
      alokNPC.position.y = 0;
      alokPhysics.vy = 0;
    }

    // Keep Alok safely on his current island so he doesn't fall into the void!
    const homeX = alokAtFinale ? 1.35 : 1.8;
    const homeZ = alokAtFinale ? -38.5 : 0.5;
    alokNPC.position.x = Math.max(homeX - 4.2, Math.min(homeX + 4.2, alokNPC.position.x));
    alokNPC.position.z = Math.max(homeZ - 4.2, Math.min(homeZ + 4.2, alokNPC.position.z));
  } else {
    alokNPC.position.y = Math.abs(Math.sin(elapsed * 2.5)) * 0.08;
  }

  // Update hit star particles
  for (let i = hitParticles.length - 1; i >= 0; i--) {
    const hp = hitParticles[i];
    hp.mesh.position.x += hp.vx * dt;
    hp.mesh.position.y += hp.vy * dt;
    hp.mesh.position.z += hp.vz * dt;
    hp.vy -= 9 * dt;
    hp.mesh.rotation.y += 8 * dt;
    hp.life -= dt;
    hp.mesh.scale.setScalar(Math.max(0.01, hp.life / 0.65));
    if (hp.life <= 0) {
      scene.remove(hp.mesh);
      hitParticles.splice(i, 1);
    }
  }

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
      if (attackState.timer <= 0) {
        player.userData.armL.rotation.x = -Math.sin(playerState.walkCycle) * 0.42;
        player.userData.armR.rotation.x = Math.sin(playerState.walkCycle) * 0.42;
      }
      player.userData.dupattaTail.rotation.x = 0.32 + Math.sin(playerState.walkCycle) * 0.16;

      // Spawn flower trail
      flowerSpawnDist += Math.hypot(player.position.x - prevX, player.position.z - prevZ);
      if (flowerSpawnDist > 0.65 && playerState.grounded) {
        flowerSpawnDist = 0;
        spawnFlower(player.position.x, player.position.z);
      }
    } else {
      player.userData.legL.rotation.x = 0;
      player.userData.legR.rotation.x = 0;
      if (attackState.timer <= 0) {
        player.userData.armL.rotation.x = 0;
        player.userData.armR.rotation.x = 0;
      }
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
        playSFX("COLLECT");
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
            playSFX("STRIKE");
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

    // Animate Cake Cutting, Feeding & Hugging Ceremony!
    if (ceremonyStage === "CUTTING") {
      ceremonyTimer += dt;
      player.userData.armR.rotation.x = -1.25;
      player.userData.armR.rotation.z = -0.35;
      if (alokNPC.userData.armL) {
        alokNPC.userData.armL.rotation.x = -1.15;
      }
      cakeKnife.position.y = Math.max(1.25, 2.35 - ceremonyTimer * 0.95);
      cakeKnife.rotation.x = 0.05;

      if (ceremonyTimer > 0.9) {
        const sep = Math.min(0.28, (ceremonyTimer - 0.9) * 0.45);
        cakeLeftHalf.position.x = -sep;
        cakeRightHalf.position.x = sep;
      }

      if (ceremonyTimer > 1.75) {
        ceremonyStage = "READY_TO_FEED";
        cakeKnife.visible = false;
        if (alokNPC.userData.armL) alokNPC.userData.armL.rotation.x = 0;
        showDialogue(["Yay! Now tap ✨ to feed Alok a piece of birthday cake! 🍰💖"]);
      }
    } else if (ceremonyStage === "FEEDING") {
      ceremonyTimer += dt;
      const t = Math.min(1, ceremonyTimer / 1.5);
      // Aarti lifts her arm & moves the cake slice smoothly right up to Alok's mouth!
      player.userData.armR.rotation.x = -1.45 * Math.sin(t * Math.PI * 0.75);
      cakeSliceMesh.position.x = -0.35 + t * 0.85;
      cakeSliceMesh.position.y = 1.35 + Math.sin(t * Math.PI) * 0.42;
      cakeSliceMesh.rotation.y += dt * 3;

      // Alok leans in happily for the bite
      if (t > 0.7) {
        alokNPC.rotation.z = Math.sin((t - 0.7) * 20) * 0.08;
        cakeSliceMesh.scale.setScalar(Math.max(0.05, 1 - (t - 0.7) / 0.3));
      }

      if (ceremonyTimer >= 1.65) {
        cakeSliceMesh.visible = false;
        alokNPC.rotation.z = 0;
        player.userData.armR.rotation.x = 0;
        ceremonyStage = "READY_TO_HUG";
        document.getElementById("hugBtn").classList.remove("hidden");
        spawnHitStars(0.85, 2.1, -38.4, 0xff8fab);
        showDialogue([CONFIG.afterFeedLine]);
      }
    } else if (ceremonyStage === "HUGGING") {
      hugTimer += dt;
      // Bring Aarti & Alok close together into a warm embrace!
      player.position.x += (-0.28 - player.position.x) * 6 * dt;
      alokNPC.position.x += (0.34 - alokNPC.position.x) * 6 * dt;
      player.rotation.y = Math.PI / 2;
      alokNPC.rotation.y = -Math.PI / 2;

      // Wrap both pairs of arms around each other
      player.userData.armL.rotation.x = -1.35;
      player.userData.armL.rotation.z = -0.45;
      player.userData.armR.rotation.x = -1.35;
      player.userData.armR.rotation.z = 0.45;

      if (alokNPC.userData.armL && alokNPC.userData.armR) {
        alokNPC.userData.armL.rotation.x = -1.35;
        alokNPC.userData.armL.rotation.z = -0.45;
        alokNPC.userData.armR.rotation.x = -1.35;
        alokNPC.userData.armR.rotation.z = 0.45;
      }

      // Gentle happy sway + floating hearts
      const sway = Math.sin(hugTimer * 5) * 0.06;
      player.rotation.z = sway;
      alokNPC.rotation.z = -sway;

      if (Math.random() < 0.25) {
        spawnHitStars(
          (Math.random() - 0.5) * 0.9,
          1.7 + Math.random() * 0.9,
          -38.4 + (Math.random() - 0.5) * 0.6,
          0xff4d6d
        );
      }

      if (hugTimer >= 2.4) {
        // Reset arm poses & finish ceremony!
        player.rotation.z = 0;
        alokNPC.rotation.z = 0;
        player.userData.armL.rotation.set(0, 0, 0.18);
        player.userData.armR.rotation.set(0, 0, -0.18);
        if (alokNPC.userData.armL && alokNPC.userData.armR) {
          alokNPC.userData.armL.rotation.set(0, 0, 0.16);
          alokNPC.userData.armR.rotation.set(0, 0, -0.16);
        }
        ceremonyStage = "DONE";
        finaleReached = true;
        document.getElementById("hugBtn").classList.remove("hidden");
        document.getElementById("finaleOverlay").classList.add("active");
      }
    }

    // Context-sensitive Interact Prompt
    const nearBall = player.position.distanceTo(momoBall.position) < 2.6 && momoBallVelZ === 0;
    const nearAlok = player.position.distanceTo(alokNPC.position) < 3.0;
    const nearCake = player.position.distanceTo(cakeGroup.position) < 3.5;

    if (nearBall) {
      actionPrompt.textContent = "Tap ✨ to Bowl the Giant Momo!";
      actionPrompt.classList.remove("hidden");
    } else if (alokAtFinale && (nearCake || nearAlok)) {
      if (ceremonyStage === "NONE") {
        actionPrompt.textContent = "Tap ✨ to Start Cake Cutting Ceremony! 🎂";
        actionPrompt.classList.remove("hidden");
      } else if (ceremonyStage === "READY_TO_CUT") {
        actionPrompt.textContent = "Tap ✨ to Cut the Cake Together! 🔪🍰";
        actionPrompt.classList.remove("hidden");
      } else if (ceremonyStage === "READY_TO_FEED") {
        actionPrompt.textContent = "Tap ✨ to Feed Alok Cake! 🍰😋";
        actionPrompt.classList.remove("hidden");
      } else if (ceremonyStage === "READY_TO_HUG") {
        actionPrompt.textContent = "Tap 🤗 Hug Button for a Birthday Hug! 💖";
        actionPrompt.classList.remove("hidden");
      } else if (ceremonyStage === "DONE") {
        actionPrompt.textContent = "Tap 🤗 to Hug Again or ✨ for Letter 💌";
        actionPrompt.classList.remove("hidden");
      } else {
        actionPrompt.classList.add("hidden");
      }
    } else if (nearAlok) {
      actionPrompt.textContent = `Tap ✨ to Talk to ${CONFIG.yourName}!`;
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
