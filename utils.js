// 共用設定與工具
const CFG = { W: 480, H: 560, TOP: 80, CELL: 24, N: 20 };
const INK = '#5a2d5c';

// 最高分儲存（無法使用 localStorage 時不會當機）
const Store = {
  key: 'fruitSnakeBest',
  get() { try { return Number(localStorage.getItem(this.key)) || 0; } catch (e) { return 0; } },
  set(v) { try { localStorage.setItem(this.key, v); } catch (e) { /* 忽略 */ } }
};

// 用 Web Audio 合成音效，不需音檔
const SFX = {
  ctx: null,
  unlock() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!this.ctx) this.ctx = new AC();
    if (this.ctx.state === 'suspended') this.ctx.resume();
  },
  play(notes) {
    if (!this.ctx) return;
    notes.forEach((freq, i) => {
      const t = this.ctx.currentTime + i * 0.09;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    });
  },
  eat() { this.play([660, 990]); },
  start() { this.play([523, 659, 784]); },
  over() { this.play([392, 294, 196]); }
};

const UI = {
  // 像素格背景
  background(scene) {
    const g = scene.add.graphics();
    g.fillStyle(0xbfe9ff).fillRect(0, 0, CFG.W, CFG.H);
    for (let y = 0; y < CFG.N; y++) {
      for (let x = 0; x < CFG.N; x++) {
        g.fillStyle((x + y) % 2 ? 0xc9f7e3 : 0xdcfcef);
        g.fillRect(x * CFG.CELL, CFG.TOP + y * CFG.CELL, CFG.CELL, CFG.CELL);
      }
    }
  },
  text(scene, x, y, str, size, color = INK) {
    return scene.add.text(x, y, str, {
      fontFamily: '"PingFang TC","Microsoft JhengHei",sans-serif',
      fontSize: size + 'px', fontStyle: 'bold', color, align: 'center', padding: { y: 4 }
    }).setOrigin(0.5);
  },
  // 像素風按鈕
  button(scene, x, y, label, fill, onClick, w = 220, h = 58) {
    const shadow = scene.add.rectangle(x, y + 6, w, h, 0x5a2d5c);
    const box = scene.add.rectangle(x, y, w, h, fill).setStrokeStyle(4, 0x5a2d5c)
      .setInteractive({ useHandCursor: true });
    const text = UI.text(scene, x, y, label, h > 50 ? 24 : 18);
    box.on('pointerover', () => box.setAlpha(0.85));
    box.on('pointerout', () => box.setAlpha(1));
    box.on('pointerdown', () => { SFX.unlock(); onClick(); });
    return [shadow, box, text];
  }
};
