(() => {
  "use strict";

  const WIDTH = 960;
  const HEIGHT = 540;
  const ARENA = { left: 36, top: 34, right: 924, bottom: 506 };
  const canvas = document.querySelector("#game-canvas");
  const ctx = canvas.getContext("2d");
  const overlay = document.querySelector("#game-overlay");
  const startButton = document.querySelector("#start-button");
  const healthFill = document.querySelector("#health-fill");
  const healthValue = document.querySelector("#health-value");
  const waveValue = document.querySelector("#wave-value");
  const scoreValue = document.querySelector("#score-value");
  const statusTip = document.querySelector("#status-tip");
  const soundToggle = document.querySelector("#sound-toggle");
  const soundState = document.querySelector("#sound-state");

  const keys = new Set();
  const touchControls = new Set();
  const traps = [
    { x: 250, y: 170, radius: 32 },
    { x: 710, y: 170, radius: 32 },
    { x: 250, y: 370, radius: 32 },
    { x: 710, y: 370, radius: 32 },
    { x: 480, y: 270, radius: 38 }
  ];

  let pixelRatio = 1;
  let lastTime = 0;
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
      speed: 218,
      health: 100,
      facing: 0,
      attackTimer: 0,
      attackCooldown: 0,
      invulnerable: 0,
      trapCooldown: 0,
      walkTime: 0
    };
  }

  function resetGame() {
    game = {
      started: true,
      over: false,
      time: 0,
      wave: 1,
      score: 0,
      player: createPlayer(),
      enemies: [],
      particles: [],
      spawnRemaining: 3,
      spawnTimer: 0.5,
      waveDelay: 0
    };
    updateHud();
    overlay.classList.add("is-hidden");
    statusTip.textContent = "Stay moving. The arena won't wait.";
    lastTime = performance.now();
    requestAnimationFrame(frame);
  }

  function frame(now) {
    if (!game.started) return;
    const dt = Math.min((now - lastTime) / 1000, 0.04);
    lastTime = now;
    update(dt);
    draw();
    if (game.started) requestAnimationFrame(frame);
  }

  function update(dt) {
    game.time += dt;
    const player = game.player;
    player.attackTimer = Math.max(0, player.attackTimer - dt);
    player.attackCooldown = Math.max(0, player.attackCooldown - dt);
    player.invulnerable = Math.max(0, player.invulnerable - dt);
    player.trapCooldown = Math.max(0, player.trapCooldown - dt);

    movePlayer(dt);
    updateTraps();
    updateEnemies(dt);
    updateParticles(dt);
    updateWaves(dt);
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
    player.x += dx * player.speed * dt;
    player.y += dy * player.speed * dt;
    player.x = clamp(player.x, ARENA.left + player.radius, ARENA.right - player.radius);
    player.y = clamp(player.y, ARENA.top + player.radius, ARENA.bottom - player.radius);
    player.facing = Math.atan2(dy, dx);
    player.walkTime += dt * 12;
  }

  function tryAttack() {
    if (!game.started || game.over || game.player.attackCooldown > 0) return;
    const player = game.player;
    const target = nearestEnemy(player.x, player.y);
    if (target) player.facing = Math.atan2(target.y - player.y, target.x - player.x);

    player.attackCooldown = 0.36;
    player.attackTimer = 0.2;
    playTone(210, 0.07, "sawtooth", 0.035);

    if (!target) return;
    const distance = Math.hypot(target.x - player.x, target.y - player.y);
    const angle = Math.atan2(target.y - player.y, target.x - player.x);
    if (distance > 88 || Math.abs(angleDifference(angle, player.facing)) > 1.18) return;

    target.health -= 1;
    const knockback = 24;
    target.x += Math.cos(angle) * knockback;
    target.y += Math.sin(angle) * knockback;
    createParticles(target.x, target.y, "#ffd77a", 7);
    playTone(110, 0.09, "square", 0.045);
    if (target.health <= 0) {
      game.score += 100;
      createParticles(target.x, target.y, "#ff765e", 13);
      game.enemies = game.enemies.filter(enemy => enemy !== target);
    }
  }

  function nearestEnemy(x, y) {
    let nearest = null;
    let nearestDistance = Infinity;
    for (const enemy of game.enemies) {
      const distance = Math.hypot(enemy.x - x, enemy.y - y);
      if (distance < nearestDistance) {
        nearest = enemy;
        nearestDistance = distance;
      }
    }
    return nearest;
  }

  function spawnEnemy() {
    const side = Math.floor(Math.random() * 4);
    const margin = 30;
    const x = side < 2
      ? randomBetween(ARENA.left + margin, ARENA.right - margin)
      : (side === 2 ? ARENA.left + margin : ARENA.right - margin);
    const y = side >= 2
      ? randomBetween(ARENA.top + margin, ARENA.bottom - margin)
      : (side === 0 ? ARENA.top + margin : ARENA.bottom - margin);
    const power = Math.floor((game.wave - 1) / 3);

    game.enemies.push({
      x,
      y,
      radius: 13,
      speed: 55 + Math.min(game.wave * 3, 32),
      health: 1 + power,
      maxHealth: 1 + power,
      attackCooldown: 0,
      phase: Math.random() * Math.PI * 2
    });
  }

  function updateEnemies(dt) {
    const player = game.player;
    for (const enemy of game.enemies) {
      enemy.attackCooldown = Math.max(0, enemy.attackCooldown - dt);
      enemy.phase += dt * 5;
      const dx = player.x - enemy.x;
      const dy = player.y - enemy.y;
      const distance = Math.hypot(dx, dy) || 1;
      if (distance > player.radius + enemy.radius + 3) {
        enemy.x += (dx / distance) * enemy.speed * dt;
        enemy.y += (dy / distance) * enemy.speed * dt;
      } else if (enemy.attackCooldown <= 0 && player.invulnerable <= 0) {
        player.health = Math.max(0, player.health - 10);
        player.invulnerable = 0.7;
        enemy.attackCooldown = 0.85;
        createParticles(player.x, player.y, "#ff765e", 8);
        playTone(75, 0.13, "sawtooth", 0.055);
        if (player.health <= 0) endGame();
      }
    }
  }

  function updateTraps() {
    const cycle = game.time % 7;
    const isActive = cycle >= 3 && cycle < 4.25;
    if (!isActive || game.player.trapCooldown > 0) return;
    for (const trap of traps) {
      if (Math.hypot(game.player.x - trap.x, game.player.y - trap.y) < trap.radius + game.player.radius - 3) {
        game.player.health = Math.max(0, game.player.health - 14);
        game.player.trapCooldown = 0.8;
        game.player.invulnerable = Math.max(game.player.invulnerable, 0.25);
        createParticles(game.player.x, game.player.y, "#ff765e", 10);
        playTone(90, 0.12, "sawtooth", 0.05);
        if (game.player.health <= 0) endGame();
        break;
      }
    }
  }

  function updateWaves(dt) {
    if (game.spawnRemaining > 0) {
      game.spawnTimer -= dt;
      if (game.spawnTimer <= 0) {
        spawnEnemy();
        game.spawnRemaining -= 1;
        game.spawnTimer = Math.max(0.55, 1.25 - game.wave * 0.035);
      }
      return;
    }

    if (game.enemies.length === 0) {
      game.waveDelay += dt;
      statusTip.textContent = "Wave cleared! Catch your breath.";
      if (game.waveDelay >= 1.5) {
        game.wave += 1;
        game.player.health = Math.min(100, game.player.health + 12);
        game.spawnRemaining = 2 + game.wave;
        game.spawnTimer = 0.6;
        game.waveDelay = 0;
        statusTip.textContent = "More enemies are entering the arena.";
      }
    } else {
      game.waveDelay = 0;
      statusTip.textContent = game.time % 7 > 2.2 && game.time % 7 < 4.5
        ? "The floor traps are waking up!"
        : "Keep your distance. Strike when they get close.";
    }
  }

  function updateParticles(dt) {
    for (const particle of game.particles) {
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.life -= dt;
      particle.vx *= 0.97;
      particle.vy *= 0.97;
    }
    game.particles = game.particles.filter(particle => particle.life > 0);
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

  function draw() {
    if (!ctx || !game) return;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    drawArena();
    drawTraps();
    for (const enemy of game.enemies) drawEnemy(enemy);
    drawPlayer();
    drawParticles();
  }

  function drawArena() {
    ctx.fillStyle = "#252b35";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.fillStyle = "#2b323c";
    ctx.fillRect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
    ctx.save();
    ctx.beginPath();
    ctx.rect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
    ctx.clip();

    ctx.strokeStyle = "rgba(181, 193, 198, .055)";
    ctx.lineWidth = 1;
    for (let x = ARENA.left + 12; x < ARENA.right; x += 44) {
      ctx.beginPath();
      ctx.moveTo(x, ARENA.top);
      ctx.lineTo(x, ARENA.bottom);
      ctx.stroke();
    }
    for (let y = ARENA.top + 10; y < ARENA.bottom; y += 44) {
      ctx.beginPath();
      ctx.moveTo(ARENA.left, y);
      ctx.lineTo(ARENA.right, y);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(213, 226, 218, .075)";
    ctx.setLineDash([3, 9]);
    ctx.beginPath();
    ctx.arc(WIDTH / 2, HEIGHT / 2, 150, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const vignette = ctx.createRadialGradient(WIDTH / 2, HEIGHT / 2, 100, WIDTH / 2, HEIGHT / 2, 500);
    vignette.addColorStop(0, "rgba(9, 14, 20, 0)");
    vignette.addColorStop(1, "rgba(9, 14, 20, .34)");
    ctx.fillStyle = vignette;
    ctx.fillRect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
    ctx.restore();

    ctx.strokeStyle = "#52585d";
    ctx.lineWidth = 3;
    ctx.strokeRect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
    ctx.strokeStyle = "rgba(215, 243, 106, .42)";
    ctx.lineWidth = 1;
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

  function drawTraps() {
    const cycle = game.time % 7;
    const active = cycle >= 3 && cycle < 4.25;
    const warning = cycle >= 2.1 && cycle < 3;
    for (const trap of traps) {
      ctx.save();
      ctx.translate(trap.x, trap.y);
      if (active) {
        ctx.fillStyle = "rgba(255, 91, 73, .23)";
        ctx.strokeStyle = "#ff735e";
      } else if (warning) {
        ctx.fillStyle = `rgba(255, 174, 87, ${0.08 + Math.sin(game.time * 17) * 0.04})`;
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
      ctx.fillStyle = active ? "#ff8b67" : "#89918b";
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawPlayer() {
    const player = game.player;
    if (player.invulnerable > 0 && Math.floor(game.time * 18) % 2 === 0) return;
    ctx.save();
    ctx.translate(player.x, player.y);

    ctx.fillStyle = "rgba(5, 8, 12, .32)";
    ctx.beginPath();
    ctx.ellipse(0, 10, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    const step = Math.sin(player.walkTime) * 2.2;
    ctx.strokeStyle = "#292d36";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-5, 7); ctx.lineTo(-7 - step, 14);
    ctx.moveTo(5, 7); ctx.lineTo(7 + step, 14);
    ctx.stroke();

    ctx.fillStyle = "#d7f36a";
    ctx.beginPath();
    ctx.ellipse(0, 1, 12, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#a9c74a";
    ctx.fillRect(-10, -2, 20, 5);

    ctx.fillStyle = "#e9c79b";
    ctx.beginPath();
    ctx.arc(0, -13, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#343b45";
    ctx.beginPath();
    ctx.arc(0, -16, 8.5, Math.PI, Math.PI * 2);
    ctx.lineTo(7, -13);
    ctx.lineTo(-7, -13);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#2a2d32";
    ctx.beginPath();
    ctx.arc(3, -13, 1.2, 0, Math.PI * 2);
    ctx.fill();

    const swordAngle = player.facing + (player.attackTimer > 0 ? -0.5 : 0.24);
    const swordLength = player.attackTimer > 0 ? 34 : 24;
    ctx.save();
    ctx.rotate(swordAngle);
    ctx.strokeStyle = "#b98f68";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(4, 3);
    ctx.lineTo(11, 3);
    ctx.stroke();
    ctx.strokeStyle = "#e5e9e2";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(10, 3);
    ctx.lineTo(swordLength, 3);
    ctx.stroke();
    ctx.strokeStyle = "#a7bdc1";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(12, 2);
    ctx.lineTo(swordLength - 2, 2);
    ctx.stroke();
    ctx.restore();

    if (player.attackTimer > 0) {
      ctx.strokeStyle = "rgba(228, 247, 146, .65)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 45, player.facing - 0.72, player.facing + 0.72);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawEnemy(enemy) {
    ctx.save();
    ctx.translate(enemy.x, enemy.y);
    ctx.fillStyle = "rgba(5, 8, 12, .32)";
    ctx.beginPath();
    ctx.ellipse(0, 9, 15, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    const bob = Math.sin(enemy.phase) * 1.5;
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

    if (enemy.maxHealth > 1) {
      ctx.fillStyle = "rgba(10, 12, 16, .65)";
      ctx.fillRect(-12, -22, 24, 3);
      ctx.fillStyle = "#ffbd69";
      ctx.fillRect(-12, -22, 24 * (enemy.health / enemy.maxHealth), 3);
    }
    ctx.restore();
  }

  function drawParticles() {
    for (const particle of game.particles) {
      ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function updateHud() {
    const health = game.player.health;
    healthFill.style.width = `${health}%`;
    healthFill.style.background = health <= 30 ? "#ff765e" : health <= 60 ? "#f2bc62" : "#d7f36a";
    healthValue.textContent = String(health);
    waveValue.textContent = String(game.wave).padStart(2, "0");
    scoreValue.textContent = String(game.score).padStart(4, "0");
  }

  function endGame() {
    game.started = false;
    game.over = true;
    document.querySelector("#overlay-eyebrow").textContent = "THE ARENA CLAIMS ANOTHER";
    document.querySelector("#overlay-title").innerHTML = 'GAME <span>OVER</span>';
    document.querySelector("#overlay-copy").textContent = `You reached wave ${game.wave} with ${game.score} points. Ready for another round?`;
    document.querySelector("#overlay-hint").textContent = "WASD / ARROWS TO MOVE  •  SPACE TO STRIKE";
    startButton.innerHTML = 'FIGHT AGAIN <span aria-hidden="true">→</span>';
    overlay.classList.remove("is-hidden");
  }

  function playTone(frequency, duration, type, volume) {
    if (!soundEnabled) return;
    if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === "suspended") audioContext.resume();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    gain.gain.setValueAtTime(volume, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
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

  startButton.addEventListener("click", () => {
    document.querySelector("#overlay-eyebrow").textContent = "THE ARENA AWAITS";
    document.querySelector("#overlay-title").innerHTML = 'TRAP <span>WARRIOR</span>';
    document.querySelector("#overlay-copy").textContent = "Fight through the waves. Watch your step.";
    document.querySelector("#overlay-hint").textContent = "WASD / ARROWS TO MOVE  •  SPACE TO STRIKE";
    startButton.innerHTML = 'ENTER THE ARENA <span aria-hidden="true">→</span>';
    resetGame();
  });

  soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundState.textContent = soundEnabled ? "ON" : "OFF";
    soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    if (soundEnabled) playTone(440, 0.08, "sine", 0.035);
  });

  window.addEventListener("keydown", event => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(key)) event.preventDefault();
    keys.add(key);
    if (key === " " && !event.repeat) tryAttack();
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
      if (control === "attack") {
        tryAttack();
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
    time: 0,
    wave: 1,
    score: 0,
    player: createPlayer(),
    enemies: [],
    particles: []
  };
  resizeCanvas();
})();