/**
 * ==============================================================================
 * SNAKE GAME • Classic Arcade Reimagined
 * Modern, High-Performance, Modular Vanilla JavaScript Engine
 * ==============================================================================
 */

'use strict';

/* ==============================================================================
   1. CONSTANTS & CONFIGURATION
   ============================================================================== */

const CONFIG = {
  GRID_SIZE: 20, // 20x20 grid cells
  BASE_SPEEDS: {
    CASUAL: 140,  // ms per tick
    NORMAL: 110,
    EXPERT: 75
  },
  MIN_TICK_INTERVAL: 45, // Cap maximum speed
  SPEED_DECREMENT_PER_LEVEL: 6, // ms faster per level
  FOOD_PER_LEVEL: 5,
  BASE_POINTS_PER_FOOD: 10,
  BONUS_POINTS_PER_FOOD: 30,
  STORAGE_KEYS: {
    HIGH_SCORE: 'snake_reimagined_high_score',
    SOUND_ENABLED: 'snake_reimagined_sound_muted',
    DIFFICULTY: 'snake_reimagined_difficulty'
  }
};

const GAME_STATE = {
  IDLE: 'IDLE',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  GAMEOVER: 'GAMEOVER'
};

const DIRECTIONS = {
  UP:    { x:  0, y: -1, angle: -Math.PI / 2 },
  DOWN:  { x:  0, y:  1, angle:  Math.PI / 2 },
  LEFT:  { x: -1, y:  0, angle:  Math.PI },
  RIGHT: { x:  1, y:  0, angle:  0 }
};

/* ==============================================================================
   2. SYNTHESIZED WEB AUDIO ENGINE
   Zero external audio dependencies, fast, pitch-modulated browser sound synth.
   ============================================================================== */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = localStorage.getItem(CONFIG.STORAGE_KEYS.SOUND_ENABLED) === 'true';
  }

  // Lazy-initialize audio context on first user interaction to comply with browser autoplay policy
  initAudio() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    localStorage.setItem(CONFIG.STORAGE_KEYS.SOUND_ENABLED, this.isMuted.toString());
    if (!this.isMuted) {
      this.initAudio();
      this.playClick();
    }
    return this.isMuted;
  }

  playTone(freq, type, duration, startGain = 0.15, endGain = 0.001) {
    if (this.isMuted) return;
    this.initAudio();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(startGain, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(endGain, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn('Audio play error:', e);
    }
  }

  // Cheerful ascending chirp when eating normal food
  playEat() {
    if (this.isMuted) return;
    this.initAudio();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.12);
  }

  // Golden chime when eating bonus food
  playBonusEat() {
    if (this.isMuted) return;
    this.initAudio();
    if (!this.ctx) return;

    const notes = [587.33, 739.99, 880, 1174.66]; // D5, F#5, A5, D6
    notes.forEach((freq, idx) => {
      const noteTime = this.ctx.currentTime + idx * 0.05;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, noteTime);

      gain.gain.setValueAtTime(0.18, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(noteTime);
      osc.stop(noteTime + 0.2);
    });
  }

  // Melodic arpeggio for Level Up
  playLevelUp() {
    if (this.isMuted) return;
    this.initAudio();
    if (!this.ctx) return;

    const notes = [440, 554.37, 659.25, 880]; // A4, C#5, E5, A5
    notes.forEach((freq, idx) => {
      const noteTime = this.ctx.currentTime + idx * 0.08;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, noteTime);

      gain.gain.setValueAtTime(0.22, noteTime);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(noteTime);
      osc.stop(noteTime + 0.25);
    });
  }

  // Deep distortion descent on Game Over
  playGameOver() {
    if (this.isMuted) return;
    this.initAudio();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.45);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.45);
  }

  // Snappy subtle UI button click
  playClick() {
    this.playTone(720, 'sine', 0.04, 0.1);
  }
}

/* ==============================================================================
   3. PARTICLE & VISUAL FX SYSTEM
   Silky 60fps particle bursts, sparkling food auras, floating text popups.
   ============================================================================== */

class Particle {
  constructor(x, y, color, size, vx, vy, life, maxLife, shape = 'circle') {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = size;
    this.vx = vx;
    this.vy = vy;
    this.life = life;
    this.maxLife = maxLife;
    this.shape = shape;
    this.alpha = 1;
  }

  update(dt) {
    this.x += this.vx * dt * 60;
    this.y += this.vy * dt * 60;
    this.vx *= 0.96;
    this.vy *= 0.96;
    this.life -= dt * 60;
    this.alpha = Math.max(0, this.life / this.maxLife);
  }

