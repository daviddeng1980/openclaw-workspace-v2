// 克莱尔大钓鱼游戏 - 完整版

// ==================== 游戏数据 ====================
const BAITS = {
  bread: { id: 'bread', name: '面包屑', price: 10, maxStock: 99, emoji: '🍞' },
  worm: { id: 'worm', name: '蚯蚓', price: 30, maxStock: 50, emoji: '🪱' },
  shrimp: { id: 'shrimp', name: '虾仁', price: 80, maxStock: 30, emoji: '🦐' },
  glow: { id: 'glow', name: '发光饵', price: 200, maxStock: 15, emoji: '✨' },
  golden: { id: 'golden', name: '黄金饵', price: 500, maxStock: 5, emoji: '👑' }
};

const RODS = [
  { level: 1, name: '竹竿', maxWeight: 3, slotCount: 1, price: 100, emoji: '🎋' },
  { level: 2, name: '玻璃钢竿', maxWeight: 8, slotCount: 2, price: 400, emoji: '🎣' },
  { level: 3, name: '碳素竿', maxWeight: 15, slotCount: 2, price: 1200, emoji: '🏹' },
  { level: 4, name: '钛合金竿', maxWeight: 30, slotCount: 3, price: 4000, emoji: '⚡' },
  { level: 5, name: '纳米合成竿', maxWeight: 60, slotCount: 4, price: 10000, emoji: '🚀' }
];

const FISHES = {
  trash: { id: 'trash', name: '杂鱼', weightRange: [0.1, 0.5], pricePerKg: 10, emoji: '🐟', prob: 0.25 },
  smallCrucian: { id: 'smallCrucian', name: '小鲫鱼', weightRange: [0.3, 1], pricePerKg: 30, emoji: '🐠', prob: 0.2 },
  bigCrucian: { id: 'bigCrucian', name: '大鲫鱼', weightRange: [1, 2], pricePerKg: 35, emoji: '🐡', prob: 0.15 },
  carp: { id: 'carp', name: '鲤鱼', weightRange: [1, 5], pricePerKg: 50, emoji: '🎏', prob: 0.12 },
  grassCarp: { id: 'grassCarp', name: '草鱼', weightRange: [2, 10], pricePerKg: 40, emoji: '🐋', prob: 0.1 },
  snakehead: { id: 'snakehead', name: '黑鱼', weightRange: [5, 15], pricePerKg: 80, emoji: '🦈', prob: 0.05 },
  glowFish: { id: 'glowFish', name: '夜光鱼', weightRange: [2, 5], pricePerKg: 100, emoji: '🔮', prob: 0.03 },
  goldfish: { id: 'goldfish', name: '金鱼', weightRange: [0.5, 0.5], pricePerKg: 0, emoji: '🌟', prob: 0.02, fixedPrice: 250 },
  smallShark: { id: 'smallShark', name: '小鲨鱼', weightRange: [10, 20], pricePerKg: 80, emoji: '🦈', prob: 0.03 },
  bigShark: { id: 'bigShark', name: '大鲨鱼', weightRange: [20, 50], pricePerKg: 100, emoji: '🦖', prob: 0.02 },
  abyssKing: { id: 'abyssKing', name: '深渊鱼王', weightRange: [50, 100], pricePerKg: 300, emoji: '👑', prob: 0.005 }
};

const SCENES = {
  sakura: { id: 'sakura', name: '樱花小溪', emoji: '🌸', unlock: 0, fish: ['trash', 'smallCrucian', 'grassCarp', 'goldfish'], trashRate: 0.1 },
  moonlight: { id: 'moonlight', name: '月光湖泊', emoji: '🌙', unlock: 2000, fish: ['trash', 'smallCrucian', 'bigCrucian', 'carp', 'grassCarp', 'glowFish', 'goldfish'], trashRate: 0.08 },
  coast: { id: 'coast', name: '蔚蓝海岸', emoji: '🌊', unlock: 8000, fish: ['trash', 'carp', 'snakehead', 'smallShark', 'bigShark', 'goldfish'], trashRate: 0.05 },
  abyss: { id: 'abyss', name: '深渊裂缝', emoji: '🌌', unlock: 20000, fish: ['glowFish', 'bigShark', 'abyssKing', 'goldfish'], trashRate: 0 }
};

