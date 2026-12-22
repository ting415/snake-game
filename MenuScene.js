// MenuScene：開始畫面
class MenuScene extends Phaser.Scene {
  constructor() { super('MenuScene'); }

  create() {
    UI.background(this);
    UI.text(this, 240, 130, '果果蛇', 72).setStroke('#ffffff', 12);
    UI.text(this, 240, 200, '像素貪吃蛇', 26);

    // 扭動的小蛇
    ['bodyB', 'bodyA', 'bodyB', 'bodyA', 'head'].forEach((key, i) => {
      const s = this.add.image(150 + i * 46, 280, key).setScale(2);
      this.tweens.add({ targets: s, y: 300, duration: 450, delay: i * 100, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    });
    // 漂浮水果
    [['apple', 70, 130], ['berry', 410, 150], ['orange', 80, 440], ['grape', 405, 430]].forEach(([k, x, y], i) => {
      const f = this.add.image(x, y, k).setScale(2);
      this.tweens.add({ targets: f, y: y - 14, angle: 12, duration: 700 + i * 120, yoyo: true, repeat: -1 });
    });

    UI.button(this, 240, 385, '開始遊戲', 0xffd93d, () => this.startGame());
    UI.text(this, 240, 465, '最高分：' + Store.get(), 22);
    UI.text(this, 240, 510, '方向鍵移動・P 鍵暫停・空白鍵開始', 17);
  }

  startGame() {
    SFX.start();
    this.scene.start('GameScene');
  }

  onCommand(cmd) { if (cmd === 'ok') this.startGame(); }
}