  draw(ctx) {
    if (this.alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = this.size * 2;

    if (this.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(this.x, this.y, Math.max(0.5, this.size * this.alpha), 0, Math.PI * 2);
      ctx.fill();
    } else if (this.shape === 'spark') {
      ctx.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
    }
    ctx.restore();
  }
}

class FloatingText {
  constructor(text, x, y, color = '#34d399') {
    this.text = text;
    this.x = x;
    this.y = y;
    this.color = color;
    this.life = 45;
    this.maxLife = 45;
    this.alpha = 1;
  }

  update(dt) {
    this.y -= 0.6 * dt * 60;
    this.life -= dt * 60;
    this.alpha = Math.max(0, this.life / this.maxLife);
  }

  draw(ctx) {
    if (this.alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.font = 'bold 15px "Space Grotesk", monospace';
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 8;
    ctx.textAlign = 'center';
    ctx.fillText(this.text, this.x, this.y);
    ctx.restore();
  }
}

class ParticleManager {
  constructor() {
    this.particles = [];
    this.floatingTexts = [];
  }

  createFoodBurst(x, y, isBonus = false) {
    const count = isBonus ? 24 : 14;
    const colors = isBonus 
      ? ['#fbbf24', '#f59e0b', '#fde047', '#ffffff'] 
      : ['#10b981', '#34d399', '#06b6d4', '#6ee7b7', '#ffffff'];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
      const speed = (Math.random() * 3 + 1.5) * (isBonus ? 1.3 : 1);
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;
      const size = Math.random() * 3.5 + 2;
      const life = Math.random() * 20 + 25;
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      this.particles.push(new Particle(x, y, color, size, vx, vy, life, life, Math.random() > 0.5 ? 'circle' : 'spark'));
    }
  }

  createLevelUpBurst(width, height) {
    const cx = width / 2;
    const cy = height / 2;
    const count = 40;
    const colors = ['#06b6d4', '#38bdf8', '#10b981', '#fbbf24', '#ffffff'];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = Math.random() * 5 + 3;
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;
      const size = Math.random() * 4 + 2.5;
      const life = Math.random() * 30 + 35;
      const color = colors[Math.floor(Math.random() * colors.length)];

      this.particles.push(new Particle(cx, cy, color, size, vx, vy, life, life, 'circle'));
    }
  }

