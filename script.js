const stage = document.getElementById("stage");
const me = document.getElementById("me");
const fxLayer = document.getElementById("fxLayer");

const timeEl = document.getElementById("time");
const scoreEl = document.getElementById("score");

const startScreen = document.getElementById("startScreen");
const gameOverScreen = document.getElementById("gameOverScreen");
const finalScoreEl = document.getElementById("finalScore");

const playBtn = document.getElementById("playBtn");
const againBtn = document.getElementById("againBtn");

let gameState = "start";
let time = 30;
let score = 0;
let timerInterval = null;
let lastHitTime = 0;

const GLOVE_SRC = "assets/img/glove.jpg";
const CIMDIK_SRC = "assets/img/cimdik.jpg";
const WOUND_SRC = "assets/img/wound.png";
const BODY_SRC = "assets/img/body.jpg";

function startGame() {
  gameState = "playing";
  time = 30;
  score = 0;
  lastHitTime = 0;
  scoreEl.textContent = "0";
  timeEl.textContent = "30";
  fxLayer.innerHTML = "";
  startScreen.classList.remove("active");
  gameOverScreen.classList.remove("active");

  timerInterval = setInterval(() => {
    time--;
    timeEl.textContent = time;
    if (time <= 0) endGame();
  }, 1000);
}

function endGame() {
  gameState = "gameover";
  clearInterval(timerInterval);
  finalScoreEl.textContent = score;
  gameOverScreen.classList.add("active");
}

function zoneFromClick(yRatio) {
  if (yRatio < 0.35) return "head";
  if (yRatio > 0.7) return "legs";
  return "body";
}

function isCritical() {
  const now = performance.now();
  const diff = now - lastHitTime;
  lastHitTime = now;
  return diff < 220; // sürətli vurma = critical
}

function addImg(src, x, y, cls, ttl) {
  const img = document.createElement("img");
  img.src = src;
  img.className = `fx ${cls}`;
  img.style.left = x + "px";
  img.style.top = y + "px";
  fxLayer.appendChild(img);
  setTimeout(() => img.remove(), ttl);
}

stage.addEventListener("click", e => {
  if (gameState !== "playing") return;

  const rect = stage.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const zone = zoneFromClick(y / rect.height);

  let hitScore = 10;
  const critical = isCritical();
  if (critical) hitScore *= 2;

  score += hitScore;
  scoreEl.textContent = score;

  if (zone === "body") {
    me.src = BODY_SRC;
    addImg(CIMDIK_SRC, x, y, "glove", 260);
  } else {
    addImg(GLOVE_SRC, x, y, "glove", 260);
  }

  addImg(WOUND_SRC, x, y, "wound", 5200);
});

playBtn.onclick = startGame;
againBtn.onclick = startGame;