const EMOTIONS = {
  waiting: { emoji: '😊', text: '鱼儿快来~' },
  curious: { emoji: '🤔', text: '有动静？' },
  focused: { emoji: '😮', text: '在试探呢...' },
  excited: { emoji: '😲', text: '就是现在！' },
  happy: { emoji: '😆', text: '钓到啦！' },
  sad: { emoji: '😭', text: '呜呜跑掉了...' },
  worried: { emoji: '😰', text: '竿子要断啦！' },
  broken: { emoji: '💔', text: '我的竿子——！' },
  scared: { emoji: '😱', text: '蛇啊啊啊！' },
  star: { emoji: '🤩', text: '是金鱼！发财啦！' },
  cold: { emoji: '🥶', text: '救、救命——！' }
};

// ==================== 游戏状态 ====================
const GameState = {
  money: 300,
  totalEarned: 0,
  currentScene: 'sakura',
  rod: RODS[0],
  baitInventory: { bread: 5, worm: 0, shrimp: 0, glow: 0, golden: 0 },
  unlockedScenes: ['sakura'],
  combo: 0,
  fishCollection: {},
  selectedBaits: ['bread'],
  
  addMoney(amount) {
    this.money += amount;
    if (amount > 0) {
      this.totalEarned += amount;
      this.checkUnlocks();
    }
  },
  
  checkUnlocks() {
    for (const [id, scene] of Object.entries(SCENES)) {
      if (!this.unlockedScenes.includes(id) && this.totalEarned >= scene.unlock) {
        this.unlockedScenes.push(id);
      }
    }
  },
  
  buyBait(baitId) {
    const bait = BAITS[baitId];
    const current = this.baitInventory[baitId] || 0;
    if (this.money >= bait.price && current < bait.maxStock) {
      this.money -= bait.price;
      this.baitInventory[baitId] = current + 1;
      return true;
    }
    return false;
  },
  
  consumeBait(baitId) {
    if (this.baitInventory[baitId] > 0) {
      this.baitInventory[baitId]--;
      return true;
    }
    return false;
  },
  
  upgradeRod() {
    const nextLevel = this.rod.level;
    if (nextLevel >= 5) return false;
    const nextRod = RODS[nextLevel];
    const price = Math.floor(nextRod.price * 0.8);
    if (this.money >= price) {
      this.money -= price;
      this.rod = nextRod;
      return true;
    }
    return false;
  },
  
  switchScene(sceneId) {
    if (this.unlockedScenes.includes(sceneId)) {
      this.currentScene = sceneId;
      return true;
    }
    return false;
  },
  
  addFish(fishId, weight) {
    if (!this.fishCollection[fishId]) {
      this.fishCollection[fishId] = { count: 0, maxWeight: 0 };
    }
    this.fishCollection[fishId].count++;
    if (weight > this.fishCollection[fishId].maxWeight) {
      this.fishCollection[fishId].maxWeight = weight;
    }
  }
};

