// BootScene：用程式繪製所有像素素材
class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }

  create() {
    const pal = { K: 0x5a2d5c, R: 0xff5d73, G: 0x3fbf6f, Y: 0xffd93d, O: 0xff9f43,
      P: 0xff8fc7, B: 0x6c8cff, M: 0x5fe0b0, W: 0xffffff };
    const art = {
      head:  ['.KKKKK..', 'KMMMMMK.', 'KMMWKMMK', 'KPMMMMMK', 'KPMMMMMK', 'KMMWKMMK', 'KMMMMMK.', '.KKKKK..'],
      bodyA: ['.KKKKKK.', 'KMMMMMMK', 'KMWMMMMK', 'KMMMMMMK', 'KMMMMMMK', 'KMMMMMMK', 'KMMMMMMK', '.KKKKKK.'],
      bodyB: ['.KKKKKK.', 'KYYYYYYK', 'KYWYYYYK', 'KYYYYYYK', 'KYYYYYYK', 'KYYYYYYK', 'KYYYYYYK', '.KKKKKK.'],
      apple: ['....GG..', '...K....', '.RRKRRR.', 'RWRRRRRR', 'RRRRRRRR', 'RRRRRRRR', '.RRRRRR.', '..RR.RR.'],
      berry: ['..GGGG..', '.RGGGGR.', 'RWRRYRRR', 'RRYRRRYR', 'RRRRYRRR', '.RYRRRR.', '..RRRR..', '...RR...'],
      orange:['....GG..', '..OOKO..', '.OWOOOO.', 'OWOOOOOO', 'OOOOOOOO', 'OOOOOOOO', '.OOOOOO.', '..OOOO..'],
      grape: ['....GG..', '...K....', '.BB.BB..', 'BWBBWBB.', '.BBBBBB.', '..BWBB..', '..BBBB..', '...BB...'],
      spark: ['WW', 'WW']
    };
    const g = this.make.graphics({ add: false });
    Object.entries(art).forEach(([key, rows]) => {
      g.clear();
      rows.forEach((row, y) => [...row].forEach((c, x) => {
        if (c !== '.') g.fillStyle(pal[c]).fillRect(x * 3, y * 3, 3, 3);
      }));
      g.generateTexture(key, rows[0].length * 3, rows.length * 3);
    });
    g.destroy();
    this.scene.start('MenuScene');
  }
}
