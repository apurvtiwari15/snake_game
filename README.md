# 🐍 APURV • Classic Arcade Reimagined

A modern, polished, and futuristic Apurv Game web application built with **Vanilla HTML5, CSS3, and JavaScript**. Designed with a cyber SaaS arcade aesthetic, glassmorphic HUD, high-DPI HTML5 Canvas rendering, Web Audio API sound effects, particle engine, input-queued movement controls, and full mobile support.

---

## ✨ Features

- **🎮 Responsive Gameplay**:
  - Classic grid-based snake mechanics with smooth, continuous movement.
  - Progressive difficulty scaling: Snake speed increases as level increases (every 5 foods collected).
  - Special golden bonus food with real-time countdown timer.
  - Collision detection against arena walls and snake body segments.
  - **Input Queue Buffer**: Never drop rapid keystrokes or accidentally 180° collide into your own neck.

- **🎨 Futuristic & Glassmorphism Aesthetic**:
  - Dark cyber palette (`#060913`, `#0a0f1d`) with glowing emerald, cyan, and amber neon accents.
  - Glassmorphic panels (`backdrop-filter: blur()`) with soft luminous borders and ambient background glow.
  - High-DPI canvas scaling for razor-sharp rendering on Retina / 4K displays.
  - Animated snake head with glowing eyes that rotate toward the travel direction.
  - Smooth color gradient along body segments (Emerald $\rightarrow$ Cyan).
  - Multi-tier pulsing glowing food orbs.

- **💥 60 FPS Particle FX System**:
  - Radial particle explosions when consuming food.
  - Celebratory particle ring burst on Level Up.
  - Disintegration particle shatter on Game Over.
  - Floating `+10` / `+30 BONUS!` popup animations.

- **🔊 Synthesized Web Audio API**:
  - 100% self-contained audio synthesized in real time via browser `AudioContext`.
  - Ascending chime for food collection, harmonic golden chords for bonus food, level-up arpeggios, and game-over synth bass.
  - Sound toggle with persistent preference saved in `localStorage`.

- **📱 Comprehensive Mobile & Desktop Controls**:
  - **Desktop**: Arrow keys or `W` `A` `S` `D` for directional movement.
  - `Space` / `P` to Pause & Resume.
  - `R` to Quick Restart.
  - `M` to Toggle Audio.
  - **Mobile**: Responsive on-screen virtual D-Pad with tactile haptic glow + Touch swipe gesture detection on the game canvas.

- **💾 Persistent High Scores**:
  - High score automatically saved to `localStorage` and highlighted with a **"✨ NEW HIGH SCORE!"** badge.

- **📊 Difficulty Modes**:
  - **Casual** (Relaxed pace for learning)
  - **Normal** (Classic arcade balance)
  - **Expert** (High speed for seasoned players)

---

## 📁 Project Structure

```
snake_game/
├── index.html       # Semantic HTML5 layout, HUD, overlays, and modal
├── style.css        # Cyber theme tokens, glassmorphism, responsive grid
├── script.js        # Modular JS engine (SoundEngine, ParticleManager, SnakeGame)
└── README.md        # Documentation and guide
```

---

## 🚀 How to Run Locally

Because this project is built entirely in **Vanilla HTML, CSS, and JavaScript**, no installation or build steps are required.

### Method 1: Direct in Browser
Simply double-click or open `index.html` in any modern web browser (Chrome, Safari, Firefox, Edge).

### Method 2: Local HTTP Server (Recommended)
Using Python:
```bash
# Python 3
python3 -m http.server 8080
```
Then open your browser and navigate to:
```
http://localhost:8080
```

Using Node.js:
```bash
npx serve .
```

---

## 🕹️ Controls Reference

| Action | Keyboard | Touch / Mobile |
| :--- | :--- | :--- |
| **Move Up** | <kbd>↑</kbd> or <kbd>W</kbd> | Tap <kbd>↑</kbd> D-Pad / Swipe Up |
| **Move Down** | <kbd>↓</kbd> or <kbd>S</kbd> | Tap <kbd>↓</kbd> D-Pad / Swipe Down |
| **Move Left** | <kbd>←</kbd> or <kbd>A</kbd> | Tap <kbd>←</kbd> D-Pad / Swipe Left |
| **Move Right** | <kbd>→</kbd> or <kbd>D</kbd> | Tap <kbd>→</kbd> D-Pad / Swipe Right |
| **Pause / Resume** | <kbd>Space</kbd> or <kbd>P</kbd> | Tap Pause Button |
| **Restart Game** | <kbd>R</kbd> | Tap Restart Button |
| **Toggle Sound** | <kbd>M</kbd> | Tap Speaker Icon Button |
| **Close Modal** | <kbd>Esc</kbd> | Tap Close Icon / Background |

---

## 🛠️ Architecture & Code Details

- **`SoundEngine`**: Uses pure Web Audio API oscillators (`sine`, `triangle`, `sawtooth`) and exponential volume gain ramps. Audio context automatically activates upon the user's first input.
- **`ParticleManager`**: Updates and renders lightweight particle objects independently at 60 FPS via `requestAnimationFrame`, decoupled from the discrete game logic tick rate.
- **`SnakeGame`**: Implements a state machine (`IDLE`, `PLAYING`, `PAUSED`, `GAMEOVER`), safe food spawning algorithm guaranteeing food never spawns inside the snake's body, and a 2-step FIFO input buffer to ensure crisp, error-free turns.
# snake_game
