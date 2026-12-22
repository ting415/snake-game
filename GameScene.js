// GameScene：遊戲主邏輯
const DIRS = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
const FRUITS = ['apple', 'berry', 'orange', 'grape'];

class GameScene extends Phaser.Scene {
  constructor() { super('GameScene'); }

  create() {
    UI.background(this);
    this.snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]; // 第 0 節是蛇頭
    this.dir = DIRS.right;
    this.queue = [];          // 轉向緩衝，避免快速按鍵時漏接
    this.score = 0;
    this.best = Store.get();
    this.elapsed = 0;
    this.started = false;
    this.paused = false;
    this.over = false;

    this.scoreText = UI.text(this, 90, 26, '', 26);
    this.bestText = UI.text(this, 90, 60, '', 17);
    this.speedText = UI.text(this, 240, 42, '', 17);
    UI.button(this, 405, 38, '暫停', 0xff8fc7, () => this.setPaused(!this.paused), 110, 44);

    this.segments = this.add.group();
    this.food = this.add.image(0, 0, 'apple').setDepth(2);
    this.tweens.add({ targets: this.food, scale: 1.2, duration: 350, yoyo: true, repeat: -1 });
    this.sparks = this.add.particles(0, 0, 'spark', {
      speed: { min: 60, max: 200 }, lifespan: 500, scale: { start: 1.5, end: 0 },
      tint: [0xff8fc7, 0xffd93d, 0x6c8cff, 0xffffff], emitting: false
    }).setDepth(3);

    this.hint = UI.text(this, 240, 230, '按方向鍵開始！', 30).setDepth(5).setStroke('#ffffff', 8);
    this.shade = this.add.rectangle(240, 320, 480, 480, 0x5a2d5c, 0.55).setDepth(4).setVisible(false);

    this.placeFood();
    this.drawSnake();
    this.updateHud();
  }

  // 移動間隔（毫秒）：分數越高越快，最低 65
  get delay() { return Math.max(65, 170 - (this.score / 10) * 5); }

  cellX(x) { return x * CFG.CELL + CFG.CELL / 2; }
  cellY(y) { return CFG.TOP + y * CFG.CELL + CFG.CELL / 2; }

  onCommand(cmd) {
    if (this.over) return;
    if (cmd === 'pause') return this.setPaused(!this.paused);
    if (this.paused) { if (cmd === 'ok') this.setPaused(false); return; }
    if (!this.started) { this.started = true; this.hint.setVisible(false); }
    const next = DIRS[cmd];
    if (!next || this.queue.length >= 2) return;
    const last = this.queue[this.queue.length - 1] || this.dir;
    // 忽略相同方向與 180 度迴轉
    if (next.x * last.x + next.y * last.y === 0) this.queue.push(next);
  }

  setPaused(value) {
    if (this.over) return;
    this.paused = value;
    this.shade.setVisible(value);
    this.hint.setText(value ? '暫停中\n按 P 或空白鍵繼續' : '按方向鍵開始！').setVisible(value || !this.started);
    if (value) this.tweens.pauseAll(); else this.tweens.resumeAll();
  }

  update(time, dt) {
    if (!this.started || this.paused || this.over) return;
    this.elapsed += Math.min(dt, 100);
    if (this.elapsed >= this.delay) {
      this.elapsed = 0;
      this.step();
    }
  }

  step() {
    if (this.queue.length) this.dir = this.queue.shift();
    const head = { x: this.snake[0].x + this.dir.x, y: this.snake[0].y + this.dir.y };
    const eat = head.x === this.foodPos.x && head.y === this.foodPos.y;
    // 沒吃到食物時尾巴會移開，所以不算碰撞
    const body = eat ? this.snake : this.snake.slice(0, -1);
    const wall = head.x < 0 || head.y < 0 || head.x >= CFG.N || head.y >= CFG.N;
    if (wall || body.some((s) => s.x === head.x && s.y === head.y)) return this.endGame();

    this.snake.unshift(head);
    if (eat) this.eatFood(); else this.snake.pop();
    this.drawSnake();
    if (eat) this.placeFood();
  }

  eatFood() {
    this.score += 10;
    if (this.score > this.best) { this.best = this.score; Store.set(this.best); this.newBest = true; }
    SFX.eat();
    const x = this.cellX(this.foodPos.x), y = this.cellY(this.foodPos.y);
    this.sparks.explode(18, x, y);
    const pop = UI.text(this, x, y, '+10', 20).setDepth(6).setStroke('#ffffff', 5);
    this.tweens.add({ targets: pop, y: y - 36, alpha: 0, duration: 600, onComplete: () => pop.destroy() });
    this.updateHud();
  }

  placeFood() {
    const free = [];
    for (let x = 0; x < CFG.N; x++) {
      for (let y = 0; y < CFG.N; y++) {
        if (!this.snake.some((s) => s.x === x && s.y === y)) free.push({ x, y });
      }
    }
    if (!free.length) return this.endGame(); // 填滿整個場地
    this.foodPos = Phaser.Utils.Array.GetRandom(free);
    this.food.setTexture(Phaser.Utils.Array.GetRandom(FRUITS))
      .setPosition(this.cellX(this.foodPos.x), this.cellY(this.foodPos.y));
  }

  drawSnake() {
    this.segments.clear(true, true);
    for (let i = this.snake.length - 1; i >= 0; i--) {
      const s = this.snake[i];
      const key = i === 0 ? 'head' : (i % 2 ? 'bodyA' : 'bodyB');
      const img = this.add.image(this.cellX(s.x), this.cellY(s.y), key).setDepth(1);
      if (i === 0) img.setRotation(Math.atan2(this.dir.y, this.dir.x)).setScale(1.15);
      this.segments.add(img);
    }
  }

  updateHud() {
    this.scoreText.setText('分數 ' + this.score);
    this.bestText.setText('最高分 ' + this.best);
    this.speedText.setText('速度 Lv.' + (1 + Math.floor(this.score / 50)));
  }

  endGame() {
    if (this.over) return;
    this.over = true;
    SFX.over();
    this.cameras.main.shake(300, 0.015);
    this.sparks.explode(40, this.cellX(this.snake[0].x), this.cellY(this.snake[0].y));
    const data = { score: this.score, best: this.best, isNew: !!this.newBest };
    this.newBest = false;
    this.time.delayedCall(700, () => this.scene.start('GameOverScene', data));
  }
}