// ==================== Phaser场景 ====================
class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }
  
  create() {
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor('#FFB6C1');
    
    // 创建克莱尔
    this.createClaire(width / 2, height * 0.35);
    
    // 标题
    const title = this.add.text(width / 2, height * 0.65, '克莱尔大钓鱼', {
      fontSize: '40px', fontFamily: 'Arial', color: '#FFFFFF', stroke: '#FF69B4', strokeThickness: 6
    }).setOrigin(0.5);
    
    this.tweens.add({
      targets: title, scale: { from: 0.8, to: 1.1 }, duration: 800, ease: 'Bounce.easeOut', yoyo: true, repeat: -1
    });
    
    // 开始按钮
    const btn = this.add.container(width / 2, height * 0.85);
    const bg = this.add.rectangle(0, 0, 200, 60, 0xFF69B4).setStrokeStyle(4, 0xFFFFFF);
    const text = this.add.text(0, 0, '开始钓鱼', { fontSize: '28px', color: '#FFFFFF' }).setOrigin(0.5);
    btn.add([bg, text]);
    btn.setSize(200, 60).setInteractive();
    
    this.tweens.add({ targets: bg, alpha: { from: 1, to: 0.7 }, duration: 600, yoyo: true, repeat: -1 });
    
    btn.on('pointerover', () => { bg.setFillStyle(0xFF1493); this.game.canvas.style.cursor = 'pointer'; });
    btn.on('pointerout', () => { bg.setFillStyle(0xFF69B4); this.game.canvas.style.cursor = 'default'; });
    btn.on('pointerdown', () => {
      this.cameras.main.fadeOut(500);
      this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('GameScene'));
    });
    
    this.createBubbles();
  }
  
  createClaire(x, y) {
    const container = this.add.container(x, y);
    container.add([
      this.add.circle(0, 20, 50, 0xFFA07A),
      this.add.circle(0, -30, 40, 0xFFE4E1),
      this.add.triangle(-35, -55, 0, 20, 15, 0, 30, 20, 0xFFA07A),
      this.add.triangle(5, -55, 0, 20, 15, 0, 30, 20, 0xFFA07A),
      this.add.circle(-15, -35, 8, 0x000000),
      this.add.circle(15, -35, 8, 0x000000),
      this.add.circle(-12, -38, 3, 0xFFFFFF),
      this.add.circle(18, -38, 3, 0xFFFFFF),
      this.add.triangle(0, -25, -5, 0, 5, 0, 0, 8, 0xFF69B4),
      this.add.arc(0, -15, 10, 0, 180, false, 0xFF69B4),
      this.add.circle(-25, -20, 8, 0xFFB6C1).setAlpha(0.6),
      this.add.circle(25, -20, 8, 0xFFB6C1).setAlpha(0.6)
    ]);
    this.tweens.add({ targets: container, scaleY: { from: 1, to: 1.02 }, duration: 1500, yoyo: true, repeat: -1 });
  }
  
  createBubbles() {
    for (let i = 0; i < 8; i++) {
      const bubble = this.add.circle(
        Phaser.Math.Between(50, this.scale.width - 50),
        Phaser.Math.Between(this.scale.height - 100, this.scale.height - 20),
        Phaser.Math.Between(5, 15), 0xFFFFFF, 0.3
      );
      this.tweens.add({
        targets: bubble, y: bubble.y - Phaser.Math.Between(100, 200), alpha: 0,
        duration: Phaser.Math.Between(3000, 5000), repeat: -1, delay: Phaser.Math.Between(0, 2000)
      });
    }
  }
}

class GameScene extends Phaser.Scene {
  constructor() { super('GameScene'); }
  
  create() {
    this.createBackground();
    this.createUI();
    this.createFishingArea();
    this.createClaireEmotion();
    this.createActionBar();
    this.updateUI();
  }
  
  createBackground() {
    const scene = SCENES[GameState.currentScene];
    let bgColor = 0x87CEEB;
    if (scene.id === 'moonlight') bgColor = 0x191970;
    if (scene.id === 'coast') bgColor = 0x4682B4;
    if (scene.id === 'abyss') bgColor = 0x4B0082;
    
    this.cameras.main.setBackgroundColor(bgColor);
    
    const water = this.add.rectangle(this.scale.width / 2, this.scale.height * 0.55, this.scale.width, this.scale.height * 0.5, 0x4169E1, 0.6);
    this.tweens.add({ targets: water, scaleY: { from: 1, to: 1.02 }, duration: 2000, yoyo: true, repeat: -1 });
    
    if (scene.id === 'sakura') this.createSakura();
    else if (scene.id === 'moonlight') this.createMoonlight();
    else if (scene.id === 'coast') this.createCoast();
    else if (scene.id === 'abyss') this.createAbyss();
  }
  
  createSakura() {
    for (let i = 0; i < 15; i++) {
      const x = Phaser.Math.Between(0, this.scale.width);
      const petal = this.add.text(x, -20, '🌸', { fontSize: `${Phaser.Math.Between(16, 24)}px` });
      this.tweens.add({
        targets: petal, y: this.scale.height + 20, x: x + Phaser.Math.Between(-100, 100), rotation: Phaser.Math.Between(0, 360),
        duration: Phaser.Math.Between(5000, 8000), repeat: -1, delay: Phaser.Math.Between(0, 5000)
      });
    }
  }
  
