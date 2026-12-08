(() => {
  "use strict";

  const WIDTH = 960;
  const HEIGHT = 540;
  const FIXED_STEP = 1 / 60;
  const TRAP_ACTIVATION_TIME = 0.55;
  const PLAYER_INVULNERABILITY_TIME = 1;
  const ARENA = { left: 36, top: 34, right: 924, bottom: 506 };
  const LEVEL_CONFIGS = [
    {
      name: "TRAP TRAINING",
      objective: { type: "capture-all", target: 2, label: "CAPTURE BOTH RAIDERS" },
      tutorial: {
        startCopy: "TRAP TRAINING: Move with WASD or the arrow keys. Press SPACE to place a trap, then retreat to lure both Raiders into its ring.",
        statusTip: "MOVE: WASD/ARROWS. PLACE: SPACE. LURE: retreat and lead both Raiders through your trap."
      },
      enemyWaves: [
        { enemies: ["raider", "raider"], spawnInterval: 1.25, intermission: 0 }
      ],
      spawnLocations: [{ x: 480, y: 58 }, { x: 900, y: 270 }, { x: 480, y: 482 }, { x: 60, y: 270 }],
      hazards: {
        enabled: false,
        cycleDuration: 7,
        warningStart: 2.1,
        activeStart: 3,
        activeDuration: 1.25,
        damage: 14,
        damageCooldown: 0.8,
        traps: []
      },
      timer: 150,
      trapResources: { maxActive: 4, cooldown: 2.5, triggerRadius: 82, armTime: 0.35, lifetime: 20 },
      enemyStats: { speedMultiplier: 1, healthBonus: 0, damageMultiplier: 1 },
      completionDelay: 1.5
    },
    {
      name: "HAZARD SHIFT",
      objective: { type: "capture-all", target: 4, label: "CAPTURE ALL ENEMIES" },
      enemyWaves: [
        { enemies: ["raider", "raider"], spawnInterval: 0.95, intermission: 0.9 },
        { enemies: ["raider", "brute"], spawnInterval: 0.8, intermission: 0 }
      ],
      spawnLocations: [{ x: 60, y: 270 }, { x: 900, y: 270 }, { x: 480, y: 58 }, { x: 480, y: 482 }],
      hazards: {
        enabled: true,
        cycleDuration: 10,
        warningStart: 6,
        activeStart: 7.2,
        activeDuration: 1.4,
        damage: 12,
        damageCooldown: 0.8,
        traps: [
          { x: 250, y: 270, radius: 34, phaseOffset: 0 },
          { x: 710, y: 270, radius: 34, phaseOffset: 1.7 },
          { x: 480, y: 150, radius: 32, phaseOffset: 3.4 },
          { x: 480, y: 390, radius: 32, phaseOffset: 5.1 }
        ]
      },
      timer: 120,
      trapResources: { maxActive: 3, cooldown: 4, triggerRadius: 74, armTime: 0.45, lifetime: 14 },
      enemyStats: { speedMultiplier: 1.05, healthBonus: 0, damageMultiplier: 1 },
      completionDelay: 1.5
    },
    {
      name: "ENEMY MIX",
      objective: { type: "capture-all", target: 7, label: "CAPTURE ALL ENEMIES" },
      enemyWaves: [
        { enemies: ["raider", "skirmisher"], spawnInterval: 1, intermission: 1.2 },
        { enemies: ["brute", "raider"], spawnInterval: 0.95, intermission: 1.2 },
        { enemies: ["skirmisher", "raider", "brute"], spawnInterval: 0.9, intermission: 0 }
      ],
      spawnLocations: [{ x: 60, y: 58 }, { x: 900, y: 58 }, { x: 60, y: 482 }, { x: 900, y: 482 }, { x: 480, y: 58 }],
      hazards: {
        enabled: true,
        cycleDuration: 8,
        warningStart: 1.4,
        activeStart: 2.4,
        activeDuration: 1.2,
        damage: 14,
        damageCooldown: 0.8,
        traps: [
          { x: 250, y: 170, radius: 32, phaseOffset: 0 },
          { x: 710, y: 170, radius: 32, phaseOffset: 0.7 },
          { x: 250, y: 370, radius: 32, phaseOffset: 1.4 },
          { x: 710, y: 370, radius: 32, phaseOffset: 4 },
          { x: 480, y: 150, radius: 32, phaseOffset: 5.2 },
          { x: 480, y: 390, radius: 32, phaseOffset: 6.4 }
        ]
      },
      timer: 150,
      trapResources: { maxActive: 2, cooldown: 4.5, triggerRadius: 68, armTime: 0.55, lifetime: 13 },
      enemyStats: { speedMultiplier: 1.1, healthBonus: 0, damageMultiplier: 1.05 },
      completionDelay: 1.5
    },
    {
      name: "FINAL ARENA",
      objective: { type: "capture-all", target: 12, label: "CAPTURE ALL ENEMIES" },
      enemyWaves: [
        { enemies: ["raider", "raider", "brute"], spawnInterval: 0.9, intermission: 1.2 },
        { enemies: ["raider", "skirmisher", "brute"], spawnInterval: 0.9, intermission: 1.5 },
        { enemies: ["skirmisher", "raider", "brute"], spawnInterval: 0.8, intermission: 1.6 },
        { enemies: ["brute", "skirmisher", "brute"], spawnInterval: 0.7, intermission: 0 }
      ],
      spawnLocations: [{ x: 60, y: 58 }, { x: 900, y: 58 }, { x: 60, y: 482 }, { x: 900, y: 482 }, { x: 480, y: 58 }, { x: 480, y: 482 }],
      hazards: {
        enabled: true,
        cycleDuration: 7.5,
        warningStart: 1.2,
        activeStart: 2,
        activeDuration: 1.2,
        damage: 16,
        damageCooldown: 0.8,
        traps: [
          { x: 250, y: 170, radius: 32, phaseOffset: 0 },
          { x: 710, y: 170, radius: 32, phaseOffset: 0.6 },
          { x: 250, y: 370, radius: 32, phaseOffset: 3.3 },
          { x: 710, y: 370, radius: 32, phaseOffset: 3.3 },
          { x: 420, y: 150, radius: 30, phaseOffset: 4.8 },
          { x: 540, y: 150, radius: 30, phaseOffset: 4.8 },
          { x: 420, y: 390, radius: 30, phaseOffset: 6.2 },
          { x: 540, y: 390, radius: 30, phaseOffset: 6.2 }
        ]
      },
      timer: 210,
      trapResources: { maxActive: 2, cooldown: 4.8, triggerRadius: 66, armTime: 0.55, lifetime: 12 },
      enemyStats: { speedMultiplier: 1.16, healthBonus: 1, damageMultiplier: 1.12 },
      completionDelay: 4
    }
  ];
  const canvas = document.querySelector("#game-canvas");
  const ctx = canvas.getContext("2d");
  const overlay = document.querySelector("#game-overlay");
  const startButton = document.querySelector("#start-button");
  const restartButton = document.querySelector("#restart-button");
  const newCampaignButton = document.querySelector("#new-campaign-button");
  const pauseButton = document.querySelector("#pause-button");
  const healthFill = document.querySelector("#health-fill");
  const healthValue = document.querySelector("#health-value");
  const levelValue = document.querySelector("#level-value");
  const scoreValue = document.querySelector("#score-value");
  const timeValue = document.querySelector("#time-value");
  const trapsAvailableValue = document.querySelector("#traps-available-value");
  const enemiesDefeatedValue = document.querySelector("#enemies-defeated-value");
  const objectiveProgress = document.querySelector("#objective-progress");
  const objectiveProgressFill = document.querySelector("#objective-progress-fill");
  const objectiveProgressValue = document.querySelector("#objective-progress-value");
  const statusTip = document.querySelector("#status-tip");
  const trapStatus = document.querySelector("#trap-status");
  const trapState = document.querySelector("#trap-state");
  const trapCooldownFill = document.querySelector("#trap-cooldown-fill");
  const trapCount = document.querySelector("#trap-count");
  const soundToggle = document.querySelector("#sound-toggle");
  const soundState = document.querySelector("#sound-state");
  const objectiveLabel = document.querySelector("#objective-label");

  const keys = new Set();
  const touchControls = new Set();
  const obstacles = [
    { x: 142, y: 112, radius: 23 },
    { x: 818, y: 112, radius: 23 },
    { x: 142, y: 428, radius: 23 },
    { x: 818, y: 428, radius: 23 }
  ];
  const SOUND_EFFECTS = {
    trapPlaced: [
      [320, 0.09, "triangle", 0.035, 0],
      [470, 0.1, "sine", 0.025, 0.045]
    ],
    trapActivated: [
      [185, 0.1, "square", 0.035, 0],
      [115, 0.14, "sawtooth", 0.025, 0.04]
    ],
    enemyDefeated: [
      [620, 0.1, "triangle", 0.04, 0.02],
      [830, 0.17, "sine", 0.04, 0.09]
    ],
    playerDamaged: [
      [105, 0.12, "sawtooth", 0.045, 0],
      [72, 0.16, "triangle", 0.03, 0.04]
    ],
    levelComplete: [
      [523, 0.13, "triangle", 0.04, 0],
      [659, 0.13, "triangle", 0.04, 0.12],
      [784, 0.26, "sine", 0.045, 0.24]
    ],
    victory: [
      [523, 0.16, "triangle", 0.04, 0],
      [659, 0.16, "triangle", 0.04, 0.13],
      [784, 0.18, "triangle", 0.045, 0.26],
      [1047, 0.38, "sine", 0.05, 0.4]
    ],
    gameOver: [
      [220, 0.15, "square", 0.035, 0],
      [165, 0.23, "sawtooth", 0.03, 0.12]
    ]
  };
  const prefersReducedMotion = typeof window.matchMedia === "function"
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let pixelRatio = 1;
  let lastTime = 0;
  let accumulator = 0;
  let frameRequestId = null;
  let audioContext = null;
  let soundEnabled = false;
  let game;

  function resizeCanvas() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(WIDTH * pixelRatio);
    canvas.height = Math.round(HEIGHT * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    draw();
  }

  function createPlayer() {
    return {
      x: WIDTH / 2,
      y: HEIGHT / 2,
      radius: 14,
      boundaryRadius: 34,
      speed: 218,
      health: 100,
      facing: 0,
      invulnerable: 0,
      damageTimer: 0,
      damageDirection: 0,
      trapCooldown: 0,
      placeTrapCooldown: 0,
      walkTime: 0
    };
  }

  function resetGame() {
    stopAnimationLoop();
    game = {
      started: true,
      over: false,
      paused: false,
      victory: false,
      time: 0,
      score: 0,
      levelIndex: 0,
      currentLevel: null,
      levelTimeRemaining: 0,
      levelTimeElapsed: 0,
      levelStartingScore: 0,
      levelStartingEnemiesDefeated: 0,
      levelStartingHealth: 100,
      levelObjectiveComplete: false,
      enemiesDefeated: 0,
      levelCaptures: 0,
      objectiveTarget: 0,
      awaitingContinue: false,
      player: createPlayer(),
      enemies: [],
      placedTraps: [],
      particles: [],
      feedbacks: [],
      screenEffect: null,
      victoryCelebration: false,
      victoryBurstTimer: 0,
      victoryBurstCount: 0,
      waveIndex: 0,
      spawnIndex: 0,
      spawnRemaining: 0,
      spawnTimer: 0,
      waveDelay: 0,
      tipTimer: 2.5
    };
    loadLevel(0);
    overlay.classList.add("is-hidden");
    overlay.classList.remove("is-victory");
    overlay.classList.remove("is-paused");
    overlay.classList.remove("is-complete");
    restartButton.hidden = true;
    newCampaignButton.hidden = true;
    lastTime = performance.now();
    accumulator = 0;
    scheduleFrame();
  }

  function loadLevel(levelIndex) {
    const level = LEVEL_CONFIGS[levelIndex];
    if (!level) throw new RangeError(`No level configuration at index ${levelIndex}`);
    if (level.objective.type !== "capture-all") {
      throw new Error(`Unsupported objective type: ${level.objective.type}`);
    }
    const enemyCount = level.enemyWaves.reduce((total, wave) => total + wave.enemies.length, 0);
    if (level.objective.target !== enemyCount) {
      throw new Error(`Level ${levelIndex + 1} objective target must match its enemy roster`);
    }
    game.levelIndex = levelIndex;
    game.currentLevel = level;
    game.levelTimeRemaining = level.timer;
    game.levelTimeElapsed = 0;
    game.levelStartingScore = game.score;
    game.levelStartingEnemiesDefeated = game.enemiesDefeated;
    game.levelStartingHealth = game.player.health;
    game.levelObjectiveComplete = false;
    game.awaitingContinue = false;
    game.paused = false;
    game.screenEffect = null;
    game.victoryCelebration = false;
    game.victoryBurstTimer = 0;
    game.victoryBurstCount = 0;
    game.levelCaptures = 0;
    game.objectiveTarget = level.objective.target;
    game.waveIndex = 0;
    game.waveSpawnIndex = 0;
    game.spawnIndex = 0;
    game.spawnRemaining = level.enemyWaves[0].enemies.length;
    game.spawnTimer = 0.5;
    game.waveDelay = 0;
    game.enemies = [];
    game.placedTraps = [];
    game.particles = [];
    game.feedbacks = [];
    game.tipTimer = level.tutorial ? 10 : 2.5;

    const player = game.player;
    player.x = WIDTH / 2;
    player.y = HEIGHT / 2;
    player.facing = 0;
    player.invulnerable = 0;
    player.damageTimer = 0;
    player.damageDirection = 0;
    player.trapCooldown = 0;
    player.placeTrapCooldown = 0;
    player.walkTime = 0;
    keys.clear();
    touchControls.clear();

    objectiveLabel.textContent = level.objective.label;
    objectiveProgress.setAttribute("aria-label", `Level ${levelIndex + 1} objective progress`);
    statusTip.textContent = level.tutorial
      ? level.tutorial.statusTip
      : `Level ${levelIndex + 1}: ${level.name}. Capture every enemy.`;
    updateHud();
    draw();
  }

  function frame(now) {
    frameRequestId = null;
    if (!game.started) return;
    const elapsed = Math.max(0, (now - lastTime) / 1000);
    lastTime = now;
    accumulator += Math.min(elapsed, 0.25);
    while (accumulator >= FIXED_STEP && game.started) {
      update(FIXED_STEP);
      if (!game.started) {
        accumulator = 0;
        break;
      }
      accumulator -= FIXED_STEP;
    }
    draw();
    scheduleFrame();
  }

  function scheduleFrame() {
    if (game.started && frameRequestId === null) {
      frameRequestId = requestAnimationFrame(frame);
    }
  }

  function stopAnimationLoop() {
    if (frameRequestId !== null) cancelAnimationFrame(frameRequestId);
    frameRequestId = null;
    accumulator = 0;
  }

  function update(dt) {
    if (!game.started || game.paused) return;
    game.time += dt;
    game.levelTimeElapsed += dt;
    if (!game.levelObjectiveComplete) {
      game.levelTimeRemaining = Math.max(0, game.levelTimeRemaining - dt);
      if (game.levelTimeRemaining <= 0) {
        endGame("time");
        return;
      }
    }
    const player = game.player;
    player.invulnerable = Math.max(0, player.invulnerable - dt);
    player.damageTimer = Math.max(0, player.damageTimer - dt);
    player.trapCooldown = Math.max(0, player.trapCooldown - dt);
    player.placeTrapCooldown = Math.max(0, player.placeTrapCooldown - dt);
    game.tipTimer = Math.max(0, game.tipTimer - dt);
    updateScreenEffect(dt);

    if (game.levelObjectiveComplete) {
      updatePlacedTraps(dt);
      updateParticles(dt);
      updateFeedbacks(dt);
      if (game.victoryCelebration) updateVictoryCelebration(dt);
      updateLevelProgress(dt);
      updateHud();
      return;
    }

    movePlayer(dt);
    updateTraps();
    if (!game.started) return;
    updateEnemies(dt);
    if (!game.started) return;
    resolvePlayerEnemyCollisions();
    if (!game.started) return;
    updatePlacedTraps(dt);
    updateParticles(dt);
    updateFeedbacks(dt);
    updateLevelProgress(dt);
    updateHazardTip();
    updateHud();
  }

  function isDown(...controls) {
    return controls.some(control => keys.has(control) || touchControls.has(control));
  }

  function movePlayer(dt) {
    const player = game.player;
    let dx = Number(isDown("ArrowRight", "d", "right")) - Number(isDown("ArrowLeft", "a", "left"));
    let dy = Number(isDown("ArrowDown", "s", "down")) - Number(isDown("ArrowUp", "w", "up"));
    if (!dx && !dy) return;

    const length = Math.hypot(dx, dy);
    dx /= length;
    dy /= length;
    moveEntity(player, dx * player.speed * dt, dy * player.speed * dt);
    player.facing = Math.atan2(dy, dx);
    player.walkTime += dt * 12;
  }

  function moveEntity(entity, dx, dy) {
    const boundaryRadius = typeof entity.boundaryRadius === "number"
      ? entity.boundaryRadius
      : entity.radius;
    const nextX = clamp(entity.x + dx, ARENA.left + boundaryRadius, ARENA.right - boundaryRadius);
    if (canOccupy(nextX, entity.y, entity.radius)) entity.x = nextX;

    const nextY = clamp(entity.y + dy, ARENA.top + boundaryRadius, ARENA.bottom - boundaryRadius);
    if (canOccupy(entity.x, nextY, entity.radius)) entity.y = nextY;
  }

  function canOccupy(x, y, radius) {
    const entity = { x, y, radius };
    return obstacles.every(obstacle => !circlesOverlap(entity, obstacle));
  }

  function circlesOverlap(first, second) {
    return Math.hypot(first.x - second.x, first.y - second.y) <= first.radius + second.radius;
  }

  function damagePlayer(amount, sourceX, sourceY, particleColor, particleCount) {
    const player = game.player;
    if (!game.started || player.invulnerable > 0) return false;

    player.health = Math.max(0, player.health - amount);
    player.invulnerable = PLAYER_INVULNERABILITY_TIME;
    player.damageTimer = 0.32;
    player.damageDirection = Math.atan2(player.y - sourceY, player.x - sourceX);
    createParticles(player.x, player.y, particleColor, particleCount);
    triggerScreenEffect("255, 102, 87", 0.13, 3.2, 0.22);
    playSoundEffect("playerDamaged");
    if (player.health <= 0) endGame();
    return true;
  }

  function placeTrap() {
    if (!game.started || game.paused || game.over) return;
    const player = game.player;
    const resources = game.currentLevel.trapResources;
    if (player.placeTrapCooldown > 0 || game.placedTraps.length >= resources.maxActive) return;

    const radius = Math.min(
      resources.triggerRadius,
      player.x - ARENA.left,
      ARENA.right - player.x,
      player.y - ARENA.top,
      ARENA.bottom - player.y
    );
    game.placedTraps.push({
      x: player.x,
      y: player.y,
      radius,
      state: "arming",
      armTimer: resources.armTime,
      lifetime: resources.lifetime
    });
    player.placeTrapCooldown = resources.cooldown;
    createParticles(player.x, player.y, "#d7f36a", 9);
    triggerScreenEffect("215, 243, 106", 0.045, 0.7, 0.12);
    playSoundEffect("trapPlaced");
    statusTip.textContent = getLureHint(player);
    game.tipTimer = 4;
    updateHud();
    draw();
  }

  function getLureHint(player) {
    let nearest = null;
    let nearestDistance = Infinity;
    for (const enemy of game.enemies) {
      const distance = Math.hypot(enemy.x - player.x, enemy.y - player.y);
      if (distance < nearestDistance) {
        nearest = enemy;
        nearestDistance = distance;
      }
    }

    if (!nearest) return "Watch for a pursuer, then retreat across your trap ring.";
    if (nearestDistance <= game.currentLevel.trapResources.triggerRadius + nearest.radius) {
      return "Pursuer in range! Move clear while the trap arms.";
    }
    const dx = nearest.x - player.x;
    const dy = nearest.y - player.y;
    const direction = Math.abs(dx) > Math.abs(dy)
      ? (dx > 0 ? "LEFT" : "RIGHT")
      : (dy > 0 ? "UP" : "DOWN");
    return `Run ${direction} to draw the pursuer across your trap.`;
  }

  function spawnEnemy(type) {
    const isBrute = type === "brute";
    const isSkirmisher = type === "skirmisher";
    const radius = isBrute ? 17 : isSkirmisher ? 10 : 11;
    const stats = game.currentLevel.enemyStats;
    const speed = (isBrute ? 42 : isSkirmisher ? 104 : 88) * stats.speedMultiplier;
    const windupDuration = isBrute ? 1.15 : isSkirmisher ? 1.05 : 0.82;
    const attackRange = radius + game.player.radius + 8;
    const spawnLocations = game.currentLevel.spawnLocations;
    let spawn = null;
    const firstSpawnIndex = game.spawnIndex % spawnLocations.length;
    for (let locationOffset = 0; locationOffset < spawnLocations.length && !spawn; locationOffset += 1) {
      const location = spawnLocations[(firstSpawnIndex + locationOffset) % spawnLocations.length];
      for (let attempt = 0; attempt < 12; attempt += 1) {
        const candidateX = clamp(location.x + randomBetween(-18, 18), ARENA.left + radius, ARENA.right - radius);
        const candidateY = clamp(location.y + randomBetween(-18, 18), ARENA.top + radius, ARENA.bottom - radius);
        const clearOfPlayer = Math.hypot(candidateX - game.player.x, candidateY - game.player.y)
          >= radius + game.player.radius + 24;
        const clearOfEnemies = game.enemies.every(enemy =>
          Math.hypot(candidateX - enemy.x, candidateY - enemy.y) >= radius + enemy.radius + 8
        );
        if (canOccupy(candidateX, candidateY, radius) && clearOfPlayer && clearOfEnemies) {
          spawn = { x: candidateX, y: candidateY };
          break;
        }
      }
    }
    if (!spawn) throw new Error(`No safe spawn location for ${type} in ${game.currentLevel.name}`);
    game.spawnIndex += 1;

    game.enemies.push({
      type,
      x: spawn.x,
      y: spawn.y,
      radius,
      speed,
      damage: Math.round((isBrute ? 12 : isSkirmisher ? 5 : 6) * stats.damageMultiplier),
      scoreValue: isBrute ? 150 : isSkirmisher ? 125 : 100,
      health: (isBrute ? 3 : 1) + stats.healthBonus,
      maxHealth: (isBrute ? 3 : 1) + stats.healthBonus,
      attackRange,
      windupDuration,
      flankDirection: game.spawnIndex % 2 === 0 ? -1 : 1,
      state: "approach",
      stateTimer: 0,
      velocityX: 0,
      velocityY: 0,
      blockedTime: 0,
      avoidanceOffset: 0,
      facing: Math.atan2(game.player.y - spawn.y, game.player.x - spawn.x),
      phase: Math.random() * Math.PI * 2
    });
  }

  function updateEnemies(dt) {
    const player = game.player;
    for (const enemy of game.enemies) {
      enemy.phase += dt * 5;
      const dx = player.x - enemy.x;
      const dy = player.y - enemy.y;
      const distance = Math.hypot(dx, dy) || 1;
      const targetAngle = Math.atan2(dy, dx);
      const turnRate = enemy.type === "brute" ? 4.5 : enemy.type === "skirmisher" ? 8.5 : 7;
      enemy.facing += clamp(angleDifference(targetAngle, enemy.facing), -turnRate * dt, turnRate * dt);

      if (enemy.state === "approach") {
        const engageRange = enemy.attackRange + enemy.speed * enemy.windupDuration * 0.42;
        if (distance <= engageRange) {
          enemy.state = "windup";
          enemy.stateTimer = enemy.windupDuration;
          enemy.velocityX *= 0.42;
          enemy.velocityY *= 0.42;
        } else {
          let directionX = dx / distance;
          let directionY = dy / distance;
          if (enemy.type === "skirmisher") {
            const flank = enemy.flankDirection * 0.45;
            directionX += -dy / distance * flank;
            directionY += dx / distance * flank;
            const directionLength = Math.hypot(directionX, directionY) || 1;
            directionX /= directionLength;
            directionY /= directionLength;
          }
          moveEnemy(enemy, directionX, directionY, enemy.speed, dt);
        }
      } else if (enemy.state === "windup") {
        enemy.stateTimer -= dt;
        moveEnemy(enemy, dx / distance, dy / distance, enemy.speed * 0.42, dt);
        if (enemy.stateTimer <= 0) {
          const attackDistance = Math.hypot(player.x - enemy.x, player.y - enemy.y);
          if (attackDistance <= enemy.attackRange) {
            damagePlayer(
              enemy.damage,
              enemy.x,
              enemy.y,
              enemy.type === "brute" ? "#a5b6e8" : enemy.type === "skirmisher" ? "#75e3cc" : "#ff765e",
              8
            );
          }
          enemy.state = "recover";
          enemy.stateTimer = enemy.type === "brute" ? 1.35 : 1;
          enemy.velocityX = 0;
          enemy.velocityY = 0;
        }
      } else {
        enemy.stateTimer -= dt;
        if (enemy.stateTimer <= 0) enemy.state = "approach";
      }

      if (!game.started) break;
    }
  }

  function resolvePlayerEnemyCollisions() {
    const player = game.player;
    for (const enemy of game.enemies) {
      if (!circlesOverlap(player, enemy)) continue;

      const dx = enemy.x - player.x;
      const dy = enemy.y - player.y;
      const distance = Math.hypot(dx, dy);
      const normalX = distance > 0 ? dx / distance : 1;
      const normalY = distance > 0 ? dy / distance : 0;
      const overlap = player.radius + enemy.radius - distance;

      moveEntity(enemy, normalX * overlap, normalY * overlap);
      const remainingOverlap = player.radius + enemy.radius - Math.hypot(enemy.x - player.x, enemy.y - player.y);
      if (remainingOverlap > 0) {
        moveEntity(player, -normalX * remainingOverlap, -normalY * remainingOverlap);
      }

      damagePlayer(
        enemy.damage,
        enemy.x,
        enemy.y,
        enemy.type === "brute" ? "#a5b6e8" : enemy.type === "skirmisher" ? "#75e3cc" : "#ff765e",
        8
      );
      if (!game.started) return;
    }
  }

  function moveEnemy(enemy, directionX, directionY, speed, dt) {
    const smoothing = 1 - Math.exp(-9 * dt);
    enemy.velocityX += (directionX * speed - enemy.velocityX) * smoothing;
    enemy.velocityY += (directionY * speed - enemy.velocityY) * smoothing;
    const previousX = enemy.x;
    const previousY = enemy.y;
    moveEntity(enemy, enemy.velocityX * dt, enemy.velocityY * dt);
    const progress = Math.hypot(enemy.x - previousX, enemy.y - previousY);
    if (progress < speed * dt * 0.35) {
      enemy.blockedTime += dt;
      if (enemy.blockedTime >= 0.12) {
        const stepDistance = Math.max(speed * dt, Math.hypot(enemy.velocityX, enemy.velocityY) * dt);
        let offset = enemy.avoidanceOffset || findEnemyAvoidanceOffset(
          enemy,
          directionX,
          directionY,
          stepDistance
        );
        if (offset && !moveEnemyAlong(enemy, Math.atan2(directionY, directionX) + offset, stepDistance, dt)) {
          offset = findEnemyAvoidanceOffset(enemy, directionX, directionY, stepDistance);
          if (offset) moveEnemyAlong(enemy, Math.atan2(directionY, directionX) + offset, stepDistance, dt);
        }
        enemy.avoidanceOffset = offset || 0;
      }
    } else {
      enemy.blockedTime = 0;
      enemy.avoidanceOffset = 0;
    }
    if (enemy.x === previousX) enemy.velocityX = 0;
    if (enemy.y === previousY) enemy.velocityY = 0;
  }

  function findEnemyAvoidanceOffset(enemy, directionX, directionY, distance) {
    const baseAngle = Math.atan2(directionY, directionX);
    const currentDistance = Math.hypot(game.player.x - enemy.x, game.player.y - enemy.y);
    let bestOffset = 0;
    let bestScore = -Infinity;
    for (const offset of [
      -2.6, -2.2, -1.8, -1.4, -1, -0.65, -0.35,
      0.35, 0.65, 1, 1.4, 1.8, 2.2, 2.6
    ]) {
      const angle = baseAngle + offset;
      const x = clamp(enemy.x + Math.cos(angle) * distance, ARENA.left + enemy.radius, ARENA.right - enemy.radius);
      const y = clamp(enemy.y + Math.sin(angle) * distance, ARENA.top + enemy.radius, ARENA.bottom - enemy.radius);
      if ((x === enemy.x && y === enemy.y) || !canOccupy(x, y, enemy.radius)) continue;
      const nextDistance = Math.hypot(game.player.x - x, game.player.y - y);
      const score = currentDistance - nextDistance + Math.cos(offset) * distance * 0.12;
      if (score > bestScore) {
        bestScore = score;
        bestOffset = offset;
      }
    }
    return bestOffset;
  }

  function moveEnemyAlong(enemy, angle, distance, dt) {
    const previousX = enemy.x;
    const previousY = enemy.y;
    const nextX = clamp(enemy.x + Math.cos(angle) * distance, ARENA.left + enemy.radius, ARENA.right - enemy.radius);
    const nextY = clamp(enemy.y + Math.sin(angle) * distance, ARENA.top + enemy.radius, ARENA.bottom - enemy.radius);
    if ((nextX === previousX && nextY === previousY) || !canOccupy(nextX, nextY, enemy.radius)) return false;
    enemy.x = nextX;
    enemy.y = nextY;
    enemy.velocityX = (nextX - previousX) / dt;
    enemy.velocityY = (nextY - previousY) / dt;
    return true;
  }

  function updateTraps() {
    const hazards = game.currentLevel.hazards;
    if (!hazards.enabled || game.player.trapCooldown > 0) return;
    for (const trap of hazards.traps) {
      if (!getArenaHazardState(trap, hazards).active) continue;
      const distance = Math.hypot(game.player.x - trap.x, game.player.y - trap.y);
      if (distance >= trap.radius + game.player.radius - 3) continue;
      game.player.trapCooldown = hazards.damageCooldown;
      damagePlayer(hazards.damage, trap.x, trap.y, "#ff765e", 10);
      break;
    }
  }

  function updatePlacedTraps(dt) {
    const remaining = [];
    for (const trap of game.placedTraps) {
      if (trap.state === "triggered") {
        trap.activationTimer -= dt;
        if (trap.activationTimer > 0) remaining.push(trap);
        continue;
      }

      trap.lifetime -= dt;
      if (trap.lifetime <= 0) continue;
      if (trap.state === "arming") {
        trap.armTimer = Math.max(0, trap.armTimer - dt);
        if (trap.armTimer === 0) trap.state = "armed";
      }
      if (trap.state !== "armed") {
        remaining.push(trap);
        continue;
      }

      const target = game.enemies.find(enemy => !enemy.captured && circlesOverlap(enemy, trap));
      if (!target) {
        remaining.push(trap);
        continue;
      }

      captureEnemy(target, trap);
      remaining.push(trap);
    }
    game.placedTraps = remaining;
  }

  function captureEnemy(enemy, trap) {
    if (enemy.captured || trap.state !== "armed" || !game.enemies.includes(enemy)) return;
    enemy.captured = true;
    trap.state = "triggered";
    trap.activationTimer = TRAP_ACTIVATION_TIME;
    trap.captureX = enemy.x;
    trap.captureY = enemy.y;
    game.enemies = game.enemies.filter(candidate => candidate !== enemy);
    game.score += enemy.scoreValue;
    game.enemiesDefeated += 1;
    game.levelCaptures += 1;
    if (game.levelCaptures >= game.objectiveTarget) {
      game.levelObjectiveComplete = true;
      game.waveDelay = 0;
      game.victoryCelebration = game.levelIndex === LEVEL_CONFIGS.length - 1;
      if (game.victoryCelebration) {
        game.victoryBurstTimer = 0.65;
        game.victoryBurstCount = 0;
        statusTip.textContent = "FINAL ARENA CLEARED! THE WARRIOR PREVAILS!";
        createVictoryBurst();
      } else {
        statusTip.textContent = `LEVEL ${game.levelIndex + 1} OBJECTIVE COMPLETE!`;
      }
      game.tipTimer = 1.5;
      createParticles(game.player.x, game.player.y, "#e8ff9b", 18);
      triggerScreenEffect("215, 243, 106", 0.11, 2.2, 0.3);
    } else {
      statusTip.textContent = `Captured! +${enemy.scoreValue} points.`;
      game.tipTimer = 1.8;
    }
    scoreValue.classList.remove("is-scored");
    void scoreValue.offsetWidth;
    scoreValue.classList.add("is-scored");
    game.feedbacks.push({
      x: enemy.x,
      y: enemy.y - 20,
      text: `CAPTURE +${enemy.scoreValue}`,
      life: 1.1,
      maxLife: 1.1
    });
    createParticles(enemy.x, enemy.y, enemy.type === "brute" ? "#a9c5ff" : enemy.type === "skirmisher" ? "#75e3cc" : "#ffd77a", 18);
    createParticles(trap.x, trap.y, "#d7f36a", 26);
    triggerScreenEffect("215, 243, 106", 0.085, 1.8, 0.2);
    playSoundEffect("trapActivated");
    playSoundEffect("enemyDefeated");
  }

  function updateLevelProgress(dt) {
    const level = game.currentLevel;
    if (game.levelObjectiveComplete) {
      game.waveDelay += dt;
      if (game.waveDelay < level.completionDelay) return;
      if (game.levelIndex === LEVEL_CONFIGS.length - 1) {
        endGame("victory");
        return;
      }

      showLevelComplete();
      return;
    }

    const wave = level.enemyWaves[game.waveIndex];
    if (game.spawnRemaining > 0) {
      game.spawnTimer -= dt;
      if (game.spawnTimer <= 0) {
        spawnEnemy(wave.enemies[game.waveSpawnIndex]);
        game.waveSpawnIndex += 1;
        game.spawnRemaining -= 1;
        game.spawnTimer = wave.spawnInterval;
      }
      return;
    }

    if (game.enemies.length > 0) return;
    if (game.waveIndex >= level.enemyWaves.length - 1) return;

    game.waveDelay += dt;
    if (game.waveDelay < wave.intermission) return;
    game.waveIndex += 1;
    const nextWave = level.enemyWaves[game.waveIndex];
    game.waveSpawnIndex = 0;
    game.spawnRemaining = nextWave.enemies.length;
    game.spawnTimer = nextWave.spawnInterval;
    game.waveDelay = 0;
    statusTip.textContent = game.levelIndex === LEVEL_CONFIGS.length - 1
      && game.waveIndex === level.enemyWaves.length - 1
      ? "FINAL WAVE INCOMING! Claim the arena, warrior."
      : `Level ${game.levelIndex + 1}, wave ${game.waveIndex + 1} incoming.`;
    game.tipTimer = 1.5;
  }

  function showLevelComplete() {
    if (!game.started || game.over || game.awaitingContinue || !game.levelObjectiveComplete) return;
    game.started = false;
    stopAnimationLoop();
    game.awaitingContinue = true;
    game.screenEffect = null;
    updateHud();

    const levelNumber = game.levelIndex + 1;
    const nextLevel = LEVEL_CONFIGS[levelNumber];
    document.querySelector("#overlay-eyebrow").textContent = `LEVEL ${levelNumber} COMPLETE`;
    document.querySelector("#overlay-title").innerHTML = 'LEVEL <span>COMPLETE</span>';
    document.querySelector("#overlay-copy").textContent =
      `You captured ${game.levelCaptures} enemies. Campaign score: ${game.score}. Next: ${nextLevel.name}.`;
    document.querySelector("#overlay-hint").textContent = "YOUR CAMPAIGN SCORE CARRIES FORWARD";
    startButton.innerHTML = 'CONTINUE <span aria-hidden="true">→</span>';
    restartButton.textContent = "RESTART LEVEL";
    restartButton.hidden = false;
    newCampaignButton.hidden = false;
    playSoundEffect("levelComplete");
    triggerScreenEffect("215, 243, 106", 0.1, 1.4, 0.24);
    statusTip.textContent = `Level ${levelNumber} complete. Continue to ${nextLevel.name}.`;
    overlay.classList.remove("is-victory");
    overlay.classList.remove("is-paused");
    overlay.classList.remove("is-complete");
    overlay.classList.remove("is-hidden");
    overlay.classList.add("is-complete");
  }

  function continueCampaign() {
    if (!game.awaitingContinue) return;
    stopAnimationLoop();
    game.player.health = Math.min(100, game.player.health + 18);
    loadLevel(game.levelIndex + 1);
    game.started = true;
    game.over = false;
    game.paused = false;
    game.victory = false;
    restartButton.hidden = true;
    newCampaignButton.hidden = true;
    updateHud();
    overlay.classList.add("is-hidden");
    overlay.classList.remove("is-victory");
    overlay.classList.remove("is-paused");
    overlay.classList.remove("is-complete");
    lastTime = performance.now();
    accumulator = 0;
    scheduleFrame();
  }

  function getTrapCycleState() {
    const hazards = game.currentLevel.hazards;
    let active = false;
    let warning = false;
    for (const hazard of hazards.traps) {
      const state = getArenaHazardState(hazard, hazards);
      active = active || state.active;
      warning = warning || state.warning;
    }
    return { active, warning };
  }

  function getArenaHazardState(hazard, hazards) {
    if (!hazards.enabled) return { active: false, warning: false };
    const cycle = (game.levelTimeElapsed + (hazard.phaseOffset || 0)) % hazards.cycleDuration;
    return {
      active: cycle >= hazards.activeStart && cycle < hazards.activeStart + hazards.activeDuration,
      warning: cycle >= hazards.warningStart && cycle < hazards.activeStart
    };
  }

  function updateHazardTip() {
    if (game.tipTimer > 0 || game.levelObjectiveComplete) return;
    const hazardState = getTrapCycleState();
    statusTip.textContent = hazardState.warning
      ? "AMBER RINGS WARNING! Move clear before they ignite."
      : hazardState.active
        ? "DANGER ZONES ACTIVE! Stay clear of the glowing rings."
        : "Lead the chase across your trap radius.";
  }

  function updateParticles(dt) {
    for (const particle of game.particles) {
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.x = clamp(particle.x, ARENA.left + particle.size, ARENA.right - particle.size);
      particle.y = clamp(particle.y, ARENA.top + particle.size, ARENA.bottom - particle.size);
      particle.life -= dt;
      particle.vx *= 0.97;
      particle.vy *= 0.97;
    }
    game.particles = game.particles.filter(particle => particle.life > 0);
  }

  function updateFeedbacks(dt) {
    for (const feedback of game.feedbacks) {
      feedback.y -= 24 * dt;
      feedback.life -= dt;
    }
    game.feedbacks = game.feedbacks.filter(feedback => feedback.life > 0);
  }

  function updateScreenEffect(dt) {
    if (!game.screenEffect) return;
    game.screenEffect.remaining -= dt;
    if (game.screenEffect.remaining <= 0) game.screenEffect = null;
  }

  function triggerScreenEffect(rgb, flashAlpha, shake, duration) {
    game.screenEffect = { rgb, flashAlpha, shake, duration, remaining: duration };
  }

  function createParticles(x, y, color, count) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = randomBetween(35, 145);
      game.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: randomBetween(0.2, 0.48),
        maxLife: 0.48,
        size: randomBetween(2, 4),
        color
      });
    }
  }

  function createVictoryBurst() {
    const positions = [
      { x: 155, y: 115 },
      { x: 805, y: 115 },
      { x: 480, y: 270 },
      { x: 155, y: 425 },
      { x: 805, y: 425 }
    ];
    const colors = ["#d7f36a", "#f2bc62", "#75e3cc", "#fff0bc"];
    const position = positions[game.victoryBurstCount % positions.length];
    const color = colors[game.victoryBurstCount % colors.length];
    createParticles(position.x, position.y, color, 22);
    game.victoryBurstCount += 1;
  }

  function updateVictoryCelebration(dt) {
    game.victoryBurstTimer -= dt;
    if (game.victoryBurstTimer > 0 || game.waveDelay >= game.currentLevel.completionDelay) return;
    createVictoryBurst();
    game.victoryBurstTimer = 0.65;
  }

  function draw() {
    if (!ctx || !game) return;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    const effect = game.screenEffect;
    const effectProgress = effect ? effect.remaining / effect.duration : 0;
    const shake = effect && !prefersReducedMotion ? effect.shake * effectProgress : 0;
    ctx.save();
    ctx.translate((Math.random() * 2 - 1) * shake, (Math.random() * 2 - 1) * shake);
    drawArena();
    drawTraps();
    drawPlacedTraps();
    drawObstacles();
    for (const enemy of game.enemies) drawEnemy(enemy);
    drawPlayer();
    drawParticles();
    drawFeedbacks();
    ctx.restore();
    if (effect && effectProgress > 0) {
      const reducedMotionScale = prefersReducedMotion ? 0.5 : 1;
      ctx.fillStyle = `rgba(${effect.rgb}, ${effect.flashAlpha * effectProgress * reducedMotionScale})`;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
    }
  }

  function drawArena() {
    ctx.fillStyle = "#171e28";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.fillStyle = "#28333b";
    ctx.fillRect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
    ctx.save();
    ctx.beginPath();
    ctx.rect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
    ctx.clip();

    for (let row = 0, y = ARENA.top; y < ARENA.bottom; row += 1, y += 44) {
      for (let column = 0, x = ARENA.left + (row % 2) * 22; x < ARENA.right; column += 1, x += 44) {
        ctx.fillStyle = (row + column) % 2 === 0
          ? "rgba(169, 190, 177, .025)"
          : "rgba(10, 17, 22, .055)";
        ctx.fillRect(x, y, 22, 22);
      }
    }

    ctx.strokeStyle = "rgba(174, 201, 188, .12)";
    ctx.lineWidth = 1;
    for (let x = ARENA.left + 22; x < ARENA.right; x += 44) {
      ctx.beginPath();
      ctx.moveTo(x, ARENA.top);
      ctx.lineTo(x, ARENA.bottom);
      ctx.stroke();
    }
    for (let y = ARENA.top + 22; y < ARENA.bottom; y += 44) {
      ctx.beginPath();
      ctx.moveTo(ARENA.left, y);
      ctx.lineTo(ARENA.right, y);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(215, 243, 106, .12)";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 12]);
    ctx.beginPath();
    ctx.arc(WIDTH / 2, HEIGHT / 2, 150, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const centerLight = ctx.createRadialGradient(WIDTH / 2, HEIGHT / 2, 30, WIDTH / 2, HEIGHT / 2, 440);
    centerLight.addColorStop(0, "rgba(174, 193, 145, .10)");
    centerLight.addColorStop(0.7, "rgba(92, 123, 112, .025)");
    centerLight.addColorStop(1, "rgba(5, 10, 16, .32)");
    ctx.fillStyle = centerLight;
    ctx.fillRect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
    ctx.restore();

    ctx.strokeStyle = "#65726f";
    ctx.lineWidth = 8;
    ctx.strokeRect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
    ctx.strokeStyle = "#303c40";
    ctx.lineWidth = 3;
    ctx.strokeRect(ARENA.left + 5, ARENA.top + 5, ARENA.right - ARENA.left - 10, ARENA.bottom - ARENA.top - 10);
    ctx.strokeStyle = "rgba(215, 243, 106, .6)";
    ctx.lineWidth = 2;
    for (const [x, y, sx, sy] of [
      [ARENA.left, ARENA.top, 1, 1], [ARENA.right, ARENA.top, -1, 1],
      [ARENA.left, ARENA.bottom, 1, -1], [ARENA.right, ARENA.bottom, -1, -1]
    ]) {
      ctx.beginPath();
      ctx.moveTo(x, y + sy * 23);
      ctx.lineTo(x, y);
      ctx.lineTo(x + sx * 23, y);
      ctx.stroke();
    }
  }

  function drawObstacles() {
    for (const obstacle of obstacles) {
      const size = obstacle.radius * 1.65;
      const half = size / 2;
      ctx.save();
      ctx.translate(obstacle.x, obstacle.y);
      ctx.fillStyle = "rgba(4, 8, 12, .42)";
      ctx.beginPath();
      ctx.ellipse(2, 17, half + 6, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#172127";
      ctx.fillRect(-half - 4, -half - 1, size + 8, size + 8);
      const stone = ctx.createLinearGradient(-half, -half, half, half);
      stone.addColorStop(0, "#7b8174");
      stone.addColorStop(0.48, "#4e5b57");
      stone.addColorStop(1, "#303e40");
      ctx.fillStyle = stone;
      ctx.fillRect(-half, -half, size, size);
      ctx.strokeStyle = "#a0a18a";
      ctx.lineWidth = 2;
      ctx.strokeRect(-half + 1, -half + 1, size - 2, size - 2);

      ctx.fillStyle = "rgba(229, 229, 196, .36)";
      ctx.beginPath();
      ctx.moveTo(-half + 3, -half + 3);
      ctx.lineTo(half - 3, -half + 3);
      ctx.lineTo(half - 9, -half + 9);
      ctx.lineTo(-half + 3, -half + 9);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(20, 29, 32, .62)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-half + 3, 0);
      ctx.lineTo(half - 4, 0);
      ctx.moveTo(0, 0);
      ctx.lineTo(0, half - 4);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawTraps() {
    const hazards = game.currentLevel.hazards;
    for (const trap of hazards.traps) {
      const { active, warning } = getArenaHazardState(trap, hazards);
      ctx.save();
      ctx.translate(trap.x, trap.y);
      if (active) {
        ctx.fillStyle = "rgba(255, 91, 73, .23)";
        ctx.strokeStyle = "#ff735e";
      } else if (warning) {
        ctx.fillStyle = `rgba(255, 174, 87, ${0.08 + Math.sin((game.levelTimeElapsed + (trap.phaseOffset || 0)) * 17) * 0.04})`;
        ctx.strokeStyle = "#d99b58";
      } else {
        ctx.fillStyle = "rgba(7, 11, 16, .23)";
        ctx.strokeStyle = "rgba(177, 186, 183, .28)";
      }
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, trap.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.rotate(game.time * (active ? 3 : 0.35));
      for (let i = 0; i < 8; i += 1) {
        ctx.rotate(Math.PI / 4);
        ctx.beginPath();
        ctx.moveTo(trap.radius - 4, 0);
        ctx.lineTo(trap.radius + (active ? 8 : 1), 0);
        ctx.stroke();
      }
      ctx.fillStyle = active ? "#ff8b67" : warning ? "#ffd078" : "#89918b";
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawPlacedTraps() {
    for (const trap of game.placedTraps) {
      const arming = trap.state === "arming";
      const triggered = trap.state === "triggered";
      ctx.save();
      ctx.beginPath();
      ctx.rect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
      ctx.clip();
      ctx.translate(trap.x, trap.y);
      if (triggered) {
        const progress = 1 - trap.activationTimer / TRAP_ACTIVATION_TIME;
        const pulseRadius = 12 + progress * (trap.radius + 22);
        ctx.globalAlpha = 1 - progress;
        ctx.strokeStyle = "#e7ff8b";
        ctx.lineWidth = 4 - progress * 2;
        ctx.beginPath();
        ctx.arc(0, 0, pulseRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "rgba(215, 243, 106, .3)";
        ctx.beginPath();
        ctx.arc(trap.captureX - trap.x, trap.captureY - trap.y, 13 + progress * 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = arming ? "rgba(255, 190, 94, .08)" : "rgba(215, 243, 106, .07)";
        ctx.beginPath();
        ctx.arc(0, 0, trap.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = arming ? "rgba(255, 190, 94, .82)" : "rgba(215, 243, 106, .82)";
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, trap.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.fillStyle = "#1c2b2b";
      ctx.strokeStyle = triggered ? "#f5ffd2" : arming ? "#ffc16b" : "#d7f36a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.rotate(game.time * (triggered ? 9 : 0.8));
      ctx.strokeStyle = "#d7f36a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-7, 0);
      ctx.lineTo(7, 0);
      ctx.moveTo(0, -7);
      ctx.lineTo(0, 7);
      ctx.stroke();

      if (arming) {
        const progress = 1 - trap.armTimer / game.currentLevel.trapResources.armTime;
        ctx.strokeStyle = "#fff0bc";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 17, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawPlayer() {
    const player = game.player;
    const hurt = player.damageTimer > 0;
    const damageAmount = player.damageTimer / 0.32;
    const blink = player.invulnerable > 0 && Math.floor(game.time * 18) % 2 === 0;
    ctx.save();
    ctx.globalAlpha = blink ? 0.48 : 1;
    ctx.translate(
      player.x + (hurt ? Math.cos(player.damageDirection) * damageAmount * 2 : 0),
      player.y + (hurt ? Math.sin(player.damageDirection) * damageAmount * 2 : 0)
    );

    ctx.fillStyle = "rgba(5, 8, 12, .32)";
    ctx.beginPath();
    ctx.ellipse(0, 11, 19, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.rotate(player.facing);

    if (hurt) {
      ctx.fillStyle = `rgba(255, 91, 73, ${0.1 + damageAmount * 0.12})`;
      ctx.beginPath();
      ctx.ellipse(0, -2, 23, 24, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const step = Math.sin(player.walkTime) * 3;
    ctx.fillStyle = "#24383b";
    ctx.beginPath();
    ctx.moveTo(-7, -9);
    ctx.quadraticCurveTo(-22, -7, -19 - step, 10);
    ctx.lineTo(-8, 8);
    ctx.lineTo(-4, 1);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#69a28b";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-9, -4);
    ctx.lineTo(-16 - step, 8);
    ctx.stroke();

    ctx.lineCap = "round";
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#303b42";
    ctx.beginPath();
    ctx.moveTo(-3, 6);
    ctx.lineTo(-4 + step, 13);
    ctx.moveTo(4, 6);
    ctx.lineTo(3 - step, 13);
    ctx.stroke();
    ctx.fillStyle = "#c5a975";
    ctx.beginPath();
    ctx.ellipse(-4 + step, 14, 5, 2.5, 0, 0, Math.PI * 2);
    ctx.ellipse(3 - step, 14, 5, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    const armor = ctx.createLinearGradient(-8, -8, 10, 9);
    armor.addColorStop(0, hurt ? "#ff9a79" : "#e4f87a");
    armor.addColorStop(0.55, hurt ? "#d96554" : "#a9ce4f");
    armor.addColorStop(1, hurt ? "#873f48" : "#557c45");
    ctx.fillStyle = armor;
    ctx.strokeStyle = "#e6d092";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-7, -8);
    ctx.quadraticCurveTo(1, -12, 9, -7);
    ctx.lineTo(11, 5);
    ctx.quadraticCurveTo(1, 10, -9, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#f0d48d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, -5);
    ctx.lineTo(7, 4);
    ctx.stroke();
    ctx.fillStyle = "#303b42";
    ctx.fillRect(-7, 4, 17, 3);
    ctx.fillStyle = "#e6c877";
    ctx.fillRect(1, 4, 3, 3);

    ctx.fillStyle = "#e9c79b";
    ctx.beginPath();
    ctx.ellipse(3, -13, 8, 8, -0.1, 0, Math.PI * 2);
    ctx.fill();
    const helmet = ctx.createLinearGradient(-5, -23, 9, -8);
    helmet.addColorStop(0, "#c8ded4");
    helmet.addColorStop(0.45, "#647d7d");
    helmet.addColorStop(1, "#344b55");
    ctx.fillStyle = helmet;
    ctx.strokeStyle = "#e2d18e";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-6, -12);
    ctx.quadraticCurveTo(-8, -25, 2, -25);
    ctx.quadraticCurveTo(12, -24, 11, -13);
    ctx.lineTo(7, -10);
    ctx.lineTo(1, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#e9c375";
    ctx.beginPath();
    ctx.moveTo(-3, -23);
    ctx.quadraticCurveTo(-8, -31, -1, -28);
    ctx.lineTo(4, -24);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffdc96";
    ctx.beginPath();
    ctx.ellipse(8, -13, 2.4, 1.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#26363c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(2, -9);
    ctx.lineTo(9, -9);
    ctx.stroke();

    ctx.fillStyle = "#728b82";
    ctx.strokeStyle = "#d8c581";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(7, -4, 5, 5, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(9, -2);
    ctx.rotate(-0.16);
    ctx.strokeStyle = "#b98f68";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-3, 2);
    ctx.lineTo(5, 2);
    ctx.stroke();
    ctx.fillStyle = "#c5d5d3";
    ctx.strokeStyle = "#f3f5e8";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(4, 0);
    ctx.lineTo(26, 0);
    ctx.lineTo(31, 1.5);
    ctx.lineTo(26, 3);
    ctx.lineTo(4, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#fff4c9";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(7, 0.5);
    ctx.lineTo(25, 0.5);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
    ctx.restore();
  }

  function drawEnemy(enemy) {
    ctx.save();
    ctx.translate(enemy.x, enemy.y);
    ctx.fillStyle = "rgba(5, 8, 12, .32)";
    ctx.beginPath();
    ctx.ellipse(0, 10, enemy.radius + 3, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    if (enemy.state === "windup") {
      const progress = 1 - enemy.stateTimer / enemy.windupDuration;
      ctx.strokeStyle = enemy.type === "brute" ? "#ffb46e" : enemy.type === "skirmisher" ? "#75e3cc" : "#ff765e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, enemy.radius + 7 + progress * 3, 0, Math.PI * 2 * progress);
      ctx.stroke();
      ctx.globalAlpha = 0.35 + progress * 0.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(enemy.facing) * enemy.attackRange, Math.sin(enemy.facing) * enemy.attackRange);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    const bob = Math.sin(enemy.phase) * 1.5;
    if (enemy.type === "brute") {
      drawBrute(enemy, bob);
    } else if (enemy.type === "skirmisher") {
      drawSkirmisher(enemy, bob);
    } else {
      drawRaider(enemy, bob);
    }

    if (enemy.maxHealth > 1) {
      const barWidth = enemy.type === "brute" ? 32 : 24;
      const barY = -enemy.radius - 9;
      ctx.fillStyle = "rgba(10, 12, 16, .8)";
      ctx.fillRect(-barWidth / 2, barY, barWidth, 4);
      ctx.fillStyle = enemy.type === "brute" ? "#a9c5ff" : enemy.type === "skirmisher" ? "#75e3cc" : "#ffbd69";
      ctx.fillRect(-barWidth / 2, barY, barWidth * (enemy.health / enemy.maxHealth), 4);
    }
    ctx.restore();
  }

  function drawRaider(enemy, bob) {
    ctx.fillStyle = "#342d38";
    ctx.beginPath();
    ctx.ellipse(-3, 9 + bob, 4, 3, -0.3, 0, Math.PI * 2);
    ctx.ellipse(4, 9 + bob, 4, 3, 0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#aa4b48";
    ctx.beginPath();
    ctx.arc(0, bob, enemy.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d96a57";
    ctx.beginPath();
    ctx.arc(-3, -3 + bob, 8, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffda9d";
    ctx.fillRect(-6, -2 + bob, 3, 3);
    ctx.fillRect(3, -2 + bob, 3, 3);
    ctx.strokeStyle = "#532e35";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, 5 + bob);
    ctx.lineTo(4, 5 + bob);
    ctx.stroke();
  }

  function drawBrute(enemy, bob) {
    ctx.fillStyle = "#303848";
    ctx.beginPath();
    ctx.ellipse(-7, 8 + bob, 6, 5, -0.2, 0, Math.PI * 2);
    ctx.ellipse(7, 8 + bob, 6, 5, 0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#66748d";
    ctx.beginPath();
    ctx.moveTo(-13, -7 + bob);
    ctx.lineTo(-10, -15 + bob);
    ctx.lineTo(-5, -17 + bob);
    ctx.lineTo(8, -15 + bob);
    ctx.lineTo(14, -8 + bob);
    ctx.lineTo(12, 6 + bob);
    ctx.lineTo(5, 10 + bob);
    ctx.lineTo(-9, 8 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#a8b8ce";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#8797b0";
    ctx.beginPath();
    ctx.ellipse(0, -5 + bob, 10, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#c5d0dc";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#e0e5e4";
    ctx.beginPath();
    ctx.moveTo(-8, -12 + bob);
    ctx.lineTo(-14, -20 + bob);
    ctx.lineTo(-3, -15 + bob);
    ctx.closePath();
    ctx.moveTo(8, -12 + bob);
    ctx.lineTo(14, -20 + bob);
    ctx.lineTo(4, -15 + bob);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffca78";
    ctx.fillRect(-6, -7 + bob, 4, 3);
    ctx.fillRect(3, -7 + bob, 4, 3);
    ctx.strokeStyle = "#364155";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-5, 1 + bob);
    ctx.lineTo(5, 1 + bob);
    ctx.stroke();

    ctx.fillStyle = "#45536b";
    ctx.fillRect(-4, 4 + bob, 8, 4);
    ctx.fillStyle = "#d38d59";
    ctx.fillRect(-1, 5 + bob, 2, 2);
  }

  function drawSkirmisher(enemy, bob) {
    ctx.fillStyle = "#123c40";
    ctx.beginPath();
    ctx.ellipse(-3, 8 + bob, 4, 3, -0.3, 0, Math.PI * 2);
    ctx.ellipse(4, 8 + bob, 4, 3, 0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#287c75";
    ctx.beginPath();
    ctx.moveTo(-9, 7 + bob);
    ctx.lineTo(-7, -7 + bob);
    ctx.lineTo(-2, -12 + bob);
    ctx.lineTo(7, -8 + bob);
    ctx.lineTo(10, 5 + bob);
    ctx.lineTo(4, 9 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#80e3c9";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#164b4c";
    ctx.beginPath();
    ctx.arc(0, -3 + bob, 7, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c8fff0";
    ctx.fillRect(-5, -2 + bob, 3, 2);
    ctx.fillRect(3, -2 + bob, 3, 2);
    ctx.strokeStyle = "#a9f6dd";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 0 + bob);
    ctx.lineTo(-3, 5 + bob);
    ctx.lineTo(3, 5 + bob);
    ctx.stroke();
  }

  function drawParticles() {
    ctx.save();
    ctx.lineCap = "round";
    for (const particle of game.particles) {
      ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = particle.color;
      ctx.lineWidth = Math.max(1, particle.size * 0.65);
      ctx.beginPath();
      ctx.moveTo(particle.x, particle.y);
      ctx.lineTo(particle.x - particle.vx * 0.035, particle.y - particle.vy * 0.035);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  function drawFeedbacks() {
    ctx.save();
    ctx.textAlign = "center";
    ctx.font = 'bold 11px "DM Mono", monospace';
    for (const feedback of game.feedbacks) {
      ctx.globalAlpha = Math.min(1, feedback.life / 0.25);
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(14, 20, 25, .9)";
      ctx.fillStyle = "#e8ff9b";
      ctx.strokeText(feedback.text, feedback.x, feedback.y);
      ctx.fillText(feedback.text, feedback.x, feedback.y);
    }
    ctx.restore();
  }

  function updateHud() {
    const health = game.player.health;
    healthFill.style.width = `${health}%`;
    healthFill.style.background = health <= 30 ? "#ff765e" : health <= 60 ? "#f2bc62" : "#d7f36a";
    healthValue.textContent = String(health);
    levelValue.textContent = `${String(game.levelIndex + 1).padStart(2, "0")}/${String(LEVEL_CONFIGS.length).padStart(2, "0")}`;
    scoreValue.textContent = String(game.score).padStart(4, "0");
    const remainingSeconds = Math.ceil(game.levelTimeRemaining);
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    timeValue.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    timeValue.parentElement.classList.toggle("is-urgent", remainingSeconds <= 15);
    timeValue.setAttribute("aria-label", `${minutes} minutes ${String(seconds).padStart(2, "0")} seconds remaining`);
    const activeCount = game.placedTraps.length;
    const trapResources = game.currentLevel.trapResources;
    const trapsAvailable = game.player.placeTrapCooldown > 0
      ? 0
      : Math.max(0, trapResources.maxActive - activeCount);
    trapsAvailableValue.textContent = `${trapsAvailable}/${trapResources.maxActive}`;
    trapsAvailableValue.parentElement.setAttribute(
      "aria-label",
      `${trapsAvailable} trap slots ready; ${activeCount} active`
    );
    enemiesDefeatedValue.textContent = String(game.enemiesDefeated);
    const captures = Math.min(game.levelCaptures, game.objectiveTarget);
    objectiveProgressFill.style.width = `${captures / game.objectiveTarget * 100}%`;
    objectiveProgressValue.textContent = `${captures}/${game.objectiveTarget}`;
    objectiveProgress.setAttribute("aria-valuemax", String(game.objectiveTarget));
    objectiveProgress.setAttribute("aria-valuenow", String(captures));
    objectiveProgress.setAttribute("aria-valuetext", `${captures} of ${game.objectiveTarget} enemies captured`);

    const full = activeCount >= trapResources.maxActive;
    const cooldown = game.player.placeTrapCooldown;
    const ready = cooldown <= 0 && !full;
    trapState.textContent = full ? "FULL" : cooldown > 0 ? `${Math.ceil(cooldown)}s` : "READY";
    trapCount.textContent = `${activeCount}/${trapResources.maxActive}`;
    trapCooldownFill.style.width = `${clamp(1 - cooldown / trapResources.cooldown, 0, 1) * 100}%`;
    trapStatus.classList.toggle("is-ready", ready);
    trapStatus.classList.toggle("is-full", full);
    trapStatus.setAttribute("aria-label", `Trap ${trapState.textContent}; ${activeCount} of ${trapResources.maxActive} active`);
    pauseButton.hidden = !game.started || game.levelObjectiveComplete;
  }

  function endGame(reason = "health") {
    if (!game.started || game.over || game.awaitingContinue) return;
    game.started = false;
    stopAnimationLoop();
    game.over = true;
    game.paused = false;
    game.screenEffect = null;
    game.victory = reason === "victory";
    game.awaitingContinue = false;
    updateHud();
    const timeExpired = reason === "time";
    const victory = reason === "victory";
    playSoundEffect(victory ? "victory" : "gameOver");
    document.querySelector("#overlay-eyebrow").textContent = victory
      ? "ALL FOUR LEVELS COMPLETE"
      : timeExpired ? "TIME EXPIRED" : "THE ARENA CLAIMS ANOTHER";
    document.querySelector("#overlay-title").innerHTML = victory
      ? 'TRAP <span>MASTER</span>'
      : timeExpired ? 'TIME <span>EXPIRED</span>' : 'GAME <span>OVER</span>';
    document.querySelector("#overlay-copy").textContent = victory
      ? `You conquered the FINAL ARENA with ${game.score} points and captured ${game.enemiesDefeated} enemies across all four levels.`
      : timeExpired
        ? `Level ${game.levelIndex + 1} ended with ${game.levelCaptures} of ${game.objectiveTarget} enemies captured. Score: ${game.score}.`
        : `You reached level ${game.levelIndex + 1} with ${game.score} points. Ready for another round?`;
    if (victory) statusTip.textContent = "All four levels cleared. You are the Trap Master!";
    if (timeExpired) statusTip.textContent = "Time expired before the level objective was complete.";
    document.querySelector("#overlay-hint").textContent = "WASD / ARROWS TO MOVE  •  SPACE TO PLACE TRAP";
    startButton.innerHTML = victory
      ? 'NEW CAMPAIGN <span aria-hidden="true">→</span>'
      : 'RETRY LEVEL <span aria-hidden="true">→</span>';
    restartButton.textContent = victory ? "REPLAY FINAL LEVEL" : "RESTART LEVEL";
    restartButton.hidden = !victory;
    newCampaignButton.hidden = victory;
    newCampaignButton.textContent = "NEW CAMPAIGN";
    overlay.classList.toggle("is-victory", victory);
    overlay.classList.remove("is-paused");
    overlay.classList.remove("is-complete");
    overlay.classList.remove("is-hidden");
  }

  function playTone(frequency, duration, type, volume, delay = 0) {
    if (!soundEnabled) return;
    if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === "suspended") audioContext.resume();
    const startTime = audioContext.currentTime + delay;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startTime);
    gain.gain.setValueAtTime(volume, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
  }

  function playSoundEffect(name) {
    if (!soundEnabled) return;
    const notes = SOUND_EFFECTS[name];
    if (!notes) throw new RangeError(`Unknown sound effect: ${name}`);
    for (const [frequency, duration, type, volume, delay] of notes) {
      playTone(frequency, duration, type, volume, delay);
    }
  }

  function angleDifference(a, b) {
    return Math.atan2(Math.sin(a - b), Math.cos(a - b));
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function startNewCampaign() {
    document.querySelector("#overlay-eyebrow").textContent = `LEVEL 1: ${LEVEL_CONFIGS[0].name}`;
    document.querySelector("#overlay-title").innerHTML = 'TRAP <span>WARRIOR</span>';
    document.querySelector("#overlay-copy").textContent = LEVEL_CONFIGS[0].tutorial.startCopy;
    document.querySelector("#overlay-hint").textContent = "WASD / ARROWS TO MOVE  •  SPACE TO PLACE TRAP";
    startButton.innerHTML = 'ENTER THE ARENA <span aria-hidden="true">→</span>';
    resetGame();
  }

  function restartCurrentLevel() {
    stopAnimationLoop();
    game.score = game.levelStartingScore;
    game.enemiesDefeated = game.levelStartingEnemiesDefeated;
    game.player.health = game.levelStartingHealth;
    game.time = 0;
    game.started = true;
    game.over = false;
    game.paused = false;
    game.victory = false;
    game.awaitingContinue = false;
    game.levelObjectiveComplete = false;
    loadLevel(game.levelIndex);
    restartButton.hidden = true;
    newCampaignButton.hidden = true;
    overlay.classList.add("is-hidden");
    overlay.classList.remove("is-victory");
    overlay.classList.remove("is-paused");
    overlay.classList.remove("is-complete");
    lastTime = performance.now();
    scheduleFrame();
  }

  function pauseGame() {
    if (!game.started || game.paused || game.levelObjectiveComplete) return;
    game.started = false;
    stopAnimationLoop();
    game.paused = true;
    game.screenEffect = null;
    keys.clear();
    touchControls.clear();
    updateHud();
    startButton.innerHTML = 'RESUME <span aria-hidden="true">→</span>';
    restartButton.textContent = "RESTART LEVEL";
    restartButton.hidden = false;
    newCampaignButton.hidden = false;
    newCampaignButton.textContent = "NEW CAMPAIGN";
    document.querySelector("#overlay-eyebrow").textContent = `LEVEL ${game.levelIndex + 1}: ${game.currentLevel.name}`;
    document.querySelector("#overlay-title").innerHTML = 'GAME <span>PAUSED</span>';
    document.querySelector("#overlay-copy").textContent = "Take a breather, warrior. The arena is frozen until you resume.";
    document.querySelector("#overlay-hint").textContent = "PRESS ESC OR RESUME TO CONTINUE";
    overlay.classList.add("is-paused");
    overlay.classList.remove("is-victory");
    overlay.classList.remove("is-hidden");
    draw();
  }

  function resumeGame() {
    if (!game.paused) return;
    game.paused = false;
    game.started = true;
    restartButton.hidden = true;
    newCampaignButton.hidden = true;
    overlay.classList.remove("is-paused");
    overlay.classList.add("is-hidden");
    keys.clear();
    touchControls.clear();
    updateHud();
    lastTime = performance.now();
    accumulator = 0;
    scheduleFrame();
  }

  startButton.addEventListener("click", () => {
    if (game.paused) {
      resumeGame();
      return;
    }
    if (game.awaitingContinue) {
      continueCampaign();
      return;
    }
    if (game.over && game.victory) {
      startNewCampaign();
      return;
    }
    if (game.over) {
      restartCurrentLevel();
      return;
    }
    startNewCampaign();
  });

  restartButton.addEventListener("click", restartCurrentLevel);
  newCampaignButton.addEventListener("click", startNewCampaign);
  pauseButton.addEventListener("click", pauseGame);

  soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundState.textContent = soundEnabled ? "ON" : "OFF";
    soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    if (soundEnabled) playSoundEffect("trapPlaced");
  });

  window.addEventListener("keydown", event => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (key === "Escape") {
      event.preventDefault();
      if (event.repeat) return;
      if (game.paused) resumeGame();
      else pauseGame();
      return;
    }
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(key)) event.preventDefault();
    if (game.started) keys.add(key);
    if (key === " " && !event.repeat) placeTrap();
  });

  window.addEventListener("keyup", event => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    keys.delete(key);
  });

  window.addEventListener("blur", () => keys.clear());
  window.addEventListener("resize", resizeCanvas);

  for (const button of document.querySelectorAll("[data-control]")) {
    const control = button.dataset.control;
    button.addEventListener("pointerdown", event => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      if (control === "trap") {
        button.classList.add("is-pressed");
        placeTrap();
      } else {
        touchControls.add(control);
        button.classList.add("is-pressed");
      }
    });
    const release = () => {
      touchControls.delete(control);
      button.classList.remove("is-pressed");
    };
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
  }

  game = {
    started: false,
    over: false,
    paused: false,
    victory: false,
    time: 0,
    score: 0,
    levelIndex: 0,
    currentLevel: LEVEL_CONFIGS[0],
    levelTimeRemaining: LEVEL_CONFIGS[0].timer,
    levelTimeElapsed: 0,
    levelStartingScore: 0,
    levelStartingEnemiesDefeated: 0,
    levelStartingHealth: 100,
    levelObjectiveComplete: false,
    awaitingContinue: false,
    enemiesDefeated: 0,
    levelCaptures: 0,
    objectiveTarget: LEVEL_CONFIGS[0].objective.target,
    player: createPlayer(),
    enemies: [],
    placedTraps: [],
    particles: [],
    feedbacks: [],
    screenEffect: null,
    victoryCelebration: false,
    victoryBurstTimer: 0,
    victoryBurstCount: 0,
    waveIndex: 0,
    waveSpawnIndex: 0,
    spawnIndex: 0,
    spawnRemaining: 2,
    spawnTimer: 0.5,
    waveDelay: 0,
    tipTimer: 0
  };
  newCampaignButton.hidden = true;
  updateHud();
  resizeCanvas();
})();