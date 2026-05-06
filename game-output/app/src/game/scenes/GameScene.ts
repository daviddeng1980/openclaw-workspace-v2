import Phaser from 'phaser';
import { FishingSystem } from '../systems/FishingSystem';
import { gameState } from '../systems/GameState';
import { BAITS, SCENES } from '../data/gameData';
import type { BaitType } from '../data/types';

// 主游戏场景
export class GameScene extends Phaser.Scene {
  private fishingSystem: FishingSystem;
  private gameState: typeof gameState;
  
  // UI元素
  private moneyText!: Phaser.GameObjects.Text;
  private sceneText!: Phaser.GameObjects.Text;
  private rodText!: Phaser.GameObjects.Text;
  private comboText!: Phaser.GameObjects.Text;
  private emotionSprite!: Phaser.GameObjects.Text;
  private emotionBubble!: Phaser.GameObjects.Container;
  private floatSprites: Phaser.GameObjects.Text[] = [];
  
  // 游戏状态
  private selectedBaits: BaitType[] = ['bread'];
  private resultContainer: Phaser.GameObjects.Container | null = null;
  private shopContainer: Phaser.GameObjects.Container | null = null;
  private configContainer: Phaser.GameObjects.Container | null = null;

  constructor() {
    super({ key: 'GameScene' });
    this.gameState = gameState;
    this.fishingSystem = new FishingSystem(
      () => {},
      () => {}
    );
  }

  create(): void {
    // 创建场景背景
    this.createBackground();

    // 创建UI
    this.createUI();

    // 创建钓鱼区域
    this.createFishingArea();

    // 创建克莱尔表情
    this.createClaireEmotion();

    // 创建底部操作栏
    this.createActionBar();

    // 订阅游戏状态变化
    this.gameState.subscribe((state) => {
      this.updateUI(state);
    });

    // 启动游戏循环
    this.time.addEvent({
      delay: 100,
      callback: () => {
        if (this.fishingSystem.isActive()) {
          this.fishingSystem.update(100);
          this.updateFloats();
        }
      },
      loop: true
    });
  }