  createMoonlight() {
    this.add.circle(100, 80, 40, 0xFFFACD).setAlpha(0.9);
    for (let i = 0; i < 10; i++) {
      const firefly = this.add.circle(Phaser.Math.Between(50, this.scale.width - 50), Phaser.Math.Between(200, this.scale.height - 100), 3, 0xFFFF00);
      this.tweens.add({ targets: firefly, alpha: { from: 0.2, to: 1 }, scale: { from: 0.8, to: 1.2 }, duration: Phaser.Math.Between(1000, 2000), yoyo: true, repeat: -1 });
    }
  }
  
  createCoast() {
    for (let i = 0; i < 3; i++) {
      const seagull = this.add.text(-50, Phaser.Math.Between(50, 150), '🕊️', { fontSize: '32px' });
      this.tweens.add({ targets: seagull, x: this.scale.width + 50, duration: 15000, repeat: -1, delay: i * 5000 });
    }
  }
  
  createAbyss() {
    this.time.addEvent({
      delay: 3000, callback: () => {
        const flash = this.add.rectangle(this.scale.width / 2, this.scale.height / 2, this.scale.width, this.scale.height, 0xFFFFFF, 0.3);
        this.tweens.add({ targets: flash, alpha: 0, duration: 200, onComplete: () => flash.destroy() });
      }, loop: true
    });
  }
  
  createUI() {
    const { width } = this.scale;
    this.add.rectangle(width / 2, 30, width, 60, 0x000000, 0.5);
    
    this.moneyText = this.add.text(15, 15, '', { fontSize: '18px', color: '#FFD700' });
    this.sceneText = this.add.text(width / 2, 15, '', { fontSize: '16px', color: '#FFFFFF' }).setOrigin(0.5, 0);
    this.rodText = this.add.text(width - 15, 15, '', { fontSize: '14px', color: '#87CEEB' }).setOrigin(1, 0);
    this.comboText = this.add.text(15, 42, '', { fontSize: '14px', color: '#FF6347' });
  }
  
  createFishingArea() {
    const { width, height } = this.scale;
    this.add.rectangle(width / 2, height * 0.55, width * 0.9, height * 0.35, 0x000000, 0.1).setStrokeStyle(2, 0xFFFFFF, 0.3);
    
    this.floats = [];
    const slotCount = GameState.rod.slotCount;
    const spacing = width * 0.7 / (slotCount + 1);
    
    for (let i = 0; i < slotCount; i++) {
      const float = this.add.text(width * 0.15 + spacing * (i + 1), height * 0.55, '⚪', { fontSize: '28px' }).setOrigin(0.5).setVisible(false);
      this.floats.push(float);
    }
  }
  
  createClaireEmotion() {
    const { height } = this.scale;
    const container = this.add.container(70, height - 100);
    container.add([this.add.circle(0, 0, 35, 0xFFFFFF).setStrokeStyle(3, 0xFFB6C1)]);
    
    this.emotionText = this.add.text(0, 0, '😊', { fontSize: '42px' }).setOrigin(0.5);
    container.add(this.emotionText);
    
    this.bubble = this.add.container(90, height - 160);
    this.bubble.add([this.add.ellipse(0, 0, 110, 45, 0xFFFFFF).setStrokeStyle(2, 0xFFB6C1)]);
    this.bubbleText = this.add.text(0, 0, '', { fontSize: '12px', color: '#333' }).setOrigin(0.5);
    this.bubble.add(this.bubbleText);
    this.bubble.setVisible(false);
    
    this.tweens.add({ targets: container, scaleY: { from: 0.95, to: 1.05 }, duration: 1000, yoyo: true, repeat: -1 });
  }
  
  createActionBar() {
    const { width, height } = this.scale;
    this.add.rectangle(width / 2, height - 45, width, 90, 0x000000, 0.7);
    
    this.createBtn(width * 0.12, height - 45, '⚙️配置', () => this.openConfig());
    this.createBtn(width * 0.37, height - 45, '🎣钓鱼', () => this.startFishing(), 0x32CD32);
    this.createBtn(width * 0.62, height - 45, '⬆️起钓', () => this.catchFish(), 0xFF6347);
    this.createBtn(width * 0.87, height - 45, '🏪商店', () => this.openShop());
    this.createBtn(width * 0.5, height - 95, '🗺️场景', () => this.openSceneSelect());
  }
  
