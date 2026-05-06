import Phaser from 'phaser';

// 启动场景 - 显示克莱尔照片和标题
export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload(): void {
    // 这里可以预加载资源
    // 创建像素风格的克莱尔图形（使用程序生成）
  }

  create(): void {
    const { width, height } = this.scale;

    // 背景色 - 粉色主题
    this.cameras.main.setBackgroundColor('#FFB6C1');

    // 创建像素风格的克莱尔（使用圆形和简单图形模拟）
    this.createPixelClaire(width / 2, height * 0.35);

    // 标题文字
    const title = this.add.text(width / 2, height * 0.65, '克莱尔大钓鱼', {
      fontSize: '48px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFFFFF',
      stroke: '#FF69B4',
      strokeThickness: 6
    });
    title.setOrigin(0.5);

    // 标题弹跳动画
    this.tweens.add({
      targets: title,
      scale: { from: 0.8, to: 1.1 },
      duration: 800,
      ease: 'Bounce.easeOut',
      yoyo: true,
      repeat: -1
    });

    // 副标题
    const subtitle = this.add.text(width / 2, height * 0.75, 'Claire\'s Big Fishing', {
      fontSize: '20px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFF0F5'
    });
    subtitle.setOrigin(0.5);

    // 开始按钮
    const startButton = this.add.container(width / 2, height * 0.88);
    
    const buttonBg = this.add.rectangle(0, 0, 200, 60, 0xFF69B4);
    buttonBg.setStrokeStyle(4, 0xFFFFFF);
    
    const buttonText = this.add.text(0, 0, '开始钓鱼', {
      fontSize: '28px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFFFFF'
    });
    buttonText.setOrigin(0.5);
    
    startButton.add([buttonBg, buttonText]);
    startButton.setSize(200, 60);
    startButton.setInteractive();

    // 按钮闪烁动画
    this.tweens.add({
      targets: buttonBg,
      alpha: { from: 1, to: 0.7 },
      duration: 600,
      yoyo: true,
      repeat: -1
    });

    // 按钮交互
    startButton.on('pointerover', () => {
      buttonBg.setFillStyle(0xFF1493);
      this.game.canvas.style.cursor = 'pointer';
    });

    startButton.on('pointerout', () => {
      buttonBg.setFillStyle(0xFF69B4);
      this.game.canvas.style.cursor = 'default';
    });

    startButton.on('pointerdown', () => {
      this.cameras.main.fadeOut(500, 255, 182, 193);
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start('GameScene');
      });
    });

    // 装饰性气泡
    this.createBubbles();
  }

  private createPixelClaire(x: number, y: number): void {
    const container = this.add.container(x, y);

    // 身体（圆形）
    const body = this.add.circle(0, 20, 50, 0xFFA07A);
    
    // 头（圆形）
    const head = this.add.circle(0, -30, 40, 0xFFE4E1);
    
    // 耳朵（三角形）
    const leftEar = this.add.triangle(-35, -55, 0, 20, 15, 0, 30, 20, 0xFFA07A);
    const rightEar = this.add.triangle(5, -55, 0, 20, 15, 0, 30, 20, 0xFFA07A);
    
    // 眼睛
    const leftEye = this.add.circle(-15, -35, 8, 0x000000);
    const rightEye = this.add.circle(15, -35, 8, 0x000000);
    const leftEyeShine = this.add.circle(-12, -38, 3, 0xFFFFFF);
    const rightEyeShine = this.add.circle(18, -38, 3, 0xFFFFFF);
    
    // 鼻子
    const nose = this.add.triangle(0, -25, -5, 0, 5, 0, 0, 8, 0xFF69B4);
    
    // 嘴巴
    const mouth = this.add.arc(0, -15, 10, 0, 180, false, 0xFF69B4);
    
    // 腮红
    const leftBlush = this.add.circle(-25, -20, 8, 0xFFB6C1);
    const rightBlush = this.add.circle(25, -20, 8, 0xFFB6C1);
    leftBlush.setAlpha(0.6);
    rightBlush.setAlpha(0.6);

    container.add([
      body, head, leftEar, rightEar,
      leftEye, rightEye, leftEyeShine, rightEyeShine,
      nose, mouth, leftBlush, rightBlush
    ]);

    // 呼吸动画
    this.tweens.add({
      targets: container,
      scaleY: { from: 1, to: 1.02 },
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }

  private createBubbles(): void {
    for (let i = 0; i < 8; i++) {
      const x = Phaser.Math.Between(50, this.scale.width - 50);
      const y = Phaser.Math.Between(this.scale.height - 100, this.scale.height - 20);
      const size = Phaser.Math.Between(5, 15);
      
      const bubble = this.add.circle(x, y, size, 0xFFFFFF, 0.3);
      
      this.tweens.add({
        targets: bubble,
        y: y - Phaser.Math.Between(100, 200),
        alpha: 0,
        duration: Phaser.Math.Between(3000, 5000),
        repeat: -1,
        delay: Phaser.Math.Between(0, 2000),
        ease: 'Sine.easeOut'
      });
    }
  }
}
