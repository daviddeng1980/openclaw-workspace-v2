import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { GameScene } from './scenes/GameScene';

// Phaser游戏配置
const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 400,
  height: 700,
  parent: 'game-container',
  backgroundColor: '#FFB6C1',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    min: {
      width: 320,
      height: 480
    },
    max: {
      width: 600,
      height: 900
    }
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 },
      debug: false
    }
  },
  scene: [BootScene, GameScene],
  pixelArt: true,
  antialias: false
};

// 游戏组件
export default function Game() {
  const gameRef = useRef<Phaser.Game | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 创建Phaser游戏实例
    if (containerRef.current && !gameRef.current) {
      gameRef.current = new Phaser.Game({
        ...gameConfig,
        parent: containerRef.current
      });
    }

    // 清理函数
    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-pink-200 to-blue-200 p-4">
      {/* 游戏标题 */}
      <div className="mb-4 text-center">
        <h1 className="text-3xl font-bold text-pink-600 drop-shadow-lg">
          🐱 克莱尔大钓鱼
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          休闲钓鱼模拟游戏
        </p>
      </div>

      {/* 游戏容器 */}
      <div 
        ref={containerRef}
        id="game-container"
        className="rounded-xl overflow-hidden shadow-2xl border-4 border-pink-300"
        style={{ 
          maxWidth: '100%',
          aspectRatio: '4/7'
        }}
      />

      {/* 游戏说明 */}
      <div className="mt-4 max-w-md text-center text-sm text-gray-700 bg-white/80 rounded-lg p-4">
        <h3 className="font-bold mb-2">🎮 游戏说明</h3>
        <ul className="text-left space-y-1">
          <li>• 点击"配置"选择鱼饵放入钓竿槽位</li>
          <li>• 点击"钓鱼"开始，等待浮标变绿</li>
          <li>• 浮标变绿时点击"起钓"收获鱼类</li>
          <li>• 注意重量，超过钓竿承重会断竿！</li>
          <li>• 在商店购买更好的装备</li>
        </ul>
      </div>

      {/* 操作提示 */}
      <div className="mt-2 text-xs text-gray-500">
        支持手机触摸操作 | 最佳体验请竖屏游玩
      </div>
    </div>
  );
}