  createBtn(x, y, text, onClick, color = 0x4169E1) {
    const container = this.add.container(x, y);
    const bg = this.add.rectangle(0, 0, 70, 38, color).setStrokeStyle(2, 0xFFFFFF);
    const label = this.add.text(0, 0, text, { fontSize: '12px', color: '#FFF' }).setOrigin(0.5);
    container.add([bg, label]);
    container.setSize(70, 38).setInteractive();
    
    container.on('pointerover', () => { bg.setFillStyle(color + 0x202020); this.game.canvas.style.cursor = 'pointer'; });
    container.on('pointerout', () => { bg.setFillStyle(color); this.game.canvas.style.cursor = 'default'; });
    container.on('pointerdown', onClick);
  }
  
  updateUI() {
    const scene = SCENES[GameState.currentScene];
    this.moneyText.setText(`💰¥${GameState.money}`);
    this.sceneText.setText(`${scene.emoji}${scene.name}`);
    this.rodText.setText(`${GameState.rod.emoji}${GameState.rod.name}`);
    this.comboText.setText(GameState.combo > 0 ? `🔥${GameState.combo}连击` : '');
  }
  
  setEmotion(emotion) {
    const e = EMOTIONS[emotion];
    this.emotionText.setText(e.emoji);
    this.bubbleText.setText(e.text);
    this.bubble.setVisible(true);
    this.time.delayedCall(2500, () => this.bubble.setVisible(false));
  }
  
  startFishing() {
    if (this.isFishing) return;
    
    const hasBait = GameState.selectedBaits.every(b => GameState.baitInventory[b] > 0);
    if (!hasBait) { this.showMsg('鱼饵不足！'); return; }
    
    this.isFishing = true;
    this.floatStates = GameState.selectedBaits.map(() => ({ state: 'idle', timer: 0, pattern: Math.random() > 0.7 ? 'fast' : 'normal' }));
    
    this.floats.forEach((f, i) => { f.setVisible(true).setText('🔴').setAlpha(0.5).setScale(1); });
    this.setEmotion('waiting');
    this.showMsg('等待浮标变绿...');
    
    this.fishingTimer = this.time.addEvent({
      delay: 100, callback: () => this.updateFishing(), loop: true
    });
  }
  
  updateFishing() {
    let hasBite = false, hasShake = false;
    
    this.floatStates.forEach((fs, i) => {
      fs.timer++;
      const float = this.floats[i];
      
      if (fs.state === 'idle' && fs.timer > (fs.pattern === 'fast' ? 20 : 40)) {
        fs.state = 'shake1'; fs.timer = 0;
      } else if (fs.state === 'shake1' && fs.timer > 15) {
        fs.state = Math.random() > 0.3 ? 'shake2' : 'bite'; fs.timer = 0;
      } else if (fs.state === 'shake2' && fs.timer > 15) {
        fs.state = Math.random() > 0.5 ? 'bite' : 'eaten'; fs.timer = 0;
      }
      
      if (fs.state === 'idle') float.setText('🔴').setAlpha(0.5);
      else if (fs.state === 'shake1') { float.setText('🟡').setAlpha(1); hasShake = true; }
      else if (fs.state === 'shake2') { float.setText('🟡').setAlpha(1); float.y += Math.sin(Date.now() / 50) * 2; hasShake = true; }
      else if (fs.state === 'bite') { float.setText('🟢').setAlpha(1).setScale(1.3); hasBite = true; }
      else if (fs.state === 'eaten') { float.setText('⚫').setAlpha(0.3); }
    });
    
    if (hasBite) this.setEmotion('excited');
    else if (hasShake) this.setEmotion('curious');
  }
  
