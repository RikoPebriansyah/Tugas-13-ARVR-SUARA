let capture;

// 🔊 SOUND
let clickSfx;

// MODEL TANAMAN
let model1, model2;
let activeModel = null;

// OBJEK AR
let objects = [];
let selectedIndex = -1;

function preload() {
  model1 = loadModel("12970_snowdrop_flower_v1_l2.obj", true);
  model2 = loadModel("12974_crocus_flower_v1_l3.obj", true);

  // 🔊 load suara klik
  clickSfx = loadSound("mouse-click-290204.mp3");
}

function setup() {
  pixelDensity(1);
  createCanvas(windowWidth, windowHeight, WEBGL);

  capture = createCapture({
    video: { facingMode: "environment" },
    audio: false
  });
  capture.size(640, 480);
  capture.hide();

  noStroke();
}

function draw() {
  // ===============================
  // BACKGROUND KAMERA
  // ===============================
  push();
  translate(-width / 2, -height / 2);
  image(capture, 0, 0, width, height);
  pop();

  // ===============================
  // LIGHTING
  // ===============================
  ambientLight(160);
  directionalLight(255, 255, 255, -0.3, -1, -0.2);

  // ===============================
  // RENDER OBJEK
  // ===============================
  for (let i = 0; i < objects.length; i++) {
    let obj = objects[i];

    push();
    let floatY = sin(frameCount * 0.03 + obj.phase) * 6;
    translate(obj.x, obj.y + floatY, 0);
    scale(obj.scale);

    if (i === selectedIndex) {
      ambientMaterial(255, 120, 120);
    } else {
      ambientMaterial(obj.color);
    }

    model(obj.model);
    pop();
  }
}

// ===============================
// TAP / SELECT / PLACE
// ===============================
function mousePressed() {
  // 🔊 suara klik
  if (clickSfx && !clickSfx.isPlaying()) {
    clickSfx.play();
  }

  // cek seleksi objek
  for (let i = objects.length - 1; i >= 0; i--) {
    let obj = objects[i];
    let d = dist(mouseX - width / 2, mouseY - height / 2, obj.x, obj.y);
    if (d < 80) {
      selectedIndex = i;
      return;
    }
  }

  if (!activeModel) return;

  objects.push({
    model: activeModel,
    x: mouseX - width / 2,
    y: mouseY - height / 2,
    phase: random(TWO_PI),
    scale: activeModel === model2 ? 0.6 : 0.45,
    color: activeModel === model1
      ? [240, 240, 240]
      : [200, 140, 255]
  });

  selectedIndex = objects.length - 1;
}

// ===============================
// UI CONTROL
// ===============================
function selectAsset(name) {
  // 🔊 suara klik
  if (clickSfx) clickSfx.play();

  let buttons = document.querySelectorAll(".ui-btn.primary");
  buttons.forEach(btn => btn.classList.remove("active"));

  const btn = document.querySelector(
    `button[onclick="selectAsset('${name}')"]`
  );
  btn?.classList.add("active");

  if (name === "model1") activeModel = model1;
  if (name === "model2") activeModel = model2;
}

function resetAR() {
  // 🔊 suara klik
  if (clickSfx) clickSfx.play();

  objects = [];
  selectedIndex = -1;
  activeModel = null;

  let buttons = document.querySelectorAll(".ui-btn");
  buttons.forEach(btn => btn.classList.remove("active"));
}

function takeSnapshot() {
  // 🔊 suara klik
  if (clickSfx) clickSfx.play();

  saveCanvas("garden-ar", "png");
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
