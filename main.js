// 遊戲入口：建立 Phaser 並統一處理鍵盤與觸控指令
const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: CFG.W,
  height: CFG.H,
  pixelArt: true,
  backgroundColor: '#bfe9ff',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [BootScene, MenuScene, GameScene, GameOverScene]
});

// 把指令交給目前啟用中的場景
function sendCommand(cmd) {
  SFX.unlock();
  const scene = game.scene.getScenes(true)[0];
  if (scene && scene.onCommand) scene.onCommand(cmd);
}

const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  ' ': 'ok', Enter: 'ok', p: 'pause', P: 'pause', Escape: 'pause' };

window.addEventListener('keydown', (e) => {
  const cmd = KEYS[e.key];
  if (!cmd) return;
  e.preventDefault();
  if (!e.repeat) sendCommand(cmd);
});

document.querySelectorAll('#pad button').forEach((btn) => {
  btn.addEventListener('pointerdown', (e) => { e.preventDefault(); sendCommand(btn.dataset.cmd); });
});
window.addEventListener('pointerdown', () => SFX.unlock());

// 切換分頁時自動暫停
document.addEventListener('visibilitychange', () => {
  const scene = game.scene.getScene('GameScene');
  if (document.hidden && scene.scene.isActive()) scene.setPaused(true);
});