  catchFish() {
    if (!this.isFishing) { this.showMsg('先点击钓鱼！'); return; }
    
    this.fishingTimer.destroy();
    this.isFishing = false;
    
    const biteIndices = this.floatStates.map((fs, i) => fs.state === 'bite' ? i : -1).filter(i => i >= 0);
    
    if (biteIndices.length === 0) {
      this.setEmotion('sad');
      GameState.combo = 0;
      this.showMsg('时机不对，鱼跑了！');
      this.floats.forEach(f => f.setVisible(false));
      this.updateUI();
      return;
    }
    
    const scene = SCENES[GameState.currentScene];
    const caughtFish = [];
    let totalWeight = 0, earnings = 0;
    
    biteIndices.forEach(idx => {
      const bait = GameState.selectedBaits[idx];
      const fishKeys = scene.fish;
      const fishKey = fishKeys[Math.floor(Math.random() * fishKeys.length)];
      const fish = FISHES[fishKey];
      
      if (fish) {
        const weight = fish.weightRange[0] + Math.random() * (fish.weightRange[1] - fish.weightRange[0]);
        caughtFish.push({ ...fish, weight });
        totalWeight += weight;
        earnings += fish.fixedPrice || Math.floor(weight * fish.pricePerKg);
        GameState.addFish(fishKey, weight);
      }
      
      GameState.consumeBait(bait);
    });
    
    // 检查垃圾
    if (Math.random() < scene.trashRate) {
      earnings -= 20;
    }
    
    // 断竿检查
    const breakChance = GameState.currentScene === 'sakura' ? 0 : 
      totalWeight > GameState.rod.maxWeight * 1.2 ? 0.9 : 
      totalWeight > GameState.rod.maxWeight ? 0.5 : 0;
    
    if (Math.random() < breakChance) {
      this.setEmotion('broken');
      GameState.combo = 0;
      this.showResult('断竿！', `钓到了${caughtFish.map(f => f.name).join('、')}，但竿子断了！`, 0, true);
      this.floats.forEach(f => f.setVisible(false));
      this.updateUI();
      return;
    }
    
    // 连击奖励
    GameState.combo++;
    if (GameState.combo >= 3) earnings = Math.floor(earnings * 1.2);
    if (GameState.combo >= 5) earnings += 100;
    
    GameState.addMoney(earnings);
    
    const hasGoldfish = caughtFish.some(f => f.id === 'goldfish');
    const hasShark = caughtFish.some(f => f.id === 'smallShark' || f.id === 'bigShark');
    const hasAbyssKing = caughtFish.some(f => f.id === 'abyssKing');
    
    if (hasAbyssKing) this.setEmotion('star');
    else if (hasGoldfish) this.setEmotion('star');
    else if (hasShark) this.setEmotion('cold');
    else this.setEmotion('happy');
    
    this.showResult('钓鱼成功！', `钓到: ${caughtFish.map(f => `${f.emoji}${f.name}(${f.weight.toFixed(1)}kg)`).join('\n')}`, earnings);
    this.floats.forEach(f => f.setVisible(false));
    this.updateUI();
  }
  
  showResult(title, content, earnings, isBad = false) {
    const { width, height } = this.scale;
    const container = this.add.container(width / 2, height / 2);
    
    const bg = this.add.rectangle(0, 0, 280, 180, 0x000000, 0.95).setStrokeStyle(3, isBad ? 0xFF0000 : 0xFFD700);
    const titleText = this.add.text(0, -60, title, { fontSize: '22px', color: isBad ? '#FF0000' : '#32CD32' }).setOrigin(0.5);
    const contentText = this.add.text(0, -10, content, { fontSize: '13px', color: '#FFF', align: 'center' }).setOrigin(0.5);
    const earnText = this.add.text(0, 45, earnings > 0 ? `获得 ¥${earnings}` : '', { fontSize: '16px', color: '#FFD700' }).setOrigin(0.5);
    const closeBtn = this.add.text(0, 65, '确定', { fontSize: '14px', color: '#FFF', backgroundColor: '#4169E1', padding: { x: 15, y: 5 } }).setOrigin(0.5).setInteractive();
    
    closeBtn.on('pointerdown', () => container.destroy());
    container.add([bg, titleText, contentText, earnText, closeBtn]);
  }
  
  showMsg(text) {
    const { width, height } = this.scale;
    const msg = this.add.text(width / 2, height * 0.3, text, { fontSize: '16px', color: '#FFF', backgroundColor: '#000', padding: { x: 12, y: 6 } }).setOrigin(0.5);
    this.tweens.add({ targets: msg, alpha: 0, y: height * 0.25, duration: 2000, onComplete: () => msg.destroy() });
  }
  
