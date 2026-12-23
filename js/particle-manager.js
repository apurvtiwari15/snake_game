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
