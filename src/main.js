// Hardhat Valley - entry point.
import * as THREE from 'three';
import { Game } from './game/game.js';
import { t } from './core/i18n.js';

const container = document.getElementById('game');
const game = new Game(container);
window.__game = game;
game.boot().catch((e) => {
  console.error(e);
  if (window.__noWebGL) return;
  const el = document.getElementById('boot-error');
  if (el) {
    el.style.display = 'block';
    el.textContent = t('Something went wrong while starting the game:') + ' ' + (e && e.message ? e.message : e);
  }
});
void THREE;