  openShop() {
    if (this.shopPanel) { this.shopPanel.destroy(); this.shopPanel = null; return; }
    
    const { width, height } = this.scale;
    const container = this.add.container(width / 2, height / 2);
    this.shopPanel = container;
    
    container.add([this.add.rectangle(0, 0, 320, 380, 0x000000, 0.95).setStrokeStyle(3, 0xFFD700)]);
    container.add([this.add.text(0, -165, '🏪 商店', { fontSize: '24px', color: '#FFD700' }).setOrigin(0.5)]);
    
    let y = -120;
    Object.entries(BAITS).forEach(([id, bait]) => {
      const stock = GameState.baitInventory[id] || 0;
      container.add([this.add.rectangle(0, y, 300, 48, 0x333333)]);
      container.add([this.add.text(-130, y, bait.emoji, { fontSize: '22px' }).setOrigin(0, 0.5)]);
      container.add([this.add.text(-90, y, bait.name, { fontSize: '13px', color: '#FFF' }).setOrigin(0, 0.5)]);
      container.add([this.add.text(-20, y, `¥${bait.price}`, { fontSize: '13px', color: '#FFD700' }).setOrigin(0, 0.5)]);
      container.add([this.add.text(50, y, `库存:${stock}`, { fontSize: '11px', color: '#87CEEB' }).setOrigin(0, 0.5)]);
      
      const buyBtn = this.add.text(120, y, '购买', { fontSize: '12px', color: '#FFF', backgroundColor: '#32CD32', padding: { x: 8, y: 4 } }).setOrigin(0.5).setInteractive();
      buyBtn.on('pointerdown', () => {
        if (GameState.buyBait(id)) {
          this.showMsg(`购买${bait.name}成功！`);
          this.shopPanel.destroy();
          this.shopPanel = null;
          this.openShop();
          this.updateUI();
        } else {
          this.showMsg('金钱不足或库存已满！');
        }
      });
      container.add([buyBtn]);
      y += 55;
    });
    
    // 升级钓竿
    if (GameState.rod.level < 5) {
      const nextRod = RODS[GameState.rod.level];
      const upgradePrice = Math.floor(nextRod.price * 0.8);
      container.add([this.add.rectangle(0, y, 300, 48, 0x333333)]);
      container.add([this.add.text(-130, y, nextRod.emoji, { fontSize: '22px' }).setOrigin(0, 0.5)]);
      container.add([this.add.text(-90, y, nextRod.name, { fontSize: '13px', color: '#FFF' }).setOrigin(0, 0.5)]);
      container.add([this.add.text(-20, y, `¥${upgradePrice}`, { fontSize: '13px', color: '#FFD700' }).setOrigin(0, 0.5)]);
      
      const upgradeBtn = this.add.text(120, y, '升级', { fontSize: '12px', color: '#FFF', backgroundColor: '#FF6347', padding: { x: 8, y: 4 } }).setOrigin(0.5).setInteractive();
      upgradeBtn.on('pointerdown', () => {
        if (GameState.upgradeRod()) {
          this.showMsg('升级成功！');
          this.shopPanel.destroy();
          this.shopPanel = null;
          this.scene.restart();
        } else {
          this.showMsg('金钱不足！');
        }
      });
      container.add([upgradeBtn]);
    }
    
    const closeBtn = this.add.text(0, 165, '关闭', { fontSize: '16px', color: '#FFF', backgroundColor: '#FF6347', padding: { x: 25, y: 8 } }).setOrigin(0.5).setInteractive();
    closeBtn.on('pointerdown', () => { container.destroy(); this.shopPanel = null; });
    container.add([closeBtn]);
  }
  
