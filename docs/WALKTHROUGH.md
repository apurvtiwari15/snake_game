# Walkthrough - APURV: Classic Arcade Reimagined

We have built a complete, futuristic, and polished **Apurv Game web application** from scratch using **Vanilla HTML5, CSS3, and JavaScript**.

---

## 🎨 Visual Aesthetics & Layout

- **Cyberpunk / Minimal SaaS UI**: Deep dark background (`#060913`) paired with ambient neon radial glows, high-tech grid textures, and glassmorphic panels (`backdrop-filter: blur(16px)`).
- **High-DPI 2D Canvas**: Dynamically adapts to Retina / 4K displays with zero blurriness.
- **Dynamic Entities**:
  - Snake head with custom gradient, luminous eyes tracking movement direction, and smooth rounded body segments with emerald-to-cyan gradient interpolation.
  - Pulsing multi-layered food orbs with outer neon auras and specular reflections.
  - Special golden bonus food with real-time countdown timer ring.
- **60 FPS Particle FX**:
  - Radial particle burst on eating food.
  - Level-up celebratory ring explosion.
  - Cyber disintegration shatter on collision / game over.
  - Floating `+10` / `+30 BONUS!` popup notifications.

---

## 🕹️ Core Systems & Features

1. **Input Queue Buffer**:
   - Implements a FIFO queue so rapid directional turns (e.g. `Down` $\rightarrow$ `Right` within 50ms) are executed in order without accidental 180° self-collisions.
2. **Audio Synth Engine (Web Audio API)**:
   - 100% self-contained synthesized sounds (food collection, bonus chime, level-up arpeggios, game-over thud, and button blips).
   - Instant loading with zero external audio file latency.
   - Master mute toggle with persistent state in `localStorage`.
3. **Responsive Controls & Mobile D-Pad**:
   - Desktop: `Arrow Keys` / `WASD`, `Space` / `P` to pause, `R` to restart, `M` to mute.
   - Mobile: High-tech glassmorphic virtual D-Pad + Touch swipe gestures on the canvas.
4. **State Transitions & Overlays**:
   - Start Screen with difficulty selector (Casual, Normal, Expert).
   - Pause Screen displaying current game stats with instant resume.
   - Game Over Screen with detailed score breakdown, high score indicator, and **"✨ NEW HIGH SCORE!"** badge.
   - Help Guide modal with objective and rules.
5. **Persistent High Scores**:
   - Auto-saved across browser sessions via `localStorage`.

---

## 📁 Project Structure

```
snake_game/
├── index.html               # Semantic HTML5 markup, overlays, HUD, and modal
├── css/
│   └── style.css            # Cyber theme tokens, glassmorphism, responsive styles
├── js/
│   ├── config.js            # Grid, speed, scoring, state & direction constants
│   ├── sound-engine.js      # Self-contained Web Audio API synthesizer
│   ├── particle-manager.js  # 60 FPS particle & floating text FX system
│   ├── snake-game.js        # Core SnakeGame loop, input queue & rendering engine
│   └── main.js              # Application bootstrap
├── docs/
│   └── WALKTHROUGH.md       # Project walkthrough & architecture notes
├── .gitignore
└── README.md                # Full project documentation & instructions
```

---

## 🚀 Running the Game Locally

You can run the application directly in your browser:

```bash
# Option 1: Using Python 3 HTTP Server
python3 -m http.server 8080

# Option 2: Using Node.js npx serve
npx serve .
```

Then visit [http://localhost:8080](http://localhost:8080) in your browser.

