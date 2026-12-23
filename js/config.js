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