  createGameOverShatter(snakeSegments, cellSize) {
    snakeSegments.forEach((seg) => {
      const x = seg.x * cellSize + cellSize / 2;
      const y = seg.y * cellSize + cellSize / 2;
      for (let i = 0; i < 4; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;
        const size = Math.random() * 3.5 + 1.5;
        const life = Math.random() * 25 + 20;
        const colors = ['#f43f5e', '#fb7185', '#10b981', '#06b6d4'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        this.particles.push(new Particle(x, y, color, size, vx, vy, life, life, 'spark'));
      }
    });
  }

  addFloatingText(text, x, y, color) {
    this.floatingTexts.push(new FloatingText(text, x, y, color));
  }

  update(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      this.particles[i].update(dt);
      if (this.particles[i].life <= 0) {
        this.particles.splice(i, 1);
      }
    }

    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      this.floatingTexts[i].update(dt);
      if (this.floatingTexts[i].life <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  draw(ctx) {
    this.particles.forEach(p => p.draw(ctx));
    this.floatingTexts.forEach(ft => ft.draw(ctx));
  }

  clear() {
    this.particles = [];
    this.floatingTexts = [];
  }
}

/* ==============================================================================
   4. MAIN SNAKE GAME ENGINE
   Handles core tick loop, input queueing, collision logic, rendering & state.
   ============================================================================== */

class SnakeGame {
  constructor() {
    // Canvas & 2D Context
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    
    // Modules
    this.sound = new SoundEngine();
    this.particles = new ParticleManager();

    // DOM Elements
    this.ui = {
      // Overlays
      startOverlay: document.getElementById('startOverlay'),
      pauseOverlay: document.getElementById('pauseOverlay'),
      gameOverOverlay: document.getElementById('gameOverOverlay'),
      helpModal: document.getElementById('helpModal'),

      // Buttons
      startGameBtn: document.getElementById('startGameBtn'),
      resumeGameBtn: document.getElementById('resumeGameBtn'),
      pauseRestartBtn: document.getElementById('pauseRestartBtn'),
      playAgainBtn: document.getElementById('playAgainBtn'),
      mainMenuBtn: document.getElementById('mainMenuBtn'),
      actionPlayPauseBtn: document.getElementById('actionPlayPauseBtn'),
      actionRestartBtn: document.getElementById('actionRestartBtn'),
      soundToggleBtn: document.getElementById('soundToggleBtn'),
      soundOnIcon: document.getElementById('soundOnIcon'),
      soundOffIcon: document.getElementById('soundOffIcon'),
      helpModalBtn: document.getElementById('helpModalBtn'),
      closeModalBtn: document.getElementById('closeModalBtn'),
      modalGotItBtn: document.getElementById('modalGotItBtn'),
      playPauseText: document.getElementById('playPauseText'),
      playIcon: document.getElementById('playIcon'),
      pauseIcon: document.getElementById('pauseIcon'),
      diffBtns: document.querySelectorAll('.diff-btn'),

      // Stats HUD
      currentScore: document.getElementById('currentScore'),
      highScore: document.getElementById('highScore'),
      currentLevel: document.getElementById('currentLevel'),
      levelProgressFill: document.getElementById('levelProgressFill'),
      scorePopup: document.getElementById('scorePopup'),
      
      // Pause stats
      pauseScore: document.getElementById('pauseScore'),
      pauseLevel: document.getElementById('pauseLevel'),

      // Game Over stats
      finalScore: document.getElementById('finalScore'),
      finalHighScore: document.getElementById('finalHighScore'),
      finalFoodCount: document.getElementById('finalFoodCount'),
      finalLevel: document.getElementById('finalLevel'),
      newHighScoreBadge: document.getElementById('newHighScoreBadge'),

      // D-Pad
      dpadUp: document.getElementById('dpadUp'),
      dpadDown: document.getElementById('dpadDown'),
      dpadLeft: document.getElementById('dpadLeft'),
      dpadRight: document.getElementById('dpadRight')
    };

    // Grid configuration
    this.gridSize = CONFIG.GRID_SIZE;
    this.cellSize = 0;

    // State Variables
    this.state = GAME_STATE.IDLE;
    this.baseSpeed = CONFIG.BASE_SPEEDS.NORMAL;
    this.tickInterval = this.baseSpeed;
    this.lastTickTime = 0;
    this.lastFrameTime = performance.now();
    this.score = 0;
    this.foodEaten = 0;
    this.level = 1;
    this.highScore = parseInt(localStorage.getItem(CONFIG.STORAGE_KEYS.HIGH_SCORE) || '0', 10);
    this.isNewHighScore = false;

    // Snake State
    this.snake = [];
    this.direction = DIRECTIONS.RIGHT;
    this.inputQueue = []; // FIFO input queue to avoid suicide turn skips
    this.growPending = 0;

    // Food State
    this.food = { x: 5, y: 5, type: 'normal', spawnTime: 0 };
    this.bonusFood = null; // Bonus apple with countdown timer
    this.bonusTimer = 0;

    // Touch Handling Variables
    this.touchStartX = 0;
    this.touchStartY = 0;

    // Initialize
    this.init();
  }

  /* ----------------------------------------------------------------------------
     INITIALIZATION & EVENT BINDINGS
     ---------------------------------------------------------------------------- */
  init() {
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());

    this.bindEvents();
    this.updateSoundIcons();
    this.updateHUD();

    // Start 60fps render loop
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  resizeCanvas() {
    const parent = this.canvas.parentElement;
    const size = Math.min(parent.clientWidth, 600);
    
    // High-DPI Canvas scaling for razor-sharp rendering on Retina displays
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = size * dpr;
    this.canvas.height = size * dpr;
    this.canvas.style.width = `${size}px`;
    this.canvas.style.height = `${size}px`;

    this.ctx.resetTransform();
    this.ctx.scale(dpr, dpr);

    this.cellSize = size / this.gridSize;
  }

  bindEvents() {
    // Keyboard controls
    window.addEventListener('keydown', (e) => this.handleKeyDown(e));

    // UI Buttons
    this.ui.startGameBtn.addEventListener('click', () => {
      this.sound.playClick();
      this.startGame();
    });

    this.ui.resumeGameBtn.addEventListener('click', () => {
      this.sound.playClick();
      this.resumeGame();
    });

    this.ui.pauseRestartBtn.addEventListener('click', () => {
      this.sound.playClick();
      this.restartGame();
    });

    this.ui.playAgainBtn.addEventListener('click', () => {
      this.sound.playClick();
      this.restartGame();
    });

    this.ui.mainMenuBtn.addEventListener('click', () => {
      this.sound.playClick();
      this.showMainMenu();
    });

    this.ui.actionPlayPauseBtn.addEventListener('click', () => {
      this.sound.playClick();
      if (this.state === GAME_STATE.IDLE) {
        this.startGame();
      } else if (this.state === GAME_STATE.PLAYING) {
        this.pauseGame();
      } else if (this.state === GAME_STATE.PAUSED) {
        this.resumeGame();
      } else if (this.state === GAME_STATE.GAMEOVER) {
        this.restartGame();
      }
    });

    this.ui.actionRestartBtn.addEventListener('click', () => {
      this.sound.playClick();
      this.restartGame();
    });

    // Sound toggle
    this.ui.soundToggleBtn.addEventListener('click', () => {
      this.sound.toggleMute();
      this.updateSoundIcons();
    });

    // Instructions Modal
    this.ui.helpModalBtn.addEventListener('click', () => {
      this.sound.playClick();
      this.openModal();
    });

    this.ui.closeModalBtn.addEventListener('click', () => {
      this.sound.playClick();
      this.closeModal();
    });

    this.ui.modalGotItBtn.addEventListener('click', () => {
      this.sound.playClick();
      this.closeModal();
    });

    this.ui.helpModal.addEventListener('click', (e) => {
      if (e.target === this.ui.helpModal) {
        this.closeModal();
      }
    });

    // Difficulty selection buttons
    this.ui.diffBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.playClick();
        this.ui.diffBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.baseSpeed = parseInt(btn.dataset.speed, 10);
        this.tickInterval = this.baseSpeed;
      });
    });

    // Mobile Virtual D-Pad
    const bindDpad = (btn, dir) => {
      const trigger = (e) => {
        e.preventDefault();
        this.sound.initAudio();
        btn.classList.add('touch-active');
        setTimeout(() => btn.classList.remove('touch-active'), 120);

        if (this.state === GAME_STATE.IDLE) {
          this.startGame();
        }
        this.queueDirection(dir);
      };

      btn.addEventListener('touchstart', trigger, { passive: false });
      btn.addEventListener('mousedown', trigger);
    };

    bindDpad(this.ui.dpadUp, DIRECTIONS.UP);
    bindDpad(this.ui.dpadDown, DIRECTIONS.DOWN);
    bindDpad(this.ui.dpadLeft, DIRECTIONS.LEFT);
    bindDpad(this.ui.dpadRight, DIRECTIONS.RIGHT);

    // Canvas Touch Gestures (Swipe Detection)
    this.canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        this.touchStartX = e.touches[0].clientX;
        this.touchStartY = e.touches[0].clientY;
        this.sound.initAudio();
      }
    }, { passive: true });

    this.canvas.addEventListener('touchend', (e) => {
      if (e.changedTouches.length > 0) {
        const dx = e.changedTouches[0].clientX - this.touchStartX;
        const dy = e.changedTouches[0].clientY - this.touchStartY;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        const minSwipe = 24; // Minimum swipe threshold in px

        if (Math.max(absX, absY) > minSwipe) {
          if (this.state === GAME_STATE.IDLE) {
            this.startGame();
          }

          if (absX > absY) {
            this.queueDirection(dx > 0 ? DIRECTIONS.RIGHT : DIRECTIONS.LEFT);
          } else {
            this.queueDirection(dy > 0 ? DIRECTIONS.DOWN : DIRECTIONS.UP);
          }
        }
      }
    }, { passive: true });
  }

  /* ----------------------------------------------------------------------------
     INPUT HANDLING & QUEUEING
     ---------------------------------------------------------------------------- */
  handleKeyDown(e) {
    // Prevent default scroll on arrow keys and spacebar
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Space'].includes(e.key)) {
      e.preventDefault();
    }

    // Keyboard Shortcuts
    switch (e.key) {
      // Movement
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (this.state === GAME_STATE.IDLE) this.startGame();
        this.queueDirection(DIRECTIONS.UP);
        break;

      case 'ArrowDown':
      case 's':
      case 'S':
        if (this.state === GAME_STATE.IDLE) this.startGame();
        this.queueDirection(DIRECTIONS.DOWN);
        break;

      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (this.state === GAME_STATE.IDLE) this.startGame();
        this.queueDirection(DIRECTIONS.LEFT);
        break;

      case 'ArrowRight':
      case 'd':
      case 'D':
        if (this.state === GAME_STATE.IDLE) this.startGame();
        this.queueDirection(DIRECTIONS.RIGHT);
        break;

      // Pause / Resume / Start
      case ' ':
      case 'p':
      case 'P':
        if (this.state === GAME_STATE.PLAYING) {
          this.pauseGame();
        } else if (this.state === GAME_STATE.PAUSED) {
          this.resumeGame();
        } else if (this.state === GAME_STATE.IDLE) {
          this.startGame();
        }
        break;

      // Restart
      case 'r':
      case 'R':
        if (this.state === GAME_STATE.PLAYING || this.state === GAME_STATE.PAUSED || this.state === GAME_STATE.GAMEOVER) {
          this.restartGame();
        }
        break;

      // Mute / Sound Toggle
      case 'm':
      case 'M':
        this.sound.toggleMute();
        this.updateSoundIcons();
        break;

      // Escape to close modals
      case 'Escape':
        this.closeModal();
        break;
    }
  }

  queueDirection(newDir) {
    if (this.state !== GAME_STATE.PLAYING && this.state !== GAME_STATE.IDLE) return;

    // Buffer maximum 2 rapid moves in queue
    if (this.inputQueue.length >= 2) return;

    // Determine the reference direction (last queued or current active)
    const referenceDir = this.inputQueue.length > 0
      ? this.inputQueue[this.inputQueue.length - 1]
      : this.direction;

    // Prevent immediate 180° reverse (suicide move)
    const isOpposite = (newDir.x + referenceDir.x === 0) && (newDir.y + referenceDir.y === 0);
    const isSame = (newDir.x === referenceDir.x) && (newDir.y === referenceDir.y);

    if (!isOpposite && !isSame) {
      this.inputQueue.push(newDir);
    }
  }

  /* ----------------------------------------------------------------------------
     GAME STATE MANAGEMENT
     ---------------------------------------------------------------------------- */
  startGame() {
    this.sound.initAudio();
    this.state = GAME_STATE.PLAYING;
    this.resetGameVariables();
    this.hideAllOverlays();
    this.updateControlsUI();
    this.lastTickTime = performance.now();
  }

  pauseGame() {
    if (this.state !== GAME_STATE.PLAYING) return;
    this.state = GAME_STATE.PAUSED;
    this.ui.pauseScore.textContent = this.score;
    this.ui.pauseLevel.textContent = this.level;
    this.showOverlay(this.ui.pauseOverlay);
    this.updateControlsUI();
  }

  resumeGame() {
    if (this.state !== GAME_STATE.PAUSED) return;
    this.state = GAME_STATE.PLAYING;
    this.hideAllOverlays();
    this.updateControlsUI();
    this.lastTickTime = performance.now();
  }

  restartGame() {
    this.sound.initAudio();
    this.startGame();
  }

  showMainMenu() {
    this.state = GAME_STATE.IDLE;
    this.resetGameVariables();
    this.hideAllOverlays();
    this.showOverlay(this.ui.startOverlay);
    this.updateControlsUI();
  }

  gameOver() {
    this.state = GAME_STATE.GAMEOVER;
    this.sound.playGameOver();

    // Trigger board particles
    this.particles.createGameOverShatter(this.snake, this.cellSize);

    // Save persistent high score
    if (this.score > this.highScore) {
      this.highScore = this.score;
      this.isNewHighScore = true;
      localStorage.setItem(CONFIG.STORAGE_KEYS.HIGH_SCORE, this.highScore.toString());
    } else {
      this.isNewHighScore = false;
    }

    // Populate Game Over Screen
    this.ui.finalScore.textContent = this.score;
    this.ui.finalHighScore.textContent = this.highScore;
    this.ui.finalFoodCount.textContent = this.foodEaten;
    this.ui.finalLevel.textContent = this.level;

    if (this.isNewHighScore && this.score > 0) {
      this.ui.newHighScoreBadge.classList.remove('hidden');
    } else {
      this.ui.newHighScoreBadge.classList.add('hidden');
    }

    this.updateHUD();
    this.updateControlsUI();

    // Subtle delay before showing game over overlay for visual crash effect
    setTimeout(() => {
      if (this.state === GAME_STATE.GAMEOVER) {
        this.showOverlay(this.ui.gameOverOverlay);
      }
    }, 400);
  }

  resetGameVariables() {
    // Initial snake placement in center
    const startX = Math.floor(this.gridSize / 2);
    const startY = Math.floor(this.gridSize / 2);
    this.snake = [
      { x: startX, y: startY },
      { x: startX - 1, y: startY },
      { x: startX - 2, y: startY }
    ];

    this.direction = DIRECTIONS.RIGHT;
    this.inputQueue = [];
    this.growPending = 0;
    this.score = 0;
    this.foodEaten = 0;
    this.level = 1;
    this.tickInterval = this.baseSpeed;
    this.bonusFood = null;
    this.bonusTimer = 0;

    this.particles.clear();
    this.spawnFood();
    this.updateHUD();
  }

  /* ----------------------------------------------------------------------------
     FOOD GENERATION (Safe Non-Colliding Spawning)
     ---------------------------------------------------------------------------- */
  spawnFood() {
    const emptyCells = [];
    for (let x = 0; x < this.gridSize; x++) {
      for (let y = 0; y < this.gridSize; y++) {
        // Verify not on snake body
        const onSnake = this.snake.some(segment => segment.x === x && segment.y === y);
        if (!onSnake) {
          emptyCells.push({ x, y });
        }
      }
    }

    if (emptyCells.length === 0) {
      // Victory state (filled entire grid!)
      this.gameOver();
      return;
    }

    const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    this.food = {
      x: randomCell.x,
      y: randomCell.y,
      type: 'normal',
      spawnTime: performance.now()
    };

    // Chance to spawn special bonus food every 4 normal food items
    if (this.foodEaten > 0 && this.foodEaten % 4 === 0 && !this.bonusFood && emptyCells.length > 5) {
      this.spawnBonusFood(emptyCells.filter(c => c.x !== randomCell.x || c.y !== randomCell.y));
    }
  }

  spawnBonusFood(availableCells) {
    if (!availableCells || availableCells.length === 0) return;
    const cell = availableCells[Math.floor(Math.random() * availableCells.length)];
    this.bonusFood = {
      x: cell.x,
      y: cell.y,
      duration: 8000, // 8 seconds countdown
      spawnTime: performance.now()
    };
  }

  /* ----------------------------------------------------------------------------
     GAME LOOP & DISCRETE LOGIC TICKS
     ---------------------------------------------------------------------------- */
  gameLoop(timestamp) {
    const dt = Math.min((timestamp - this.lastFrameTime) / 1000, 0.1);
    this.lastFrameTime = timestamp;

    // Execute discrete game ticks when playing
    if (this.state === GAME_STATE.PLAYING) {
      // Check bonus food expiry
      if (this.bonusFood) {
        const elapsed = timestamp - this.bonusFood.spawnTime;
        if (elapsed > this.bonusFood.duration) {
          this.bonusFood = null;
        }
      }

      if (timestamp - this.lastTickTime >= this.tickInterval) {
        this.updateGame();
        this.lastTickTime = timestamp;
      }
    }

    // Update 60fps particle and animation engine
    this.particles.update(dt);

    // Draw game canvas
    this.draw();

    requestAnimationFrame((t) => this.gameLoop(t));
  }

  updateGame() {
    // Dequeue next valid direction
    if (this.inputQueue.length > 0) {
      this.direction = this.inputQueue.shift();
    }

    // Calculate new head position
    const currentHead = this.snake[0];
    const newHead = {
      x: currentHead.x + this.direction.x,
      y: currentHead.y + this.direction.y
    };

    // 1. Check Wall Collision
    if (newHead.x < 0 || newHead.x >= this.gridSize || newHead.y < 0 || newHead.y >= this.gridSize) {
      this.gameOver();
      return;
    }

    // 2. Check Self Collision (ignoring tail tip if not growing)
    const isCollidingWithSelf = this.snake.slice(0, this.growPending > 0 ? this.snake.length : -1)
      .some(segment => segment.x === newHead.x && segment.y === newHead.y);

    if (isCollidingWithSelf) {
      this.gameOver();
      return;
    }

    // Move snake forward
    this.snake.unshift(newHead);

    // 3. Check Normal Food Collection
    if (newHead.x === this.food.x && newHead.y === this.food.y) {
      this.handleEatNormalFood();
    } 
    // 4. Check Bonus Food Collection
    else if (this.bonusFood && newHead.x === this.bonusFood.x && newHead.y === this.bonusFood.y) {
      this.handleEatBonusFood();
    } else {
      if (this.growPending > 0) {
        this.growPending--;
      } else {
        this.snake.pop(); // Remove tail segment
      }
    }
  }

  handleEatNormalFood() {
    this.foodEaten++;
    this.growPending += 1;
    const points = CONFIG.BASE_POINTS_PER_FOOD * this.level;
    this.score += points;

    this.sound.playEat();

    // Particle Burst & Floating score text
    const foodPixelX = this.food.x * this.cellSize + this.cellSize / 2;
    const foodPixelY = this.food.y * this.cellSize + this.cellSize / 2;
    this.particles.createFoodBurst(foodPixelX, foodPixelY, false);
    this.particles.addFloatingText(`+${points}`, foodPixelX, foodPixelY - 10, '#34d399');

    // Trigger HUD Score popup & pop animation
    this.triggerScorePopup(`+${points}`);

    // Level progression
    const newLevel = Math.floor(this.foodEaten / CONFIG.FOOD_PER_LEVEL) + 1;
    if (newLevel > this.level) {
      this.level = newLevel;
      this.sound.playLevelUp();
      const arena = this.canvas.parentElement;
      this.particles.createLevelUpBurst(arena.clientWidth, arena.clientHeight);
      this.particles.addFloatingText(`LEVEL ${this.level}!`, arena.clientWidth / 2, arena.clientHeight / 2, '#06b6d4');
      
      // Increase speed
      this.tickInterval = Math.max(
        CONFIG.MIN_TICK_INTERVAL,
        this.baseSpeed - (this.level - 1) * CONFIG.SPEED_DECREMENT_PER_LEVEL
      );
    }

    this.updateHUD();
    this.spawnFood();
  }

  handleEatBonusFood() {
    this.growPending += 2;
    const points = CONFIG.BONUS_POINTS_PER_FOOD * this.level;
    this.score += points;

    this.sound.playBonusEat();

    const bonusPixelX = this.bonusFood.x * this.cellSize + this.cellSize / 2;
    const bonusPixelY = this.bonusFood.y * this.cellSize + this.cellSize / 2;
    this.particles.createFoodBurst(bonusPixelX, bonusPixelY, true);
    this.particles.addFloatingText(`+${points} BONUS!`, bonusPixelX, bonusPixelY - 10, '#fbbf24');

    this.triggerScorePopup(`+${points}`);
    this.bonusFood = null;
    this.updateHUD();
  }

  /* ----------------------------------------------------------------------------
     CANVAS RENDERING (Aesthetics, Glows, Smooth Segments)
     ---------------------------------------------------------------------------- */
  draw() {
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;
    const ctx = this.ctx;

    // Clear Canvas
    ctx.clearRect(0, 0, width, height);

    // 1. Draw Subtle Futuristic Grid
    this.drawGrid(ctx, width, height);

    // 2. Draw Food Items
    this.drawFood(ctx);

    // 3. Draw Snake
    this.drawSnake(ctx);

    // 4. Draw Particles & Floating Text Overlays
    this.particles.draw(ctx);
  }

  drawGrid(ctx, width, height) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = 1;

    for (let x = 0; x <= this.gridSize; x++) {
      const pos = x * this.cellSize;
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, height);
      ctx.stroke();
    }

    for (let y = 0; y <= this.gridSize; y++) {
      const pos = y * this.cellSize;
      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(width, pos);
      ctx.stroke();
    }

    ctx.restore();
  }

  drawFood(ctx) {
    const time = performance.now();
    const pulse = Math.sin(time / 180) * 0.15 + 1; // Pulsing scale factor (0.85 - 1.15)
    const cs = this.cellSize;

    // Draw Normal Food
    if (this.food) {
      const fx = this.food.x * cs + cs / 2;
      const fy = this.food.y * cs + cs / 2;
      const radius = (cs * 0.38) * pulse;

      ctx.save();
      // Outer Neon Aura
      const auraGradient = ctx.createRadialGradient(fx, fy, radius * 0.2, fx, fy, radius * 2.2);
      auraGradient.addColorStop(0, 'rgba(16, 185, 129, 0.4)');
      auraGradient.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = auraGradient;
      ctx.beginPath();
      ctx.arc(fx, fy, radius * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Food Core Orb
      const coreGradient = ctx.createRadialGradient(fx - radius * 0.3, fy - radius * 0.3, 0, fx, fy, radius);
      coreGradient.addColorStop(0, '#6ee7b7');
      coreGradient.addColorStop(0.5, '#10b981');
      coreGradient.addColorStop(1, '#047857');

      ctx.fillStyle = coreGradient;
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(fx, fy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Specular highlight dot
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();
      ctx.arc(fx - radius * 0.35, fy - radius * 0.35, radius * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Draw Bonus Golden Food
    if (this.bonusFood) {
      const bx = this.bonusFood.x * cs + cs / 2;
      const by = this.bonusFood.y * cs + cs / 2;
      const bonusPulse = Math.sin(time / 100) * 0.2 + 1;
      const radius = (cs * 0.42) * bonusPulse;

      const timeLeftRatio = 1 - (time - this.bonusFood.spawnTime) / this.bonusFood.duration;

      ctx.save();
      // Countdown outer ring
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bx, by, radius * 1.5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0, timeLeftRatio));
      ctx.stroke();

      // Golden core
      const goldGradient = ctx.createRadialGradient(bx - radius * 0.3, by - radius * 0.3, 0, bx, by, radius);
      goldGradient.addColorStop(0, '#fef08a');
      goldGradient.addColorStop(0.6, '#fbbf24');
      goldGradient.addColorStop(1, '#d97706');

      ctx.fillStyle = goldGradient;
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(bx, by, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  drawSnake(ctx) {
    if (!this.snake || this.snake.length === 0) return;

    const cs = this.cellSize;
    const len = this.snake.length;

    // Draw body segments in reverse so head sits neatly on top
    for (let i = len - 1; i >= 0; i--) {
      const seg = this.snake[i];
      const isHead = i === 0;
      const progress = i / Math.max(1, len - 1); // 0 at head, 1 at tail

      const x = seg.x * cs;
      const y = seg.y * cs;
      const pad = 1.5; // Gap for segment definition
      const size = cs - pad * 2;
      const radius = isHead ? cs * 0.35 : Math.max(3, (cs * 0.28) * (1 - progress * 0.2));

      ctx.save();

      if (isHead) {
        // Glowing Head Segment
        const headGradient = ctx.createLinearGradient(x, y, x + cs, y + cs);
        headGradient.addColorStop(0, '#34d399');
        headGradient.addColorStop(1, '#059669');

        ctx.fillStyle = headGradient;
        ctx.shadowColor = 'rgba(16, 185, 129, 0.6)';
        ctx.shadowBlur = 12;

        this.roundRect(ctx, x + pad, y + pad, size, size, radius);
        ctx.fill();

        // Draw Snake Head Eyes
        this.drawSnakeEyes(ctx, seg, cs);
      } else {
        // Smooth Color Gradient along Body (Emerald -> Cyan -> Indigo)
        // Interpolate hue from 160 (Emerald) to 200 (Cyan)
        const hue = 160 + progress * 40;
        const lightness = 48 - progress * 8;

        ctx.fillStyle = `hsl(${hue}, 85%, ${lightness}%)`;
        this.roundRect(ctx, x + pad, y + pad, size, size, radius);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  drawSnakeEyes(ctx, headSeg, cs) {
    const cx = headSeg.x * cs + cs / 2;
    const cy = headSeg.y * cs + cs / 2;
    const eyeOffset = cs * 0.22;
    const eyeRadius = cs * 0.12;
    const pupilRadius = cs * 0.06;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.direction.angle);

    // Eye 1 & Eye 2 positions
    const eyes = [
      { x: cs * 0.15, y: -eyeOffset },
      { x: cs * 0.15, y: eyeOffset }
    ];

    eyes.forEach((eye) => {
      // Eye White / Glow
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 4;
      ctx.beginPath();
      ctx.arc(eye.x, eye.y, eyeRadius, 0, Math.PI * 2);
      ctx.fill();

      // Pupil looking forward
      ctx.fillStyle = '#060913';
      ctx.beginPath();
      ctx.arc(eye.x + pupilRadius, eye.y, pupilRadius, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  /* ----------------------------------------------------------------------------
     UI & HUD UPDATES
     ---------------------------------------------------------------------------- */
  updateHUD() {
    this.ui.currentScore.textContent = this.score;
    this.ui.highScore.textContent = this.highScore;
    this.ui.currentLevel.textContent = this.level;

    // Progress towards next level
    const progressPercent = ((this.foodEaten % CONFIG.FOOD_PER_LEVEL) / CONFIG.FOOD_PER_LEVEL) * 100;
    this.ui.levelProgressFill.style.width = `${progressPercent}%`;

    // Pop animation on score card
    this.ui.currentScore.classList.remove('pop-anim');
    void this.ui.currentScore.offsetWidth; // Trigger reflow
    this.ui.currentScore.classList.add('pop-anim');
  }

  triggerScorePopup(text) {
    this.ui.scorePopup.textContent = text;
    this.ui.scorePopup.classList.remove('active');
    void this.ui.scorePopup.offsetWidth;
    this.ui.scorePopup.classList.add('active');
  }

  updateControlsUI() {
    if (this.state === GAME_STATE.PLAYING) {
      this.ui.playIcon.classList.add('hidden');
      this.ui.pauseIcon.classList.remove('hidden');
      this.ui.playPauseText.textContent = 'Pause';
    } else {
      this.ui.playIcon.classList.remove('hidden');
      this.ui.pauseIcon.classList.add('hidden');
      this.ui.playPauseText.textContent = this.state === GAME_STATE.PAUSED ? 'Resume' : 'Start Game';
    }
  }

  updateSoundIcons() {
    if (this.sound.isMuted) {
      this.ui.soundOnIcon.classList.add('hidden');
      this.ui.soundOffIcon.classList.remove('hidden');
      this.ui.soundToggleBtn.setAttribute('aria-label', 'Unmute Sound');
    } else {
      this.ui.soundOnIcon.classList.remove('hidden');
      this.ui.soundOffIcon.classList.add('hidden');
      this.ui.soundToggleBtn.setAttribute('aria-label', 'Mute Sound');
    }
  }

  showOverlay(overlayElement) {
    this.hideAllOverlays();
    overlayElement.classList.remove('hidden');
    overlayElement.classList.add('active');
  }

  hideAllOverlays() {
    this.ui.startOverlay.classList.remove('active');
    this.ui.startOverlay.classList.add('hidden');
    this.ui.pauseOverlay.classList.remove('active');
    this.ui.pauseOverlay.classList.add('hidden');
    this.ui.gameOverOverlay.classList.remove('active');
    this.ui.gameOverOverlay.classList.add('hidden');
  }

  openModal() {
    if (this.state === GAME_STATE.PLAYING) {
      this.pauseGame();
    }
    this.ui.helpModal.classList.remove('hidden');
    this.ui.helpModal.classList.add('active');
  }

  closeModal() {
    this.ui.helpModal.classList.remove('active');
    this.ui.helpModal.classList.add('hidden');
  }
}

/* ==============================================================================
   5. BOOTSTRAP
   ============================================================================== */
window.addEventListener('DOMContentLoaded', () => {
  window.game = new SnakeGame();
});