  openConfig() {
    if (this.configPanel) { this.configPanel.destroy(); this.configPanel = null; return; }
    
    const { width, height } = this.scale;
    const container = this.add.container(width / 2, height / 2);
    this.configPanel = container;
    
    container.add([this.add.rectangle(0, 0, 320, 280, 0x000000, 0.95).setStrokeStyle(3, 0x87CEEB)]);
    container.add([this.add.text(0, -120, '⚙️ 配置鱼饵', { fontSize: '22px', color: '#87CEEB' }).setOrigin(0.5)]);
    container.add([this.add.text(0, -90, `钓竿: ${GameState.rod.name} (${GameState.rod.slotCount}槽位)`, { fontSize: '13px', color: '#FFF' }).setOrigin(0.5)]);
    
    let y = -55;
    Object.entries(GameState.baitInventory).forEach(([id, count]) => {
      if (count > 0) {
        const bait = BAITS[id];
        container.add([this.add.rectangle(0, y, 280, 40, 0x333333)]);
        container.add([this.add.text(-110, y, bait.emoji, { fontSize: '22px' }).setOrigin(0, 0.5)]);
        container.add([this.add.text(-70, y, `${bait.name} x${count}`, { fontSize: '13px', color: '#FFF' }).setOrigin(0, 0.5)]);
        
        const isSelected = GameState.selectedBaits.includes(id);
        const selectBtn = this.add.text(80, y, isSelected ? '已选' : '选择', { fontSize: '12px', color: '#FFF', backgroundColor: isSelected ? '#32CD32' : '#4169E1', padding: { x: 12, y: 4 } }).setOrigin(0.5).setInteractive();
        
        selectBtn.on('pointerdown', () => {
          if (isSelected) {
            GameState.selectedBaits = GameState.selectedBaits.filter(b => b !== id);
          } else if (GameState.selectedBaits.length < GameState.rod.slotCount) {
            GameState.selectedBaits.push(id);
          }
          this.configPanel.destroy();
          this.configPanel = null;
          this.openConfig();
        });
        container.add([selectBtn]);
        y += 48;
      }
    });
    
    container.add([this.add.text(0, 70, `当前: ${GameState.selectedBaits.map(b => BAITS[b].emoji).join(' ')}`, { fontSize: '13px', color: '#FFD700' }).setOrigin(0.5)]);
    
    const closeBtn = this.add.text(0, 110, '确定', { fontSize: '16px', color: '#FFF', backgroundColor: '#32CD32', padding: { x: 25, y: 8 } }).setOrigin(0.5).setInteractive();
    closeBtn.on('pointerdown', () => { container.destroy(); this.configPanel = null; });
    container.add([closeBtn]);
  }
  
  openSceneSelect() {
    const { width, height } = this.scale;
    const container = this.add.container(width / 2, height / 2);
    
    container.add([this.add.rectangle(0, 0, 320, 280, 0x000000, 0.95).setStrokeStyle(3, 0xFFD700)]);
    container.add([this.add.text(0, -120, '🗺️ 选择场景', { fontSize: '22px', color: '#FFD700' }).setOrigin(0.5)]);
    
    let y = -75;
    Object.entries(SCENES).forEach(([id, scene]) => {
      const isUnlocked = GameState.unlockedScenes.includes(id);
      const isCurrent = GameState.currentScene === id;
      
      container.add([this.add.rectangle(0, y, 300, 45, isCurrent ? 0x4169E1 : 0x333333)]);
      container.add([this.add.text(-130, y, scene.emoji, { fontSize: '22px' }).setOrigin(0, 0.5)]);
      container.add([this.add.text(-90, y, scene.name, { fontSize: '15px', color: isUnlocked ? '#FFF' : '#888' }).setOrigin(0, 0.5)]);
      container.add([this.add.text(80, y, isCurrent ? '当前' : (isUnlocked ? '选择' : `需¥${scene.unlock}`), { fontSize: '11px', color: isUnlocked ? '#32CD32' : '#FF6347' }).setOrigin(0.5)]);
      
      if (isUnlocked && !isCurrent) {
        const btn = this.add.rectangle(0, y, 300, 45, 0x000000, 0.01).setInteractive();
        btn.on('pointerdown', () => {
          GameState.switchScene(id);
          container.destroy();
          this.scene.restart();
        });
        container.add([btn]);
      }
      y += 52;
    });
    
    const closeBtn = this.add.text(0, 115, '关闭', { fontSize: '16px', color: '#FFF', backgroundColor: '#FF6347', padding: { x: 25, y: 8 } }).setOrigin(0.5).setInteractive();
    closeBtn.on('pointerdown', () => container.destroy());
    container.add([closeBtn]);
  }
}

// ==================== 启动游戏 ====================
const config = {
  type: Phaser.AUTO,
  width: 380,
  height: 650,
  parent: 'game-container',
  backgroundColor: '#FFB6C1',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [BootScene, GameScene]
};

new Phaser.Game(config);
