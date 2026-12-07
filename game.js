(() => {
  "use strict";

  const canvas = document.querySelector("#game");
  const ctx = canvas.getContext("2d");
  const jumpButton = document.querySelector("#jump-button");
  const duckButton = document.querySelector("#duck-button");
  const characterSelect = document.querySelector("#character-select");
  const characterGrid = document.querySelector("#character-grid");
  const gameStage = document.querySelector("#game-stage");
  const changeCharacterButton = document.querySelector("#change-character-button");
  const startCharacterButton = document.querySelector("#start-character-button");
  const previewImage = document.querySelector("#preview-image");
  const previewName = document.querySelector("#preview-name");
  const previewIndex = document.querySelector("#preview-index");
  const selectionStatus = document.querySelector("#selection-status");
  const brandName = document.querySelector("#brand-name");

  const WORLD = { width: 1200, height: 400 };
  const GROUND_Y = 318;
  const STORAGE_KEY = "dino-runner-best-score";
  const CHARACTER_STORAGE_KEY = "dino-runner-character";
  const COLORS = {
    dayBg: "#f7f7f5",
    nightBg: "#202124",
    dayInk: "#535353",
    nightInk: "#d7d7d2",
    dayCloud: "#d7d5cf",
    nightCloud: "#474a4e",
    accent: "#e86537",
  };

  const CHARACTERS = [
    {
      id: "whale",
      name: "deepseek",
      image: "assets/characters/whale.png?v=2",
      accent: "#4f77b5",
      soft: "#e6edf8",
      sprite: {
        skin: "#f2d5ce",
        hair: "#4e75a9",
        hairLight: "#76a8d8",
        outfit: "#27395f",
        outfitLight: "#fff9f4",
        shoe: "#263858",
        outline: "#1f2c45",
        accessory: "whale",
      },
    },
    {
      id: "moon",
      name: "Kimi",
      image: "assets/characters/moon.png?v=2",
      accent: "#8d80c8",
      soft: "#eeebf8",
      sprite: {
        skin: "#f3ddd8",
        hair: "#d8d0eb",
        hairLight: "#faf7ff",
        outfit: "#49436e",
        outfitLight: "#fbf9ff",
        shoe: "#27243e",
        outline: "#403b5e",
        accessory: "moon",
      },
    },
    {
      id: "ward",
      name: "文心一言",
      image: "assets/characters/ward.png?v=2",
      accent: "#3567b3",
      soft: "#e6eef9",
      sprite: {
        skin: "#f1d9d5",
        hair: "#3c559c",
        hairLight: "#657bc1",
        outfit: "#f8fbff",
        outfitLight: "#dbe7fb",
        shoe: "#4265ad",
        outline: "#2e4577",
        accessory: "medical",
      },
    },
    {
      id: "flora",
      name: "Claude",
      image: "assets/characters/flora.png?v=2",
      accent: "#cf713e",
      soft: "#f8ece4",
      sprite: {
        skin: "#f3d8cd",
        hair: "#cf7544",
        hairLight: "#eea36c",
        outfit: "#f7ede2",
        outfitLight: "#a9512d",
        shoe: "#f1e0ce",
        outline: "#563527",
        accessory: "flower",
      },
    },
    {
      id: "gothic",
      name: "Gork",
      image: "assets/characters/gothic.png?v=2",
      accent: "#a88443",
      soft: "#f3eee3",
      sprite: {
        skin: "#f4d7ca",
        hair: "#efce85",
        hairLight: "#ffe5a6",
        outfit: "#1e1b27",
        outfitLight: "#641f2d",
        shoe: "#211c25",
        outline: "#1b1720",
        accessory: "scythe",
      },
    },
    {
      id: "dragon",
      name: "ChatGPT",
      image: "assets/characters/dragon.png?v=2",
      accent: "#9185bc",
      soft: "#f0eef8",
      sprite: {
        skin: "#f5e3e0",
        hair: "#d9d1ef",
        hairLight: "#faf7ff",
        outfit: "#fbf9ff",
        outfitLight: "#b7aadc",
        shoe: "#b8a8d6",
        outline: "#4e4568",
        accessory: "dragon",
      },
    },
  ];

  const DINO_BODY = [
    ".......................######.",
    "......................########",
    "......................##.#####",
    "......................########",
    ".......................######.",
    "......................#######.",
    "......................#######.",
    "......................#######.",
    "........###...........#####...",
    ".....#########........#####...",
    "..########################....",
    ".#########################....",
    "##########################....",
    "#########################.....",
    "########################......",
    "#########################.....",
    ".####################.........",
    "..##################..........",
  ];

  const DINO_LEGS_A = [
    "...###....####....##..........",
    "...###.....##.....##..........",
    "...###.....##.....##..........",
    "...###.....##.....##..........",
    "...###.....##.....##..........",
    "...###.....##.....##..........",
    "...###...........###..........",
    "...###...........###..........",
    "...###...........###..........",
    "...####..........###..........",
    "....###...........####........",
    "...###...........###..........",
    "...####..........###..........",
  ];

  const DINO_LEGS_B = [
    "...###....####....##..........",
    "...###.....##.....##..........",
    "...###.....##.....##..........",
    "...###.....##.....##..........",
    "...###.....##.....##..........",
    "...###.....##.....##..........",
    "...###...........###..........",
    "...####..........###..........",
    "....###...........###.........",
    "...###...........####.........",
    "...###...........###..........",
    "....###..........####.........",
    "...####..........###..........",
  ];

  const DINO_STANDING = [...DINO_BODY, ...DINO_LEGS_A];
  const DINO_RUN_A = DINO_STANDING;
  const DINO_RUN_B = [...DINO_BODY, ...DINO_LEGS_B];

  const DINO_DUCK = [
    ".................................",
    ".................................",
    ".................................",
    ".................................",
    ".......................#####.....",
    "......................#######....",
    "......................##.####....",
    "......................#######....",
    "......................######.....",
    "....########.......########......",
    "..##########################.....",
    ".###########################.....",
    "############################.....",
    "###########################......",
    ".##########################......",
    "..#####################..........",
    "...##########..#######...........",
    "....########....########.........",
    ".....####........#######.........",
    ".....##...........######.........",
    ".....##...........#####..........",
    "....####..........####...........",
    "....###...........####...........",
  ];

  const CACTUS_VARIANTS = [
    { kind: "small", stems: 1, width: 42, height: 58 },
    { kind: "small", stems: 2, width: 58, height: 58 },
    { kind: "small", stems: 3, width: 74, height: 58 },
    { kind: "large", stems: 1, width: 48, height: 76 },
    { kind: "large", stems: 2, width: 70, height: 76 },
  ];

  const state = {
    mode: "ready",
    score: 0,
    best: readBestScore(),
    speed: 405,
    distance: 0,
    groundOffset: 0,
    obstacleTimer: 1.45,
    obstacles: [],
    clouds: [
      { x: 930, y: 102, scale: 0.8, speed: 0.16 },
      { x: 560, y: 147, scale: 0.55, speed: 0.1 },
      { x: 1260, y: 80, scale: 0.65, speed: 0.13 },
    ],
    nightTarget: 0,
    nightBlend: 0,
    flash: 0,
    lastTime: 0,
    elapsed: 0,
    nextObstacleGap: 420,
    dino: {
      x: 98,
      y: GROUND_Y,
      vy: 0,
      grounded: true,
      ducking: false,
      duckHeld: false,
      blinkTimer: 2.4,
      runCycle: 0,
      jumpAge: 0,
    },
  };

  let viewport = { width: 1200, height: 400, dpr: 1 };
  let screenMode = "select";
  let selectedCharacter =
    CHARACTERS.find((character) => character.id === readStoredCharacterId()) || CHARACTERS[0];
  const characterImages = new Map();

  function readBestScore() {
    try {
      const saved = Number.parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
      return Number.isFinite(saved) ? saved : 0;
    } catch {
      return 0;
    }
  }

  function saveBestScore(value) {
    try {
      localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // The game still works if storage is unavailable.
    }
  }

  function readStoredCharacterId() {
    try {
      return localStorage.getItem(CHARACTER_STORAGE_KEY);
    } catch {
      return null;
    }
  }

  function storeCharacterId(characterId) {
    try {
      localStorage.setItem(CHARACTER_STORAGE_KEY, characterId);
    } catch {
      // Selection persistence is optional.
    }
  }

  function preloadCharacterImages() {
    for (const character of CHARACTERS) {
      const image = new Image();
      image.decoding = "async";
      image.src = character.image;
      characterImages.set(character.id, image);
    }
  }

  function buildCharacterPicker() {
    for (const character of CHARACTERS) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "character-card";
      button.dataset.characterId = character.id;
      button.setAttribute("role", "radio");
      button.setAttribute("aria-checked", "false");
      button.setAttribute("aria-label", character.name);
      button.style.setProperty("--card-accent", character.accent);
      button.innerHTML = `
        <span class="card-image-wrap">
          <img src="${character.image}" alt="" draggable="false" />
        </span>
        <span class="card-copy">
          <span class="card-name">${character.name}</span>
          <span class="card-check" aria-hidden="true"></span>
        </span>
      `;
      button.addEventListener("click", () => selectCharacter(character.id));
      button.addEventListener("keydown", handleCharacterGridKeyDown);
      characterGrid.append(button);
    }
  }

  function selectCharacter(characterId, announce = true) {
    const nextCharacter = CHARACTERS.find((character) => character.id === characterId);
    if (!nextCharacter) return;

    selectedCharacter = nextCharacter;
    storeCharacterId(characterId);

    const index = CHARACTERS.indexOf(nextCharacter);
    const cards = [...characterGrid.querySelectorAll(".character-card")];
    for (const card of cards) {
      card.setAttribute(
        "aria-checked",
        card.dataset.characterId === characterId ? "true" : "false"
      );
      card.tabIndex = card.dataset.characterId === characterId ? 0 : -1;
    }

    characterSelect.style.setProperty("--character-accent", nextCharacter.accent);
    characterSelect.style.setProperty("--character-soft", nextCharacter.soft);
    previewImage.src = nextCharacter.image;
    previewImage.alt = `${nextCharacter.name} 角色预览`;
    previewName.textContent = nextCharacter.name;
    previewIndex.textContent = `${String(index + 1).padStart(2, "0")} / 06`;

    if (announce) {
      selectionStatus.textContent = `已选择${nextCharacter.name}`;
    }
  }

  function handleCharacterGridKeyDown(event) {
    const directions = {
      ArrowLeft: -1,
      ArrowUp: -1,
      ArrowRight: 1,
      ArrowDown: 1,
    };
    if (!(event.code in directions)) return;

    event.preventDefault();
    const currentIndex = CHARACTERS.findIndex(
      (character) => character.id === event.currentTarget.dataset.characterId
    );
    const nextIndex = (currentIndex + directions[event.code] + CHARACTERS.length) % CHARACTERS.length;
    selectCharacter(CHARACTERS[nextIndex].id);
    characterGrid.querySelector(`[data-character-id="${CHARACTERS[nextIndex].id}"]`)?.focus();
  }

  function beginSelectedGame() {
    if (!selectedCharacter) return;

    screenMode = "game";
    characterSelect.hidden = true;
    gameStage.hidden = false;
    changeCharacterButton.hidden = false;
    brandName.textContent = selectedCharacter.name;
    startGame();

    requestAnimationFrame(() => {
      resizeCanvas();
      canvas.focus({ preventScroll: true });
    });
  }

  function showCharacterSelection() {
    screenMode = "select";
    state.mode = "ready";
    resetGame();
    characterSelect.hidden = false;
    gameStage.hidden = true;
    changeCharacterButton.hidden = true;
    brandName.textContent = "模界冲刺";
    selectCharacter(selectedCharacter.id, false);
    startCharacterButton.focus({ preventScroll: true });
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(rect.width * dpr));
    const height = Math.max(1, Math.round((rect.width / 3) * dpr));

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    viewport = {
      width: Math.max(1, rect.width),
      height: Math.max(1, rect.height),
      dpr,
    };
  }

  function resetGame() {
    state.score = 0;
    state.speed = 405;
    state.distance = 0;
    state.groundOffset = 0;
    state.obstacleTimer = 1.25;
    state.nextObstacleGap = 420;
    state.obstacles = [];
    state.nightTarget = 0;
    state.nightBlend = 0;
    state.flash = 0;
    state.elapsed = 0;
    state.dino.y = GROUND_Y;
    state.dino.vy = 0;
    state.dino.grounded = true;
    state.dino.ducking = false;
    state.dino.duckHeld = false;
    state.dino.runCycle = 0;
    state.dino.jumpAge = 0;
  }

  function startGame() {
    resetGame();
    state.mode = "running";
  }

  function restartOrStart() {
    if (screenMode === "select") return;
    if (state.mode === "running") {
      jump();
      return;
    }
    startGame();
    jump();
  }

  function jump() {
    if (screenMode === "select") return;
    if (state.mode === "ready" || state.mode === "gameover") {
      startGame();
    }
    if (!state.dino.grounded) {
      return;
    }
    state.dino.ducking = false;
    state.dino.grounded = false;
    state.dino.vy = -785;
    state.dino.jumpAge = 0;
  }

  function setDuck(active) {
    if (screenMode === "select") return;
    if (state.mode === "ready" || state.mode === "gameover") {
      if (active) restartOrStart();
      return;
    }
    state.dino.duckHeld = active;
    if (active && state.dino.grounded) {
      state.dino.ducking = true;
    }
    if (!active) {
      state.dino.ducking = false;
    }
  }

  function updateDino(dt) {
    const dino = state.dino;

    if (state.mode !== "running") {
      dino.y = GROUND_Y;
      dino.vy = 0;
      dino.grounded = true;
      dino.ducking = false;
      dino.jumpAge = 0;
      dino.blinkTimer -= dt;
      if (dino.blinkTimer < 0) dino.blinkTimer = 2.4 + Math.random() * 2.8;
      return;
    }

    const gravity = dino.duckHeld && !dino.grounded ? 3420 : 2650;
    dino.vy += gravity * dt;
    dino.y += dino.vy * dt;
    dino.jumpAge += dt;

    if (dino.y >= GROUND_Y) {
      dino.y = GROUND_Y;
      dino.vy = 0;
      dino.grounded = true;
      dino.ducking = dino.duckHeld;
      dino.jumpAge = 0;
    }

    dino.runCycle = (dino.runCycle + dt * (state.speed / 54)) % 2;
    dino.blinkTimer -= dt;
    if (dino.blinkTimer < 0) dino.blinkTimer = 2.2 + Math.random() * 3.4;
  }

  function chooseObstacle() {
    const canFly = state.score > 280;
    const flyChance = canFly ? Math.min(0.33, 0.12 + state.score / 4800) : 0;

    if (Math.random() < flyChance) {
      const heights = [GROUND_Y - 180, GROUND_Y - 80];
      const y = heights[Math.floor(Math.random() * heights.length)];
      return {
        type: "ptero",
        x: WORLD.width + 35,
        y,
        width: 64,
        height: 45,
        frame: Math.random(),
        passed: false,
      };
    }

    const pool = state.score > 550 ? CACTUS_VARIANTS : CACTUS_VARIANTS.slice(0, 3);
    const variant = pool[Math.floor(Math.random() * pool.length)];
    return {
      type: "cactus",
      x: WORLD.width + 35,
      y: GROUND_Y - variant.height,
      width: variant.width,
      height: variant.height,
      variant,
      passed: false,
    };
  }

  function spawnObstacleIfNeeded(dt) {
    if (state.mode !== "running") return;

    state.obstacleTimer -= dt;
    if (state.obstacleTimer > 0) return;

    const lastObstacle = state.obstacles[state.obstacles.length - 1];
    const hasRoom =
      !lastObstacle || lastObstacle.x + lastObstacle.width < WORLD.width - state.nextObstacleGap;
    if (!hasRoom) return;

    state.obstacles.push(chooseObstacle());
    state.obstacleTimer = 0.08;
    state.nextObstacleGap = state.speed * (0.84 + Math.random() * 0.58);
  }

  function updateWorld(dt) {
    if (state.mode !== "running") return;

    state.elapsed += dt;
    state.speed = Math.min(885, 405 + state.elapsed * 13.5);
    state.score += dt * (9 + state.speed * 0.024);
    state.distance += state.speed * dt;
    state.groundOffset = (state.groundOffset + state.speed * dt) % 48;

    for (const cloud of state.clouds) {
      cloud.x -= state.speed * cloud.speed * dt;
      if (cloud.x < -150) {
        cloud.x = WORLD.width + Math.random() * 260;
        cloud.y = 70 + Math.random() * 105;
        cloud.scale = 0.45 + Math.random() * 0.45;
      }
    }

    spawnObstacleIfNeeded(dt);

    for (const obstacle of state.obstacles) {
      obstacle.x -= state.speed * dt;
      if (obstacle.type === "ptero") {
        obstacle.frame = (obstacle.frame + dt * 7.5) % 1;
      }
      if (!obstacle.passed && obstacle.x + obstacle.width < state.dino.x) {
        obstacle.passed = true;
      }
    }
    state.obstacles = state.obstacles.filter((obstacle) => obstacle.x + obstacle.width > -30);

    const targetNight = Math.floor(state.score / 700) % 2 === 1 ? 1 : 0;
    state.nightTarget = targetNight;
    const blendSpeed = targetNight > state.nightBlend ? 0.72 : 0.9;
    state.nightBlend += (targetNight - state.nightBlend) * Math.min(1, dt * blendSpeed);
    state.flash = Math.max(0, state.flash - dt * 4);

    if (hasCollision()) {
      endGame();
    }
  }

  function getDinoHitbox() {
    const dino = state.dino;
    if (selectedCharacter) {
      if (dino.ducking) {
        return { x: dino.x - 2, y: dino.y - 94, width: 88, height: 92 };
      }
      return { x: dino.x + 1, y: dino.y - 160, width: 84, height: 159 };
    }
    if (dino.ducking) {
      return { x: dino.x + 9, y: dino.y - 48, width: 62, height: 43 };
    }
    return { x: dino.x + 10, y: dino.y - 61, width: 49, height: 58 };
  }

  function getObstacleHitbox(obstacle) {
    if (obstacle.type === "ptero") {
      return {
        x: obstacle.x + 7,
        y: obstacle.y + 8,
        width: obstacle.width - 12,
        height: obstacle.height - 16,
      };
    }
    return {
      x: obstacle.x + 3,
      y: obstacle.y + 3,
      width: obstacle.width - 6,
      height: obstacle.height - 3,
    };
  }

  function overlaps(a, b) {
    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    );
  }

  function hasCollision() {
    const dinoBox = getDinoHitbox();
    return state.obstacles.some((obstacle) => overlaps(dinoBox, getObstacleHitbox(obstacle)));
  }

  function endGame() {
    state.mode = "gameover";
    state.flash = 1;
    state.dino.ducking = false;
    state.score = Math.floor(state.score);
    if (state.score > state.best) {
      state.best = state.score;
      saveBestScore(state.best);
    }
  }

  function mixColor(day, night, blend) {
    const dayRgb = hexToRgb(day);
    const nightRgb = hexToRgb(night);
    return `rgb(${Math.round(dayRgb.r + (nightRgb.r - dayRgb.r) * blend)}, ${Math.round(
      dayRgb.g + (nightRgb.g - dayRgb.g) * blend
    )}, ${Math.round(dayRgb.b + (nightRgb.b - dayRgb.b) * blend)})`;
  }

  function hexToRgb(hex) {
    return {
      r: Number.parseInt(hex.slice(1, 3), 16),
      g: Number.parseInt(hex.slice(3, 5), 16),
      b: Number.parseInt(hex.slice(5, 7), 16),
    };
  }

  function hexToRgba(hex, alpha) {
    const rgb = hexToRgb(hex);
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
  }

  function fillPixels(rows, x, y, cell, color) {
    ctx.fillStyle = color;
    for (let row = 0; row < rows.length; row += 1) {
      for (let col = 0; col < rows[row].length; col += 1) {
        if (rows[row][col] === "#") {
          ctx.fillRect(
            Math.round(x + col * cell),
            Math.round(y + row * cell),
            Math.ceil(cell),
            Math.ceil(cell)
          );
        }
      }
    }
  }

  function drawDino(ink) {
    const dino = state.dino;
    let sprite = DINO_STANDING;

    if (dino.ducking) {
      sprite = DINO_DUCK;
    } else if (state.mode === "running" && dino.grounded) {
      sprite = Math.floor(dino.runCycle) === 0 ? DINO_RUN_A : DINO_RUN_B;
    }

    const cell = 2.4;
    const spriteHeight = sprite.length * cell;
    const spriteWidth = sprite[0].length * cell;
    const x = dino.ducking ? dino.x - 4 : dino.x;
    const y = dino.y - spriteHeight + 1;

    fillPixels(sprite, x, y, cell, ink);

    if (dino.blinkTimer < 0.12 && !dino.ducking) {
      ctx.fillStyle = ink;
      ctx.fillRect(Math.round(x + 24 * cell), Math.round(y + 2 * cell), Math.ceil(cell), Math.ceil(cell));
    } else if (!dino.ducking) {
      ctx.fillStyle = COLORS.accent;
      ctx.fillRect(Math.round(x + 24 * cell), Math.round(y + 2 * cell), Math.ceil(cell), Math.ceil(cell));
    }

    if (state.mode === "gameover") {
      drawTinyX(x + spriteWidth / 2 - 3, y - 14, ink);
    }
  }

  function fillMiniPolygon(points, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let index = 1; index < points.length; index += 1) {
      ctx.lineTo(points[index][0], points[index][1]);
    }
    ctx.closePath();
    ctx.fill();
  }

  function fillMiniRect(x, y, width, height, color, radius = 0) {
    ctx.fillStyle = color;
    ctx.beginPath();
    if (radius > 0) {
      ctx.roundRect(x, y, width, height, radius);
    } else {
      ctx.rect(x, y, width, height);
    }
    ctx.fill();
  }

  function fillMiniEllipse(centerX, centerY, radiusX, radiusY, color, outline = null, lineWidth = 1) {
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    if (outline) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  function fillMiniOutlinedPolygon(points, fill, outline, lineWidth = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let index = 1; index < points.length; index += 1) {
      ctx.lineTo(points[index][0], points[index][1]);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = outline;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  function strokeMiniPath(points, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let index = 1; index < points.length; index += 1) {
      ctx.lineTo(points[index][0], points[index][1]);
    }
    ctx.stroke();
  }

  function drawLimb(points, color, outline, width = 3.5) {
    strokeMiniPath(points, outline, width + 2);
    strokeMiniPath(points, color, width);
  }

  function drawMiniHairBack(palette, pose) {
    const isLow = pose === "duck" || pose === "failed";
    const headY =
      pose === "takeoff" ? -52 : pose === "rise" ? -59 : pose === "fall" ? -54 : isLow ? -32 : -55;
    const headX =
      pose === "duck" ? 8 : pose === "failed" ? 5 : pose === "rise" ? 5 : pose === "fall" ? 4 : 3;

    if (palette.accessory === "scythe") {
      fillMiniEllipse(headX - 6, headY + 13, 7, 15, palette.outline);
      fillMiniEllipse(headX + 8, headY + 13, 7, 15, palette.outline);
      fillMiniEllipse(headX - 6, headY + 12, 5.5, 12, palette.hair, palette.outline, 0.8);
      fillMiniEllipse(headX + 8, headY + 12, 5.5, 12, palette.hair, palette.outline, 0.8);
      fillMiniRect(headX - 10, headY + 3, 5, 3, palette.outfitLight, 1);
      fillMiniRect(headX + 8, headY + 3, 5, 3, palette.outfitLight, 1);
      return;
    }

    if (palette.accessory === "dragon") {
      fillMiniOutlinedPolygon(
        [
          [headX - 7, headY + 2],
          [headX - 15, headY + 13],
          [headX - 13, headY + 34],
          [headX - 5, headY + 27],
          [headX - 1, headY + 10],
        ],
        palette.hair,
        palette.outline,
        0.8
      );
      fillMiniOutlinedPolygon(
        [
          [headX + 10, headY + 2],
          [headX + 17, headY + 13],
          [headX + 15, headY + 32],
          [headX + 8, headY + 24],
          [headX + 5, headY + 9],
        ],
        palette.hair,
        palette.outline,
        0.8
      );
      return;
    }

    const hairBottom = pose === "duck" ? headY + 22 : headY + 33;
    fillMiniOutlinedPolygon(
      [
        [headX - 8, headY],
        [headX - 12, headY + 13],
        [headX - 9, hairBottom],
        [headX - 3, headY + 26],
        [headX + 1, headY + 8],
      ],
      palette.hair,
      palette.outline,
      0.8
    );
    fillMiniOutlinedPolygon(
      [
        [headX + 7, headY],
        [headX + 13, headY + 12],
        [headX + 10, hairBottom],
        [headX + 4, headY + 25],
        [headX + 3, headY + 7],
      ],
      palette.hair,
      palette.outline,
      0.8
    );
    fillMiniRect(headX - 3, headY + 13, 4, 20, palette.hairLight, 2);
  }

  function drawMiniBackAccessory(palette, pose) {
    if (palette.accessory === "whale") {
      const tailLift = pose === "takeoff" || pose === "rise" || pose === "fall" ? 7 : 0;
      fillMiniPolygon(
        [
          [-7, -22],
          [-19, -20 - tailLift],
          [-15, -12 - tailLift],
          [-7, -15],
        ],
        palette.outfit
      );
      fillMiniPolygon(
        [
          [-18, -19 - tailLift],
          [-24, -24 - tailLift],
          [-22, -15 - tailLift],
        ],
        palette.accent
      );
    } else if (palette.accessory === "moon") {
      fillMiniPolygon(
        [
          [-5, -37],
          [-18, -24],
          [-14, -10],
          [-3, -18],
        ],
        palette.outfit
      );
      fillMiniRect(-17, -37, 5, 2, palette.accent, 1);
      fillMiniRect(-15, -40, 4, 2, palette.accent, 1);
    } else if (palette.accessory === "medical") {
      fillMiniRect(-18, -35, 9, 15, palette.outline, 3);
      fillMiniRect(-16, -33, 5, 11, "#ffffff", 2);
      fillMiniRect(-15, -30, 3, 6, palette.accent);
      fillMiniRect(-16, -28, 5, 2, palette.accent);
    } else if (palette.accessory === "scythe") {
      strokeMiniPath([[-15, -58], [-8, -2]], palette.outline, 5);
      strokeMiniPath([[-15, -58], [-8, -2]], "#a9874c", 2);
      fillMiniPolygon(
        [
          [-15, -59],
          [-28, -64],
          [-23, -54],
          [-14, -51],
        ],
        palette.outline
      );
      fillMiniPolygon(
        [
          [-17, -58],
          [-25, -60],
          [-21, -55],
          [-16, -53],
        ],
        palette.accent
      );
    } else if (palette.accessory === "dragon") {
      const wingSpread =
        pose === "rise" ? 13 : pose === "fall" ? 16 : pose === "duck" ? 2 : pose === "failed" ? 0 : 7;
      fillMiniPolygon(
        [
          [-5, -36],
          [-19 - wingSpread, -47],
          [-17 - wingSpread, -30],
          [-11, -19],
          [-5, -25],
        ],
        palette.outfitLight
      );
      fillMiniPolygon(
        [
          [6, -35],
          [18 + wingSpread, -43],
          [16 + wingSpread, -27],
          [10, -20],
        ],
        palette.outfitLight
      );
      strokeMiniPath([[-5, -35], [-16 - wingSpread, -43], [-12, -22]], palette.outline, 1.2);
      strokeMiniPath([[6, -34], [15 + wingSpread, -40], [11, -22]], palette.outline, 1.2);
      fillMiniPolygon(
        [
          [4, -17],
          [17, -12],
          [22, -4],
          [12, -7],
          [7, -2],
          [3, -10],
        ],
        palette.hairLight
      );
      strokeMiniPath([[4, -16], [16, -10], [21, -4]], palette.outline, 1.2);
    }
  }

  function drawMiniHead(palette, pose) {
    const isLow = pose === "duck" || pose === "failed";
    const headY =
      pose === "takeoff" ? -52 : pose === "rise" ? -59 : pose === "fall" ? -54 : isLow ? -32 : -55;
    const headX =
      pose === "duck" ? 8 : pose === "failed" ? 5 : pose === "rise" ? 5 : pose === "fall" ? 4 : 4;

    // Face shape and a soft ear.
    fillMiniEllipse(headX + 1, headY, 7.8, 8.7, palette.skin, palette.outline, 1.15);
    fillMiniEllipse(headX + 7.4, headY + 1.2, 1.7, 2.5, palette.skin, palette.outline, 0.8);

    // Hair cap with uneven anime bangs.
    ctx.beginPath();
    ctx.moveTo(headX - 8, headY + 1);
    ctx.bezierCurveTo(headX - 9, headY - 8, headX - 3, headY - 11, headX + 3, headY - 9);
    ctx.bezierCurveTo(headX + 9, headY - 9, headX + 10, headY - 3, headX + 8, headY + 2);
    ctx.lineTo(headX + 6, headY - 1);
    ctx.lineTo(headX + 4, headY - 6);
    ctx.lineTo(headX + 1, headY - 2);
    ctx.lineTo(headX - 2, headY - 7);
    ctx.lineTo(headX - 4, headY - 1);
    ctx.lineTo(headX - 7, headY - 4);
    ctx.closePath();
    ctx.fillStyle = palette.hair;
    ctx.fill();
    ctx.strokeStyle = palette.outline;
    ctx.lineWidth = 1;
    ctx.stroke();

    if (pose === "failed") {
      // Dizzy spiral eyes.
      for (const eyeX of [headX - 1.8, headX + 4]) {
        ctx.strokeStyle = palette.outline;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(eyeX, headY + 1.4, 2.3, -0.7, 4.6);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(eyeX, headY + 1.4, 1.15, 1.2, 6.1);
        ctx.stroke();
      }
      strokeMiniPath(
        [
          [headX + 1.5, headY + 6],
          [headX + 3, headY + 5.2],
          [headX + 4.5, headY + 6],
        ],
        "#9c6770",
        0.8
      );
    } else if (pose === "duck") {
      strokeMiniPath(
        [
          [headX - 3, headY + 1.5],
          [headX - 1, headY + 2.4],
          [headX + 1, headY + 1.5],
        ],
        palette.outline,
        0.85
      );
      strokeMiniPath(
        [
          [headX + 3, headY + 1.5],
          [headX + 4.5, headY + 2.4],
          [headX + 6, headY + 1.5],
        ],
        palette.outline,
        0.85
      );
    } else {
      // Anime eyes with large pupils, highlights and two small catchlights.
      fillMiniEllipse(headX - 1.7, headY + 1.3, 1.8, 2.8, palette.outline);
      fillMiniEllipse(headX + 4.1, headY + 1.3, 1.5, 2.7, palette.outline);
      fillMiniEllipse(headX - 2.2, headY + 0.8, 1.8, 2.1, palette.accent);
      fillMiniEllipse(headX + 3.8, headY + 0.8, 1.5, 2, palette.accent);
      fillMiniRect(headX - 2.4, headY - 0.1, 1, 1, "#ffffff");
      fillMiniRect(headX + 3.5, headY - 0.1, 1, 1, "#ffffff");
      if (pose === "fall") {
        strokeMiniPath(
          [[headX - 3.4, headY - 2], [headX + 0.2, headY - 0.7]],
          palette.outline,
          0.75
        );
        strokeMiniPath(
          [[headX + 3, headY - 0.8], [headX + 5.8, headY - 2]],
          palette.outline,
          0.75
        );
        fillMiniEllipse(headX + 2.8, headY + 5.1, 1.2, 1.5, "#8f5964");
      } else {
        strokeMiniPath(
          [
            [headX + 2.5, headY + 5],
            [headX + 3.5, headY + 5.8],
            [headX + 4.5, headY + 5],
          ],
          "#a75f69",
          0.75
        );
      }
    }

    fillMiniRect(headX - 3, headY + 5, 2, 1, "rgba(218, 121, 135, 0.45)");
    fillMiniRect(headX + 5, headY + 5, 2, 1, "rgba(218, 121, 135, 0.4)");
    fillMiniRect(headX + 7.5, headY + 3, 1.5, 1, palette.skin);

    if (pose !== "failed") {
      if (pose === "duck") {
        fillMiniEllipse(headX - 5.5, headY - 6.5, 1.3, 1.3, palette.accent);
      } else {
        strokeMiniPath([[headX + 3, headY - 9], [headX + 3, headY - 14]], palette.accent, 0.8);
        ctx.save();
        if (pose === "takeoff") {
          ctx.shadowColor = palette.accent;
          ctx.shadowBlur = 9;
        }
        fillMiniEllipse(headX + 3, headY - 15.2, 1.6, 1.6, "#fff8d8", palette.accent, 0.7);
        ctx.restore();
      }
    }

    if (palette.accessory === "whale") {
      fillMiniPolygon(
        [
          [headX - 4, headY - 2],
          [headX - 10, headY - 8],
          [headX - 7, headY + 2],
        ],
        palette.accent
      );
      fillMiniRect(headX + 3, headY - 8, 4, 3, palette.accent, 1);
    } else if (palette.accessory === "dragon") {
      fillMiniPolygon(
        [
          [headX - 3, headY - 6],
          [headX - 7, headY - 15],
          [headX, headY - 7],
        ],
        palette.hairLight
      );
      fillMiniPolygon(
        [
          [headX + 5, headY - 7],
          [headX + 7, headY - 15],
          [headX + 9, headY - 6],
        ],
        palette.hairLight
      );
    }
  }

  function drawMiniFrontAccessory(palette, pose) {
    const isLow = pose === "duck" || pose === "failed";
    const headY =
      pose === "takeoff" ? -52 : pose === "rise" ? -59 : pose === "fall" ? -54 : isLow ? -32 : -55;
    const headX =
      pose === "duck" ? 8 : pose === "failed" ? 5 : pose === "rise" ? 5 : pose === "fall" ? 4 : 3;

    if (palette.accessory === "moon") {
      strokeMiniPath([[7, -28], [11, -13]], palette.accent, 2);
      fillMiniRect(headX + 4, headY - 6, 4, 2, palette.accent, 1);
    } else if (palette.accessory === "medical") {
      fillMiniRect(8, -27, 10, 12, palette.outline, 2);
      fillMiniRect(9, -26, 8, 9, "#ffffff");
      fillMiniRect(12, -24, 2, 5, palette.accent);
      fillMiniRect(11, -23, 4, 2, palette.accent);
    } else if (palette.accessory === "flower") {
      const centerX = pose === "duck" ? 11 : 7;
      for (let petal = 0; petal < 4; petal += 1) {
        const angle = (Math.PI / 2) * petal;
        fillMiniRect(
          centerX + Math.cos(angle) * 4 - 1,
          headY - 8 + Math.sin(angle) * 4 - 1,
          3,
          3,
          palette.outfitLight,
          1
        );
      }
      fillMiniRect(centerX, headY - 8, 3, 3, palette.accent, 1);
      fillMiniRect(7, -28, 7, 10, palette.outline, 2);
      fillMiniRect(8, -27, 5, 8, palette.outfitLight);
    } else if (palette.accessory === "scythe") {
      fillMiniRect(-6, -34, 2, 2, palette.accent);
      fillMiniRect(0, -28, 2, 2, palette.accent);
      fillMiniRect(-3, -20, 2, 2, palette.accent);
    } else if (palette.accessory === "whale") {
      fillMiniRect(2, -21, 5, 4, palette.outfitLight, 2);
      fillMiniRect(3, -20, 3, 2, palette.accent, 1);
    } else if (palette.accessory === "dragon") {
      fillMiniRect(-23, headY - 10, 9, 6, "#aebce5", 3);
      fillMiniRect(-20, headY - 12, 5, 5, "#c6d2ef", 3);
      fillMiniRect(-19, headY - 9, 2, 2, palette.outline);
      fillMiniRect(-16, headY - 9, 2, 2, palette.outline);
    }
  }

  function drawMiniRunner(pose, phase) {
    const palette = selectedCharacter.sprite;
    const outline = palette.outline;
    const isDuck = pose === "duck";
    const isTakeoff = pose === "takeoff";
    const isRise = pose === "rise";
    const isFall = pose === "fall";
    const isFailed = pose === "failed";

    drawMiniHairBack(palette, pose);
    drawMiniBackAccessory(palette, pose);

    if (isFailed) {
      // Sitting on the ground with legs folded forward and arms hanging down.
      drawLimb([[-4, -12], [7, -7], [16, -3]], palette.skin, outline, 3.8);
      drawLimb([[6, -11], [12, -6], [18, -2]], palette.skin, outline, 3.6);
      fillMiniRect(14, -5, 7, 4, palette.shoe, 2);
      fillMiniRect(-9, -29, 19, 20, palette.outfitLight, 7);
      fillMiniEllipse(0, -18, 14, 11, palette.outfit, outline, 0.95);
      fillMiniRect(-3, -24, 7, 11, palette.outfitLight, 2);
      fillMiniRect(-10, -12, 20, 2, palette.accent, 1);
      drawLimb([[-7, -29], [-14, -19], [-13, -11]], palette.outfit, outline, 3);
      drawLimb([[6, -28], [13, -20], [12, -12]], palette.outfit, outline, 3);
      fillMiniRect(-15, -12, 3, 3, palette.skin, 1);
      fillMiniRect(10, -13, 3, 3, palette.skin, 1);
      fillMiniRect(1, -34, 5, 5, palette.skin, 2);
    } else if (isDuck) {
      // A deliberately round, compressed crouch with tucked antenna and deep knees.
      drawLimb([[-4, -12], [-12, -5], [-2, -2]], palette.skin, outline, 3.8);
      drawLimb([[5, -12], [13, -5], [7, -1]], palette.skin, outline, 3.8);
      fillMiniRect(-7, -5, 7, 4, palette.shoe, 2);
      fillMiniRect(6, -4, 7, 4, palette.shoe, 2);
      fillMiniEllipse(0, -19, 14, 12.5, palette.outfit, outline, 1);
      fillMiniEllipse(-2, -20, 11, 9.5, palette.outfitLight);
      fillMiniRect(-11, -13, 22, 2.2, palette.accent, 1);
      fillMiniEllipse(-6, -23, 2.5, 3.2, palette.outfit, outline, 0.8);
      drawLimb([[5, -22], [15, -16], [13, -10]], palette.outfit, outline, 3.4);
      fillMiniRect(12, -12, 4, 4, palette.skin, 1);
    } else if (isTakeoff) {
      // Knees deeply bent, arms swung back and head marker charged.
      drawLimb([[-3, -14], [-10, -9], [-7, -3]], palette.skin, outline, 3.8);
      drawLimb([[4, -14], [10, -8], [8, -2]], palette.skin, outline, 3.8);
      fillMiniRect(-10, -5, 7, 4, palette.shoe, 2);
      fillMiniRect(7, -4, 7, 4, palette.shoe, 2);
      drawLimb([[-5, -37], [-14, -31], [-16, -26]], palette.outfit, outline, 3.6);
      drawLimb([[5, -37], [-4, -30], [-7, -25]], palette.outfit, outline, 3.6);
      fillMiniRect(-18, -28, 3, 3, palette.skin, 1);
      fillMiniRect(-9, -27, 3, 3, palette.skin, 1);
      fillMiniRect(-3, -44, 6, 6, palette.skin, 2);
      fillMiniOutlinedPolygon(
        [
          [-7, -39],
          [7, -39],
          [10, -15],
          [7, -11],
          [3, -14],
          [0, -10],
          [-3, -14],
          [-7, -11],
          [-10, -15],
        ],
        palette.outfit,
        outline,
        0.95
      );
      fillMiniRect(-2, -38, 5, 16, palette.outfitLight, 1);
      fillMiniRect(-8, -17, 17, 2, palette.accent, 1);
    } else if (isRise) {
      // Elongated airborne pose: legs extended, arms lifted, body stretched.
      drawLimb([[-4, -16], [-8, -9], [-8, -2]], palette.skin, outline, 3.8);
      drawLimb([[4, -16], [9, -9], [11, -2]], palette.skin, outline, 3.8);
      fillMiniRect(-11, -4, 7, 4, palette.shoe, 2);
      fillMiniRect(10, -4, 7, 4, palette.shoe, 2);
      drawLimb([[-5, -39], [-14, -49], [-13, -55]], palette.outfit, outline, 3.8);
      drawLimb([[5, -39], [15, -50], [14, -56]], palette.outfit, outline, 3.8);
      fillMiniRect(-15, -58, 4, 4, palette.skin, 1);
      fillMiniRect(13, -59, 4, 4, palette.skin, 1);
      fillMiniRect(-3, -47, 6, 7, palette.skin, 2);
      fillMiniOutlinedPolygon(
        [
          [-6, -42],
          [6, -42],
          [8, -16],
          [5, -12],
          [2, -16],
          [-2, -11],
          [-5, -16],
          [-7, -12],
          [-8, -16],
        ],
        palette.outfit,
        outline,
        0.95
      );
      fillMiniRect(-2, -40, 5, 20, palette.outfitLight, 1);
      fillMiniRect(-7, -18, 15, 2, palette.accent, 1);
    } else if (isFall) {
      // Tucked legs and spread arms for balance; tense face is applied by the head renderer.
      drawLimb([[-4, -15], [-9, -12], [-6, -6]], palette.skin, outline, 3.7);
      drawLimb([[4, -15], [10, -12], [7, -5]], palette.skin, outline, 3.7);
      fillMiniRect(-10, -8, 7, 4, palette.shoe, 2);
      fillMiniRect(7, -7, 7, 4, palette.shoe, 2);
      drawLimb([[-5, -38], [-14, -36], [-19, -34]], palette.outfit, outline, 3.6);
      drawLimb([[5, -38], [14, -36], [19, -34]], palette.outfit, outline, 3.6);
      fillMiniRect(-21, -36, 3, 3, palette.skin, 1);
      fillMiniRect(18, -36, 3, 3, palette.skin, 1);
      fillMiniRect(-3, -44, 6, 6, palette.skin, 2);
      fillMiniOutlinedPolygon(
        [
          [-6, -40],
          [6, -40],
          [9, -17],
          [6, -13],
          [3, -17],
          [0, -12],
          [-3, -17],
          [-6, -13],
          [-8, -17],
        ],
        palette.outfit,
        outline,
        0.95
      );
      fillMiniRect(-2, -38, 5, 16, palette.outfitLight, 1);
      fillMiniRect(-7, -20, 15, 2, palette.accent, 1);
    } else {
      // Run: one leg reaches forward, the other kicks back, arms swing in opposition.
      const stride = phase === 0 ? 1 : -1;
      const rearFootX = stride > 0 ? -20 : -12;
      const frontFootX = stride > 0 ? 14 : 21;
      const rearArmX = stride > 0 ? -19 : -10;
      const frontArmX = stride > 0 ? 15 : 23;
      drawLimb([[-3, -14], [-11, -9], [rearFootX + 5, -3]], palette.skin, outline, 3.7);
      drawLimb([[4, -14], [10, -9], [frontFootX - 4, -2]], palette.skin, outline, 3.7);
      fillMiniRect(rearFootX, -4, 8, 4, palette.shoe, 2);
      fillMiniRect(frontFootX - 5, -3, 8, 4, palette.shoe, 2);
      drawLimb([[-5, -38], [-13, -31], [rearArmX, -27]], palette.outfit, outline, 3.5);
      drawLimb([[5, -38], [13, -32], [frontArmX, -27]], palette.outfit, outline, 3.5);
      fillMiniRect(rearArmX - 1, -29, 3, 3, palette.skin, 1);
      fillMiniRect(frontArmX - 1, -29, 3, 3, palette.skin, 1);
      fillMiniRect(-3, -45, 6, 6, palette.skin, 2);
      fillMiniOutlinedPolygon(
        [
          [-7, -40],
          [7, -40],
          [10, -17],
          [7, -12],
          [3, -15],
          [0, -11],
          [-3, -15],
          [-7, -12],
          [-10, -17],
        ],
        palette.outfit,
        outline,
        0.95
      );
      fillMiniRect(-2, -39, 5, 18, palette.outfitLight, 1);
      fillMiniRect(-6, -23, 12, 3, palette.accent, 1);
    }

    drawMiniHead(palette, pose);
    drawMiniFrontAccessory(palette, pose);

    if (isFailed) {
      const time = performance.now() / 700;
      drawMiniStar(8, -57 + Math.sin(time) * 1.2, 4.2, palette.accent, time * 0.7);
      drawMiniStar(-6, -56 + Math.sin(time + 1.8) * 1.2, 3.4, "#d9a653", -time * 0.8);
      drawMiniStar(17, -48 + Math.sin(time + 3) * 1.1, 2.9, palette.outfitLight, time);
    }
  }

  function drawMiniStar(centerX, centerY, outerRadius, color, rotation = 0) {
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);
    ctx.beginPath();
    for (let point = 0; point < 10; point += 1) {
      const radius = point % 2 === 0 ? outerRadius : outerRadius * 0.42;
      const angle = -Math.PI / 2 + (Math.PI * point) / 5;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (point === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawSelectedCharacter() {
    if (!selectedCharacter) return false;

    const image = characterImages.get(selectedCharacter.id);
    if (!image?.complete || image.naturalWidth === 0) return false;

    const dino = state.dino;
    const pose =
      state.mode === "gameover"
        ? "failed"
        : dino.ducking
          ? "duck"
          : !dino.grounded
            ? dino.jumpAge < 0.14
              ? "takeoff"
              : dino.vy < 0
                ? "rise"
                : "fall"
            : state.mode === "running"
              ? "run"
              : "stand";
    const centerX = dino.x + 48;
    const bob = pose === "run" ? Math.sin(dino.runCycle * Math.PI) * 1.4 : 0;
    const imageAspect = image.naturalWidth / image.naturalHeight;

    ctx.save();
    ctx.fillStyle = "rgba(31, 30, 29, 0.12)";
    ctx.beginPath();
    ctx.ellipse(
      centerX,
      GROUND_Y + 2,
      pose === "duck" || pose === "failed" ? 70 : 48,
      7,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    if (pose === "rise" || pose === "fall") {
      const time = performance.now() / 180;
      ctx.strokeStyle = selectedCharacter.accent;
      ctx.fillStyle = selectedCharacter.accent;
      ctx.globalAlpha = 0.42;
      for (let line = 0; line < 3; line += 1) {
        const lineY = dino.y - 25 - line * 13 + Math.sin(time + line) * 2;
        ctx.beginPath();
        ctx.moveTo(centerX - 30 - line * 4, lineY);
        ctx.lineTo(centerX - 50 - line * 6, lineY);
        ctx.stroke();
      }
      for (let dot = 0; dot < 5; dot += 1) {
        const dotX = centerX - 55 - dot * 8 + Math.sin(time * 0.6 + dot) * 2;
        const dotY = dino.y - 8 - dot * 11 + Math.cos(time + dot) * 2;
        ctx.beginPath();
        ctx.arc(dotX, dotY, dot % 2 === 0 ? 2.2 : 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    if (pose === "duck") {
      const displayedHeight = 136;
      const displayedWidth = displayedHeight * imageAspect;
      const sourceSplit = 0.56;
      const upperHeight = 96;
      const lowerHeight = displayedHeight - upperHeight;
      const left = centerX - displayedWidth / 2;

      // Compress only the lower body; the face and torso keep their original proportions.
      ctx.drawImage(
        image,
        0,
        image.naturalHeight * sourceSplit,
        image.naturalWidth,
        image.naturalHeight * (1 - sourceSplit),
        left,
        dino.y - lowerHeight,
        displayedWidth * 1.06,
        lowerHeight
      );
      ctx.drawImage(
        image,
        0,
        0,
        image.naturalWidth,
        image.naturalHeight * sourceSplit,
        left,
        dino.y - displayedHeight,
        displayedWidth,
        upperHeight
      );
      ctx.restore();
      return true;
    }

    const baseHeight = pose === "rise" ? 198 : pose === "fall" ? 190 : pose === "failed" ? 168 : 188;
    const baseWidth = baseHeight * imageAspect;

    ctx.translate(centerX, dino.y - bob);
    if (pose === "failed") {
      ctx.translate(-12, -20);
      ctx.rotate(0.72);
    } else if (pose === "rise") {
      ctx.rotate(-0.055);
    } else if (pose === "fall") {
      ctx.rotate(0.07);
    } else if (pose === "takeoff") {
      ctx.rotate(0.035);
    } else if (pose === "run") {
      ctx.rotate(0.014);
    }
    ctx.drawImage(image, -baseWidth / 2, -baseHeight, baseWidth, baseHeight);
    ctx.restore();

    if (pose === "takeoff") {
      ctx.save();
      ctx.shadowColor = selectedCharacter.accent;
      ctx.shadowBlur = 14;
      ctx.fillStyle = "#fff8d8";
      ctx.beginPath();
      ctx.arc(centerX + 21, dino.y - baseHeight - 10, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (pose === "failed") {
      const time = performance.now() / 650;
      drawMiniStar(centerX + 33, dino.y - 184 + Math.sin(time) * 3, 5, selectedCharacter.accent, time);
      drawMiniStar(centerX - 15, dino.y - 198 + Math.sin(time + 1.5) * 3, 3.7, "#d9a653", -time);
      drawMiniStar(centerX + 58, dino.y - 170 + Math.sin(time + 3) * 2.5, 3.1, "#ffffff", time * 0.7);
    }
    return true;
  }

  function drawRunner(ink) {
    if (!drawSelectedCharacter()) {
      drawDino(ink);
    }
  }

  function drawTinyX(x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 2, 2);
    ctx.fillRect(x + 4, y, 2, 2);
    ctx.fillRect(x + 2, y + 2, 2, 2);
    ctx.fillRect(x, y + 4, 2, 2);
    ctx.fillRect(x + 4, y + 4, 2, 2);
  }

  function drawCactus(obstacle, ink) {
    const { x, variant } = obstacle;
    const large = variant.kind === "large";
    const stemWidth = large ? 12 : 10;
    const spacing = large ? 22 : 16;
    const armReach = large ? 18 : 16;
    const startX = x + variant.width / 2 - ((variant.stems - 1) * spacing) / 2;
    const top = GROUND_Y - variant.height;

    ctx.save();
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;
    ctx.lineWidth = stemWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (let index = 0; index < variant.stems; index += 1) {
      const stemX = startX + index * spacing;
      const isLeftEdge = index === 0;
      const isRightEdge = index === variant.stems - 1;
      const stemTop = top + (index === 1 && variant.stems === 3 ? 5 : 0);

      ctx.beginPath();
      ctx.moveTo(stemX, stemTop + stemWidth / 2);
      ctx.lineTo(stemX, GROUND_Y - stemWidth / 2);
      ctx.stroke();

      if (isLeftEdge) {
        const connectorY = stemTop + variant.height * 0.58;
        const armTop = stemTop + variant.height * 0.31;
        ctx.beginPath();
        ctx.moveTo(stemX, connectorY);
        ctx.quadraticCurveTo(
          stemX - armReach * 0.72,
          connectorY,
          stemX - armReach,
          connectorY - 7
        );
        ctx.lineTo(stemX - armReach, armTop);
        ctx.stroke();
      }

      if (isRightEdge) {
        const connectorY = stemTop + variant.height * 0.49;
        const armTop = stemTop + variant.height * 0.25;
        ctx.beginPath();
        ctx.moveTo(stemX, connectorY);
        ctx.quadraticCurveTo(
          stemX + armReach * 0.72,
          connectorY,
          stemX + armReach,
          connectorY - 7
        );
        ctx.lineTo(stemX + armReach, armTop);
        ctx.stroke();
      }
    }

    // Short roots give the cluster a grounded silhouette without a flat block.
    ctx.fillRect(x + 3, GROUND_Y - 3, variant.width - 6, 3);
    ctx.restore();
  }

  function drawPtero(obstacle, ink) {
    const x = obstacle.x;
    const y = obstacle.y;
    const wingUp = obstacle.frame < 0.5;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1.1, 1.1);
    ctx.fillStyle = ink;

    // Tail.
    ctx.beginPath();
    ctx.moveTo(2, 20);
    ctx.lineTo(12, 23);
    ctx.lineTo(5, 27);
    ctx.closePath();
    ctx.fill();

    // Wing changes between two clean, readable silhouettes.
    ctx.beginPath();
    if (wingUp) {
      ctx.moveTo(25, 20);
      ctx.lineTo(22, 14);
      ctx.lineTo(19, 4);
      ctx.lineTo(15, 4);
      ctx.lineTo(16, 15);
      ctx.lineTo(5, 10);
      ctx.lineTo(9, 18);
      ctx.lineTo(19, 20);
    } else {
      ctx.moveTo(25, 21);
      ctx.lineTo(21, 27);
      ctx.lineTo(18, 35);
      ctx.lineTo(14, 36);
      ctx.lineTo(15, 27);
      ctx.lineTo(4, 32);
      ctx.lineTo(8, 26);
      ctx.lineTo(19, 21);
    }
    ctx.closePath();
    ctx.fill();

    // Tapered body.
    ctx.beginPath();
    ctx.moveTo(9, 21);
    ctx.quadraticCurveTo(17, 17, 31, 20);
    ctx.lineTo(37, 21);
    ctx.lineTo(38, 28);
    ctx.quadraticCurveTo(27, 32, 13, 27);
    ctx.closePath();
    ctx.fill();

    // Head sits above the body so the profile stays readable at game scale.
    ctx.beginPath();
    ctx.moveTo(35, 22);
    ctx.lineTo(36, 13);
    ctx.quadraticCurveTo(41, 9, 46, 13);
    ctx.lineTo(46, 24);
    ctx.lineTo(38, 27);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(44, 16);
    ctx.lineTo(57, 21);
    ctx.lineTo(45, 24);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(37, 13);
    ctx.lineTo(29, 7);
    ctx.lineTo(39, 17);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = COLORS.accent;
    ctx.fillRect(41, 14, 3, 3);
    ctx.restore();
  }

  function drawCloud(cloud, color) {
    const x = Math.round(cloud.x);
    const y = Math.round(cloud.y);
    const s = cloud.scale;
    ctx.fillStyle = color;
    ctx.fillRect(x + 16 * s, y + 9 * s, 54 * s, 8 * s);
    ctx.fillRect(x + 8 * s, y + 13 * s, 70 * s, 7 * s);
    ctx.fillRect(x + 24 * s, y + 5 * s, 15 * s, 8 * s);
    ctx.fillRect(x + 42 * s, y + 7 * s, 11 * s, 8 * s);
  }

  function drawMoon(blend, ink) {
    if (blend < 0.02) return;

    ctx.save();
    ctx.globalAlpha = Math.min(1, (blend - 0.02) * 1.5);
    const moonX = 955 - (state.distance * 0.012) % 1400;
    const wrappedX = moonX < -80 ? moonX + 1400 : moonX;
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(wrappedX, 82, 25, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(wrappedX + 12, 74, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawStars(blend, ink) {
    if (blend < 0.03) return;
    ctx.save();
    ctx.globalAlpha = blend;
    ctx.fillStyle = ink;
    const stars = [
      [172, 78, 2],
      [295, 122, 2],
      [430, 66, 2],
      [612, 100, 2],
      [775, 54, 2],
      [840, 129, 2],
      [1080, 92, 2],
      [1045, 52, 2],
    ];
    for (const [x, y, size] of stars) {
      ctx.fillRect(x, y, size, size);
    }
    ctx.restore();
  }

  function drawGround(ink, cloudColor) {
    ctx.fillStyle = ink;
    ctx.fillRect(0, GROUND_Y, WORLD.width, 2);

    const offset = state.groundOffset;
    for (let x = -48 + offset; x < WORLD.width + 60; x += 48) {
      ctx.fillRect(x, GROUND_Y + 10, 15, 2);
      ctx.fillRect(x + 28, GROUND_Y + 19, 5, 2);
      if (x % 144 === 0) {
        ctx.fillRect(x + 12, GROUND_Y + 28, 9, 2);
      }
    }

    ctx.fillStyle = cloudColor;
    ctx.fillRect(0, GROUND_Y + 38, WORLD.width, 1);
  }

  function drawScore(ink, mutedInk) {
    const current = String(Math.floor(state.score)).padStart(5, "0");
    ctx.save();
    ctx.textBaseline = "top";
    ctx.textAlign = "right";
    ctx.font = '700 18px "Courier New", monospace';
    ctx.fillStyle = mutedInk;
    ctx.letterSpacing = "4px";
    ctx.fillText(`HI ${String(state.best).padStart(5, "0")}`, WORLD.width - 210, 30);
    ctx.fillStyle = ink;
    ctx.fillText(current, WORLD.width - 36, 30);
    ctx.restore();
  }

  function drawStartMessage(ink, mutedInk) {
    if (state.mode !== "ready") return;

    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = ink;
    ctx.font = '700 21px "Courier New", "Microsoft YaHei", monospace';
    ctx.fillText("按空格或点击画面开始", WORLD.width / 2, 146);
    ctx.fillStyle = mutedInk;
    ctx.font = '700 11px "Courier New", "Microsoft YaHei", monospace';
    ctx.fillText("SPACE / ↑  JUMP     ↓  DUCK", WORLD.width / 2, 178);
    ctx.restore();
  }

  function drawGameOver(ink, mutedInk) {
    if (state.mode !== "gameover") return;

    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = ink;
    ctx.font = '700 23px "Courier New", monospace';
    ctx.fillText("G A M E   O V E R", WORLD.width / 2, 106);
    ctx.fillStyle = mutedInk;
    ctx.font = '700 12px "Courier New", "Microsoft YaHei", monospace';
    ctx.fillText("按空格 / ↑ 再来一局 · 按 C 切换角色", WORLD.width / 2, 143);
    drawRestartIcon(WORLD.width / 2, 175, ink);
    ctx.restore();
  }

  function drawRestartIcon(x, y, ink) {
    ctx.save();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 12, -0.35 * Math.PI, 1.37 * Math.PI);
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.moveTo(x + 8, y - 15);
    ctx.lineTo(x + 17, y - 10);
    ctx.lineTo(x + 8, y - 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawNightTransition(blend) {
    if (blend < 0.02) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, blend * 0.92);
    ctx.fillStyle = COLORS.nightBg;
    ctx.fillRect(0, 0, WORLD.width, WORLD.height);
    ctx.restore();
  }

  function render() {
    const blend = state.nightBlend;
    const ink = mixColor(COLORS.dayInk, COLORS.nightInk, blend);
    const cloudColor = mixColor(COLORS.dayCloud, COLORS.nightCloud, blend);
    const mutedInk = mixColor("#a8a49c", "#777b80", blend);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = COLORS.dayBg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(
      (viewport.width / WORLD.width) * viewport.dpr,
      0,
      0,
      (viewport.height / WORLD.height) * viewport.dpr,
      0,
      0
    );
    ctx.imageSmoothingEnabled = false;

    drawNightTransition(blend);
    drawStars(blend, ink);
    drawMoon(blend, ink);

    for (const cloud of state.clouds) {
      drawCloud(cloud, cloudColor);
    }

    drawGround(ink, cloudColor);
    drawRunner(ink);

    for (const obstacle of state.obstacles) {
      if (obstacle.type === "cactus") drawCactus(obstacle, ink);
      else drawPtero(obstacle, ink);
    }

    drawScore(ink, mutedInk);
    drawStartMessage(ink, mutedInk);
    drawGameOver(ink, mutedInk);

    if (state.flash > 0) {
      ctx.save();
      const gradient = ctx.createLinearGradient(state.dino.x - 20, 0, state.dino.x + 150, 0);
      gradient.addColorStop(0, "rgba(232, 101, 55, 0)");
      gradient.addColorStop(0.3, hexToRgba(selectedCharacter?.accent || COLORS.accent, state.flash * 0.22));
      gradient.addColorStop(1, "rgba(232, 101, 55, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, WORLD.width, WORLD.height);
      ctx.restore();
    }
  }

  function frame(now) {
    if (!state.lastTime) state.lastTime = now;
    const dt = Math.min((now - state.lastTime) / 1000, 0.033);
    state.lastTime = now;

    updateDino(dt);
    updateWorld(dt);
    render();
    window.requestAnimationFrame(frame);
  }

  function handleKeyDown(event) {
    const jumpKeys = [" ", "Spacebar", "ArrowUp", "KeyW"];
    const duckKeys = ["ArrowDown", "KeyS"];
    const targetIsButton = event.target instanceof Element && Boolean(event.target.closest("button"));

    if (screenMode === "select") {
      if ((jumpKeys.includes(event.code) || event.code === "Enter") && !targetIsButton) {
        event.preventDefault();
        beginSelectedGame();
      }
      return;
    }

    if (event.code === "KeyC" && !event.repeat) {
      event.preventDefault();
      showCharacterSelection();
      return;
    }

    if (jumpKeys.includes(event.code) || jumpKeys.includes(event.key)) {
      event.preventDefault();
      if (!event.repeat) jump();
      return;
    }

    if (duckKeys.includes(event.code) || duckKeys.includes(event.key)) {
      event.preventDefault();
      setDuck(true);
    }
  }

  function handleKeyUp(event) {
    const duckKeys = ["ArrowDown", "KeyS"];
    if (duckKeys.includes(event.code) || duckKeys.includes(event.key)) {
      setDuck(false);
    }
  }

  startCharacterButton.addEventListener("click", beginSelectedGame);
  changeCharacterButton.addEventListener("click", showCharacterSelection);

  canvas.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    restartOrStart();
  });

  jumpButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    restartOrStart();
  });

  duckButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    setDuck(true);
  });

  for (const eventName of ["pointerup", "pointercancel", "pointerleave"]) {
    duckButton.addEventListener(eventName, () => setDuck(false));
  }

  window.addEventListener("keydown", handleKeyDown, { passive: false });
  window.addEventListener("keyup", handleKeyUp);
  window.addEventListener("blur", () => setDuck(false));
  window.addEventListener("resize", resizeCanvas);

  if ("ResizeObserver" in window) {
    new ResizeObserver(resizeCanvas).observe(canvas);
  }

  preloadCharacterImages();
  buildCharacterPicker();
  selectCharacter(selectedCharacter.id, false);
  resizeCanvas();
  render();
  window.requestAnimationFrame(frame);
})();
