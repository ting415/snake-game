// GameOverScene：結束畫面
class GameOverScene extends Phaser.Scene {
  constructor() { super('GameOverScene'); }

  create(data) {
    UI.background(this);
    this.add.rectangle(240, 280, 380, 420, 0xfff3b0).setStrokeStyle(6, 0x5a2d5c);
    const title = UI.text(this, 240, 130, '遊戲結束', 48);
    this.tweens.add({ targets: title, scale: 1.08, duration: 500, yoyo: true, repeat: -1 });
    UI.text(this, 240, 210, '本次分數：' + data.score, 30);
    UI.text(this, 240, 260, '最高分：' + data.best, 24);
    if (data.isNew) UI.text(this, 240, 302, '★ 新紀錄！★', 24, '#c2185b');
    UI.button(this, 240, 370, '重新開始', 0xff8fc7, () => this.restart());
    UI.button(this, 240, 445, '回到主選單', 0x8fe8c8, () => this.scene.start('MenuScene'));
    // 短暫延遲，避免連按時直接跳過結束畫面
    this.ready = false;
    this.time.delayedCall(400, () => { this.ready = true; });
  }

  restart() {
    SFX.start();
    this.scene.start('GameScene');
  }

  onCommand(cmd) { if (cmd === 'ok' && this.ready) this.restart(); }
}