  private createBackground(): void {
    const state = this.gameState.getState();
    const scene = SCENES[state.currentScene];
    
    // 根据场景设置背景色
    let bgColor = 0x87CEEB; // 默认天蓝
    if (scene.id === 'moonlight') bgColor = 0x191970;
    if (scene.id === 'coast') bgColor = 0x4682B4;
    if (scene.id === 'abyss') bgColor = 0x4B0082;
    
    this.cameras.main.setBackgroundColor(bgColor);

    // 创建水面
    const water = this.add.rectangle(
      this.scale.width / 2,
      this.scale.height * 0.55,
      this.scale.width,
      this.scale.height * 0.5,
      0x4169E1,
      0.6
    );

    // 水面波纹动画
    this.tweens.add({
      targets: water,
      scaleY: { from: 1, to: 1.02 },
      duration: 2000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // 场景装饰
    if (scene.id === 'sakura') {
      this.createSakuraEffect();
    } else if (scene.id === 'moonlight') {
      this.createMoonlightEffect();
    } else if (scene.id === 'coast') {
      this.createCoastEffect();
    } else if (scene.id === 'abyss') {
      this.createAbyssEffect();
    }
  }

  private createSakuraEffect(): void {
    // 樱花飘落效果
    for (let i = 0; i < 15; i++) {
      const x = Phaser.Math.Between(0, this.scale.width);
      const petal = this.add.text(x, -20, '🌸', {
        fontSize: `${Phaser.Math.Between(16, 24)}px`
      });
      
      this.tweens.add({
        targets: petal,
        y: this.scale.height + 20,
        x: x + Phaser.Math.Between(-100, 100),
        rotation: Phaser.Math.Between(0, 360),
        duration: Phaser.Math.Between(5000, 8000),
        repeat: -1,
        delay: Phaser.Math.Between(0, 5000),
        ease: 'Sine.easeInOut'
      });
    }
  }

  private createMoonlightEffect(): void {
    // 月亮
    const moon = this.add.circle(100, 80, 40, 0xFFFACD);
    moon.setAlpha(0.9);
    
    // 萤火虫
    for (let i = 0; i < 10; i++) {
      const firefly = this.add.circle(
        Phaser.Math.Between(50, this.scale.width - 50),
        Phaser.Math.Between(200, this.scale.height - 100),
        3,
        0xFFFF00
      );
      
      this.tweens.add({
        targets: firefly,
        alpha: { from: 0.2, to: 1 },
        scale: { from: 0.8, to: 1.2 },
        duration: Phaser.Math.Between(1000, 2000),
        yoyo: true,
        repeat: -1,
        delay: Phaser.Math.Between(0, 1000)
      });
    }
  }

  private createCoastEffect(): void {
    // 海鸥
    for (let i = 0; i < 3; i++) {
      const seagull = this.add.text(-50, Phaser.Math.Between(50, 150), '🕊️', {
        fontSize: '32px'
      });
      
      this.tweens.add({
        targets: seagull,
        x: this.scale.width + 50,
        duration: 15000,
        repeat: -1,
        delay: i * 5000,
        ease: 'Linear'
      });
    }

    // 波浪
    for (let i = 0; i < 5; i++) {
      const wave = this.add.text(
        Phaser.Math.Between(0, this.scale.width),
        this.scale.height * 0.5,
        '〰️',
        { fontSize: '40px' }
      );
      
      this.tweens.add({
        targets: wave,
        x: '+=100',
        duration: 3000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }
  }

  private createAbyssEffect(): void {
    // 闪电效果
    this.time.addEvent({
      delay: 3000,
      callback: () => {
        const flash = this.add.rectangle(
          this.scale.width / 2,
          this.scale.height / 2,
          this.scale.width,
          this.scale.height,
          0xFFFFFF,
          0.3
        );
        
        this.tweens.add({
          targets: flash,
          alpha: 0,
          duration: 200,
          onComplete: () => flash.destroy()
        });
      },
      loop: true
    });

    // 神秘石碑
    const stone = this.add.rectangle(
      this.scale.width * 0.8,
      this.scale.height * 0.4,
      60,
      100,
      0x2F2F2F
    );
    stone.setRotation(0.1);
  }

  private createUI(): void {
    const { width } = this.scale;
    const state = this.gameState.getState();

    // 顶部状态栏背景
    this.add.rectangle(width / 2, 30, width, 60, 0x000000, 0.5);

    // 资金显示
    this.moneyText = this.add.text(20, 15, `💰 ¥${state.money}`, {
      fontSize: '20px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFD700'
    });

    // 场景显示
    const scene = SCENES[state.currentScene];
    this.sceneText = this.add.text(width / 2, 15, `${scene.emoji} ${scene.name}`, {
      fontSize: '18px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFFFFF'
    });
    this.sceneText.setOrigin(0.5, 0);

    // 钓竿显示
    this.rodText = this.add.text(width - 20, 15, `${state.rod.emoji} ${state.rod.name}`, {
      fontSize: '16px',
      fontFamily: 'Arial, sans-serif',
      color: '#87CEEB'
    });
    this.rodText.setOrigin(1, 0);

    // 连击显示
    this.comboText = this.add.text(20, 45, '', {
      fontSize: '16px',
      fontFamily: 'Arial, sans-serif',
      color: '#FF6347'
    });
  }

  private createFishingArea(): void {
    const { width, height } = this.scale;

    // 钓鱼区域提示
    const fishingArea = this.add.rectangle(
      width / 2,
      height * 0.55,
      width * 0.8,
      height * 0.3,
      0x000000,
      0.1
    );
    fishingArea.setStrokeStyle(2, 0xFFFFFF, 0.3);

    // 初始化浮标位置
    const state = this.gameState.getState();
    const slotCount = state.rod.slotCount;
    const spacing = width * 0.6 / (slotCount + 1);

    for (let i = 0; i < slotCount; i++) {
      const x = width * 0.2 + spacing * (i + 1);
      const y = height * 0.55;

      // 浮标
      const float = this.add.text(x, y, '🔴', {
        fontSize: '24px'
      });
      float.setOrigin(0.5);
      float.setVisible(false);
      this.floatSprites.push(float);
    }
  }

  private createClaireEmotion(): void {
    const { height } = this.scale;

    // 表情容器
    const emotionContainer = this.add.container(80, height - 120);

    // 表情背景
    const bg = this.add.circle(0, 0, 40, 0xFFFFFF);
    bg.setStrokeStyle(3, 0xFFB6C1);

    // 表情
    this.emotionSprite = this.add.text(0, 0, '😊', {
      fontSize: '48px'
    });
    this.emotionSprite.setOrigin(0.5);

    emotionContainer.add([bg, this.emotionSprite]);

    // 语音气泡
    this.emotionBubble = this.add.container(100, height - 180);
    const bubbleBg = this.add.ellipse(0, 0, 120, 50, 0xFFFFFF);
    bubbleBg.setStrokeStyle(2, 0xFFB6C1);
    const bubbleText = this.add.text(0, 0, '', {
      fontSize: '14px',
      fontFamily: 'Arial, sans-serif',
      color: '#333333'
    });
    bubbleText.setOrigin(0.5);
    this.emotionBubble.add([bubbleBg, bubbleText]);
    this.emotionBubble.setVisible(false);

    // 表情动画
    this.tweens.add({
      targets: emotionContainer,
      scaleY: { from: 0.95, to: 1.05 },
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }

  private createActionBar(): void {
    const { width, height } = this.scale;

    // 底部操作栏背景
    this.add.rectangle(width / 2, height - 50, width, 100, 0x000000, 0.7);

    // 配置按钮
    this.createButton(width * 0.15, height - 50, '⚙️ 配置', () => {
      this.openConfig();
    });

    // 钓鱼按钮
    this.createButton(width * 0.4, height - 50, '🎣 钓鱼', () => {
      this.startFishing();
    }, 0x32CD32);

    // 起钓按钮
    this.createButton(width * 0.65, height - 50, '⬆️ 起钓', () => {
      this.catchFish();
    }, 0xFF6347);

    // 商店按钮
    this.createButton(width * 0.88, height - 50, '🏪 商店', () => {
      this.openShop();
    });

    // 场景切换按钮
    this.createButton(width * 0.5, height - 100, '🗺️ 切换场景', () => {
      this.openSceneSelect();
    });
  }

  private createButton(
    x: number, 
    y: number, 
    text: string, 
    onClick: () => void,
    color: number = 0x4169E1
  ): void {
    const container = this.add.container(x, y);
    
    const bg = this.add.rectangle(0, 0, 80, 40, color);
    bg.setStrokeStyle(2, 0xFFFFFF);
    
    const label = this.add.text(0, 0, text, {
      fontSize: '14px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFFFFF'
    });
    label.setOrigin(0.5);
    
    container.add([bg, label]);
    container.setSize(80, 40);
    container.setInteractive();

    container.on('pointerover', () => {
      bg.setFillStyle(color + 0x202020);
      this.game.canvas.style.cursor = 'pointer';
    });

    container.on('pointerout', () => {
      bg.setFillStyle(color);
      this.game.canvas.style.cursor = 'default';
    });

    container.on('pointerdown', onClick);
  }

  private updateUI(state: any): void {
    this.moneyText.setText(`💰 ¥${state.money}`);
    
    const scene = SCENES[state.currentScene];
    this.sceneText.setText(`${scene.emoji} ${scene.name}`);
    
    this.rodText.setText(`${state.rod.emoji} ${state.rod.name}`);

    if (state.combo > 0) {
      this.comboText.setText(`🔥 ${state.combo}连击!`);
    } else {
      this.comboText.setText('');
    }
  }

  private updateFloats(): void {
    const states = this.fishingSystem.getFloatStates();
    
    states.forEach((state, index) => {
      const float = this.floatSprites[index];
      if (!float) return;

      float.setVisible(true);

      switch (state) {
        case 'idle':
          float.setText('🔴');
          float.setAlpha(0.5);
          break;
        case 'shake1':
          float.setText('🟡');
          float.setAlpha(1);
          float.y += Math.sin(Date.now() / 100) * 2;
          break;
        case 'shake2':
          float.setText('🟡');
          float.setAlpha(1);
          float.y += Math.sin(Date.now() / 50) * 3;
          break;
        case 'bite':
          float.setText('🟢');
          float.setAlpha(1);
          float.setScale(1.3);
          break;
        case 'eaten':
          float.setText('⚫');
          float.setAlpha(0.3);
          break;
      }
    });
  }

  private startFishing(): void {
    if (this.fishingSystem.isActive()) return;

    // 检查是否有鱼饵
    const state = this.gameState.getState();
    const hasBait = this.selectedBaits.every(bait => state.baitInventory[bait] > 0);
    
    if (!hasBait) {
      this.showMessage('鱼饵不足，请去商店购买！');
      return;
    }

    // 重置浮标
    this.floatSprites.forEach(float => {
      float.setVisible(false);
      float.setScale(1);
    });

    // 开始钓鱼
    this.fishingSystem.startFishing(this.selectedBaits);
    this.showMessage('钓鱼开始！等待浮标变绿...');
  }

  private catchFish(): void {
    if (!this.fishingSystem.isActive()) {
      this.showMessage('还没有开始钓鱼！');
      return;
    }

    const result = this.fishingSystem.catch();
    this.showResult(result);
  }

  private showResult(result: any): void {
    if (this.resultContainer) {
      this.resultContainer.destroy();
    }

    const { width, height } = this.scale;
    this.resultContainer = this.add.container(width / 2, height / 2);

    const bg = this.add.rectangle(0, 0, 300, 200, 0x000000, 0.9);
    bg.setStrokeStyle(3, 0xFFD700);

    let title = '';
    let color = '#FFFFFF';
    let content = '';

    switch (result.result) {
      case 'success':
        title = '🎉 钓鱼成功！';
        color = '#32CD32';
        content = `获得: ¥${result.earnings}\n`;
        if (result.fishes) {
          content += result.fishes.map((f: any) => `${f.emoji} ${f.name}`).join('\n');
        }
        break;
      case 'broken':
        title = '💔 竿子断了！';
        color = '#FF0000';
        content = '需要购买新钓竿';
        break;
      case 'empty':
        title = '😢 没钓到';
        color = '#808080';
        content = result.message || '时机不对';
        break;
    }

    const titleText = this.add.text(0, -60, title, {
      fontSize: '24px',
      fontFamily: 'Arial, sans-serif',
      color: color
    });
    titleText.setOrigin(0.5);

    const contentText = this.add.text(0, 0, content, {
      fontSize: '16px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFFFFF',
      align: 'center'
    });
    contentText.setOrigin(0.5);

    const closeBtn = this.add.text(0, 70, '确定', {
      fontSize: '18px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFD700',
      backgroundColor: '#4169E1',
      padding: { x: 20, y: 10 }
    });
    closeBtn.setOrigin(0.5);
    closeBtn.setInteractive();
    closeBtn.on('pointerdown', () => {
      if (this.resultContainer) {
        this.resultContainer.destroy();
        this.resultContainer = null;
      }
    });

    this.resultContainer.add([bg, titleText, contentText, closeBtn]);

    // 重置浮标
    this.floatSprites.forEach(float => {
      float.setVisible(false);
      float.setScale(1);
    });
  }

  private showMessage(text: string): void {
    const { width, height } = this.scale;
    
    const message = this.add.text(width / 2, height * 0.3, text, {
      fontSize: '18px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFFFFF',
      backgroundColor: '#000000',
      padding: { x: 15, y: 8 }
    });
    message.setOrigin(0.5);

    this.tweens.add({
      targets: message,
      alpha: 0,
      y: height * 0.25,
      duration: 2000,
      onComplete: () => message.destroy()
    });
  }

  private openShop(): void {
    // 简化版商店 - 直接购买鱼饵
    const state = this.gameState.getState();
    
    if (this.shopContainer) {
      this.shopContainer.destroy();
      this.shopContainer = null;
      return;
    }

    const { width, height } = this.scale;
    this.shopContainer = this.add.container(width / 2, height / 2);

    const bg = this.add.rectangle(0, 0, 350, 400, 0x000000, 0.95);
    bg.setStrokeStyle(3, 0xFFD700);

    const title = this.add.text(0, -170, '🏪 商店', {
      fontSize: '28px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFD700'
    });
    title.setOrigin(0.5);

    this.shopContainer.add([bg, title]);

    // 鱼饵列表
    let yOffset = -120;
    Object.entries(BAITS).forEach(([id, bait]) => {
      const currentStock = state.baitInventory[id as BaitType] || 0;
      
      const itemBg = this.add.rectangle(0, yOffset, 320, 50, 0x333333);
      
      const emoji = this.add.text(-140, yOffset, bait.emoji, {
        fontSize: '24px'
      });
      emoji.setOrigin(0, 0.5);

      const name = this.add.text(-100, yOffset, `${bait.name}`, {
        fontSize: '14px',
        fontFamily: 'Arial, sans-serif',
        color: '#FFFFFF'
      });
      name.setOrigin(0, 0.5);

      const price = this.add.text(-20, yOffset, `¥${bait.price}`, {
        fontSize: '14px',
        fontFamily: 'Arial, sans-serif',
        color: '#FFD700'
      });
      price.setOrigin(0, 0.5);

      const stock = this.add.text(50, yOffset, `库存:${currentStock}`, {
        fontSize: '12px',
        fontFamily: 'Arial, sans-serif',
        color: '#87CEEB'
      });
      stock.setOrigin(0, 0.5);

      const buyBtn = this.add.text(130, yOffset, '购买', {
        fontSize: '14px',
        fontFamily: 'Arial, sans-serif',
        color: '#FFFFFF',
        backgroundColor: '#32CD32',
        padding: { x: 10, y: 5 }
      });
      buyBtn.setOrigin(0.5);
      buyBtn.setInteractive();
      buyBtn.on('pointerdown', () => {
        if (this.gameState.buyBait(id as BaitType)) {
          this.showMessage(`购买了 ${bait.name}`);
          if (this.shopContainer) {
            this.shopContainer.destroy();
            this.shopContainer = null;
          }
          this.openShop();
        } else {
          this.showMessage('金钱不足或库存已满！');
        }
      });

      if (this.shopContainer) {
        this.shopContainer.add([itemBg, emoji, name, price, stock, buyBtn]);
      }
      yOffset += 60;
    });

    // 关闭按钮
    const closeBtn = this.add.text(0, 160, '关闭', {
      fontSize: '18px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFFFFF',
      backgroundColor: '#FF6347',
      padding: { x: 30, y: 10 }
    });
    closeBtn.setOrigin(0.5);
    closeBtn.setInteractive();
    closeBtn.on('pointerdown', () => {
      if (this.shopContainer) {
        this.shopContainer.destroy();
        this.shopContainer = null;
      }
    });

    this.shopContainer.add(closeBtn);
  }

  private openConfig(): void {
    const state = this.gameState.getState();
    
    if (this.configContainer) {
      this.configContainer.destroy();
      this.configContainer = null;
      return;
    }

    const { width, height } = this.scale;
    this.configContainer = this.add.container(width / 2, height / 2);

    const bg = this.add.rectangle(0, 0, 350, 300, 0x000000, 0.95);
    bg.setStrokeStyle(3, 0x87CEEB);

    const title = this.add.text(0, -120, '⚙️ 配置鱼饵', {
      fontSize: '24px',
      fontFamily: 'Arial, sans-serif',
      color: '#87CEEB'
    });
    title.setOrigin(0.5);

    const info = this.add.text(0, -90, `钓竿: ${state.rod.name} (${state.rod.slotCount}槽位)`, {
      fontSize: '14px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFFFFF'
    });
    info.setOrigin(0.5);

    this.configContainer.add([bg, title, info]);

    // 可用鱼饵
    let yOffset = -50;
    Object.entries(state.baitInventory).forEach(([id, count]) => {
      if (count > 0) {
        const bait = BAITS[id];
        
        const itemBg = this.add.rectangle(0, yOffset, 300, 40, 0x333333);
        
        const emoji = this.add.text(-120, yOffset, bait.emoji, {
          fontSize: '24px'
        });
        emoji.setOrigin(0, 0.5);

        const name = this.add.text(-80, yOffset, `${bait.name} x${count}`, {
          fontSize: '14px',
          fontFamily: 'Arial, sans-serif',
          color: '#FFFFFF'
        });
        name.setOrigin(0, 0.5);

        const selectBtn = this.add.text(80, yOffset, '选择', {
          fontSize: '14px',
          fontFamily: 'Arial, sans-serif',
          color: '#FFFFFF',
          backgroundColor: this.selectedBaits.includes(id as BaitType) ? '#32CD32' : '#4169E1',
          padding: { x: 15, y: 5 }
        });
        selectBtn.setOrigin(0.5);
        selectBtn.setInteractive();
        selectBtn.on('pointerdown', () => {
          if (this.selectedBaits.includes(id as BaitType)) {
            this.selectedBaits = this.selectedBaits.filter(b => b !== id);
          } else if (this.selectedBaits.length < state.rod.slotCount) {
            this.selectedBaits.push(id as BaitType);
          }
          if (this.configContainer) {
            this.configContainer.destroy();
            this.configContainer = null;
          }
          this.openConfig();
        });

        if (this.configContainer) {
          this.configContainer.add([itemBg, emoji, name, selectBtn]);
        }
        yOffset += 50;
      }
    });

    // 当前选择
    const current = this.add.text(0, 80, `当前: ${this.selectedBaits.map(b => BAITS[b].emoji).join(' ')}`, {
      fontSize: '14px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFD700'
    });
    current.setOrigin(0.5);

    // 关闭按钮
    const closeBtn = this.add.text(0, 120, '确定', {
      fontSize: '18px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFFFFF',
      backgroundColor: '#32CD32',
      padding: { x: 30, y: 10 }
    });
    closeBtn.setOrigin(0.5);
    closeBtn.setInteractive();
    closeBtn.on('pointerdown', () => {
      if (this.configContainer) {
        this.configContainer.destroy();
        this.configContainer = null;
      }
    });

    this.configContainer.add([current, closeBtn]);
  }

  private openSceneSelect(): void {
    const state = this.gameState.getState();
    
    const container = this.add.container(this.scale.width / 2, this.scale.height / 2);

    const bg = this.add.rectangle(0, 0, 350, 300, 0x000000, 0.95);
    bg.setStrokeStyle(3, 0xFFD700);

    const title = this.add.text(0, -120, '🗺️ 选择场景', {
      fontSize: '24px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFD700'
    });
    title.setOrigin(0.5);

    container.add([bg, title]);

    let yOffset = -70;
    Object.entries(SCENES).forEach(([id, scene]) => {
      const isUnlocked = state.unlockedScenes.includes(id);
      const isCurrent = state.currentScene === id;

      const itemBg = this.add.rectangle(0, yOffset, 320, 50, isCurrent ? 0x4169E1 : 0x333333);
      
      const emoji = this.add.text(-140, yOffset, scene.emoji, {
        fontSize: '24px'
      });
      emoji.setOrigin(0, 0.5);

      const name = this.add.text(-100, yOffset, scene.name, {
        fontSize: '16px',
        fontFamily: 'Arial, sans-serif',
        color: isUnlocked ? '#FFFFFF' : '#808080'
      });
      name.setOrigin(0, 0.5);

      const status = this.add.text(80, yOffset, isCurrent ? '当前' : (isUnlocked ? '选择' : `需¥${scene.unlockCondition}`), {
        fontSize: '12px',
        fontFamily: 'Arial, sans-serif',
        color: isUnlocked ? '#32CD32' : '#FF6347'
      });
      status.setOrigin(0.5);

      if (isUnlocked && !isCurrent) {
        itemBg.setInteractive();
        itemBg.on('pointerdown', () => {
          this.gameState.switchScene(id);
          container.destroy();
          this.scene.restart();
        });
      }

      container.add([itemBg, emoji, name, status]);
      yOffset += 60;
    });

    // 关闭按钮
    const closeBtn = this.add.text(0, 120, '关闭', {
      fontSize: '18px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFFFFF',
      backgroundColor: '#FF6347',
      padding: { x: 30, y: 10 }
    });
    closeBtn.setOrigin(0.5);
    closeBtn.setInteractive();
    closeBtn.on('pointerdown', () => {
      container.destroy();
    });

    container.add(closeBtn);
  }
}
