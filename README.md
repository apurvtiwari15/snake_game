# 🐍 Snake Game • Classic Arcade Reimagined

A modern, polished, and futuristic **Snake Game** web application built with **Vanilla HTML5, CSS3, and JavaScript** — zero frameworks, zero build steps, just open and play.

---

## ✨ Features

- **🎮 Crisp Arcade Gameplay**
  - Classic 20×20 grid mechanics with progressive speed scaling (levels up every 5 foods).
  - Special golden bonus food with a live countdown timer ring.
  - **2-step FIFO Input Queue Buffer** so rapid turns (e.g., `Down` → `Right`) never drop or cause accidental 180° self-collisions.
- **🎨 Futuristic Glassmorphic UI**
  - Deep dark cyber theme (`#060913`) with emerald, cyan, and amber neon accents.
  - High-DPI HTML5 Canvas scaling for razor-sharp visuals on Retina / 4K displays.
  - Animated snake head with direction-tracking eyes and smooth emerald-to-cyan body gradient.
- **💥 60 FPS Particle FX System**
  - Radial food bursts, level-up shockwave rings, game-over shatter FX, and floating score popups.
- **🔊 Synthesized Web Audio API**
  - 100% self-contained real-time sound effects (no external audio files) with persistent mute state.
- **📱 Desktop & Mobile Controls**
  - Keyboard (`Arrow Keys` / `WASD`, `Space`/`P` pause, `R` restart, `M` mute).
  - On-screen glassmorphic virtual D-Pad + touch swipe gestures on mobile.
- **💾 Persistent High Scores & Difficulty Modes**
  - Auto-saved high scores via `localStorage`.
  - Three modes: **Casual**, **Normal**, and **Expert**.

---

## 📁 Project Structure

```text
snake_game/
├── index.html               # Semantic HTML5 layout, HUD, overlays & help modal
├── css/
│   └── style.css            # Cyber theme tokens, glassmorphism & responsive layout
├── js/
│   ├── config.js            # Grid, speed, scoring, state & direction constants
│   ├── sound-engine.js      # Self-contained Web Audio API sound synthesizer
│   ├── particle-manager.js  # 60 FPS particle bursts & floating text FX
│   ├── snake-game.js        # Core SnakeGame state machine, input queue & renderer
│   └── main.js              # Application bootstrap
├── docs/
│   └── WALKTHROUGH.md       # Design & implementation walkthrough
├── .gitignore
└── README.md
```

---

## 🚀 Run Locally

No installation or build step is required.

```bash
# Option 1: Python 3 HTTP Server (Recommended)
python3 -m http.server 8080

# Option 2: Node.js
npx serve .
```

Then open [http://localhost:8080](http://localhost:8080) in your browser (or simply double-click `index.html`).

---

## 🕹️ Controls

| Action | Keyboard | Touch / Mobile |
| :--- | :--- | :--- |
| **Move** | `↑` `↓` `←` `→` or `W` `A` `S` `D` | D-Pad / Swipe |
| **Pause / Resume** | `Space` or `P` | Pause Button |
| **Restart** | `R` | Restart Button |
| **Toggle Sound** | `M` | Speaker Icon |
| **Close Modal** | `Esc` | Close Icon / Backdrop |

---

## 🛠️ Module Architecture

- **`js/config.js`** — Centralized constants for grid dimensions, difficulty speeds, scoring rules, `localStorage` keys, and game states.
- **`js/sound-engine.js`** — Pure Web Audio API oscillator synthesis (`sine`, `triangle`, `sawtooth`) with automatic unlock on first user interaction.
- **`js/particle-manager.js`** — Decoupled 60 FPS visual effects layer (`Particle`, `FloatingText`, `ParticleManager`).
- **`js/snake-game.js`** — Main `SnakeGame` engine with collision detection, safe food spawning, FIFO input buffering, HUD updates, and high-DPI canvas rendering.
- **`js/main.js`** — Boots `window.game = new SnakeGame()` on `DOMContentLoaded`.
