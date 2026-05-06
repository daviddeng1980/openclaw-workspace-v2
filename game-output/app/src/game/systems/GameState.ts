import type { GameState, BaitType, TideState } from '../data/types';
import { BAITS, RODS, SCENES, GAME_CONSTANTS } from '../data/gameData';

// 游戏状态管理类
export class GameStateManager {
  private state: GameState;
  private listeners: Set<(state: GameState) => void> = new Set();
  private combo: number = 0;
  private backLuckActive: boolean = false;
  private tideState: TideState = 'normal';
  private tideTimer: number = 0;

  constructor() {
    this.state = this.getInitialState();
    this.startTideSystem();
  }

  private getInitialState(): GameState {
    return {
      money: GAME_CONSTANTS.INITIAL_MONEY,
      currentScene: 'sakura',
      rod: RODS[0],
      baitInventory: {
        bread: 5,
        worm: 0,
        shrimp: 0,
        glow: 0,
        golden: 0
      },
      radarLevel: 0,
      unlockedScenes: ['sakura'],
      totalEarned: 0,
      combo: 0,
      achievements: [],
      fishCollection: {},
      backLuckActive: false,
      rescueMode: false
    };
  }

  // 订阅状态变化
  subscribe(listener: (state: GameState) => void): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => this.listeners.delete(listener);
  }

  // 通知所有监听器
  private notify(): void {
    this.listeners.forEach(listener => listener(this.state));
  }

  // 获取当前状态
  getState(): GameState {
    return { ...this.state };
  }

  // 获取连击数
  getCombo(): number {
    return this.combo;
  }

  // 增加连击
  incrementCombo(): void {
    this.combo++;
    this.state.combo = this.combo;
    this.notify();
  }

  // 重置连击
  resetCombo(): void {
    this.combo = 0;
    this.state.combo = 0;
    this.notify();
  }

  // 检查救援模式
  checkRescueMode(): boolean {
    const inventoryValue = this.calculateInventoryValue();
    if (this.state.money < GAME_CONSTANTS.RESCUE_TRIGGER_MONEY && 
        inventoryValue < GAME_CONSTANTS.RESCUE_TRIGGER_INVENTORY) {
      this.state.rescueMode = true;
      this.notify();
      return true;
    }
    return false;
  }

  // 计算装备库价值
  private calculateInventoryValue(): number {
    let value = 0;
    for (const [baitId, count] of Object.entries(this.state.baitInventory)) {
      const bait = BAITS[baitId];
      if (bait) {
        value += bait.price * count;
      }
    }
    return value;
  }

  // 清除救援模式
  clearRescueMode(): void {
    this.state.rescueMode = false;
    this.notify();
  }

  // 触发背运
  triggerBackLuck(): void {
    this.backLuckActive = true;
    this.state.backLuckActive = true;
    this.notify();
  }

  // 清除背运
  clearBackLuck(): void {
    this.backLuckActive = false;
    this.state.backLuckActive = false;
    this.notify();
  }

  // 是否处于背运状态
  isBackLuckActive(): boolean {
    return this.backLuckActive;
  }

  // 获取潮汐状态
  getTideState(): TideState {
    return this.tideState;
  }

  // 潮汐系统
  private startTideSystem(): void {
    setInterval(() => {
      this.tideTimer++;
      const cycle = GAME_CONSTANTS.TIDE_HIGH_DURATION + 
                    GAME_CONSTANTS.TIDE_NORMAL_DURATION + 
                    GAME_CONSTANTS.TIDE_LOW_DURATION;
      const position = this.tideTimer % cycle;
      
      if (position < GAME_CONSTANTS.TIDE_HIGH_DURATION) {
        this.tideState = 'high';
      } else if (position < GAME_CONSTANTS.TIDE_HIGH_DURATION + GAME_CONSTANTS.TIDE_NORMAL_DURATION) {
        this.tideState = 'normal';
      } else {
        this.tideState = 'low';
      }
    }, 1000);
  }

  // 增加金钱
  addMoney(amount: number): void {
    this.state.money += amount;
    if (amount > 0) {
      this.state.totalEarned += amount;
      this.checkSceneUnlock();
    }
    this.notify();
  }

  // 减少金钱
  removeMoney(amount: number): boolean {
    if (this.state.money >= amount) {
      this.state.money -= amount;
      this.notify();
      return true;
    }
    return false;
  }

  // 检查场景解锁
  private checkSceneUnlock(): void {
    for (const [sceneId, scene] of Object.entries(SCENES)) {
      if (!this.state.unlockedScenes.includes(sceneId)) {
        if (this.state.totalEarned >= scene.unlockCondition) {
          this.state.unlockedScenes.push(sceneId);
        }
      }
    }
    this.notify();
  }

  // 切换场景
  switchScene(sceneId: string): boolean {
    if (this.state.unlockedScenes.includes(sceneId)) {
      this.state.currentScene = sceneId;
      this.notify();
      return true;
    }
    return false;
  }

  // 升级钓竿
  upgradeRod(): boolean {
    const currentLevel = this.state.rod.level;
    if (currentLevel >= 5) return false;
    
    const nextRod = RODS[currentLevel];
    const upgradePrice = Math.floor(nextRod.price * 0.8); // 旧竿抵扣20%
    
    if (this.state.money >= upgradePrice) {
      this.state.money -= upgradePrice;
      this.state.rod = nextRod;
      this.notify();
      return true;
    }
    return false;
  }

  // 购买鱼饵
  buyBait(baitId: BaitType, quantity: number = 1): boolean {
    const bait = BAITS[baitId];
    if (!bait) return false;
    
    const currentStock = this.state.baitInventory[baitId] || 0;
    if (currentStock + quantity > bait.maxStock) return false;
    
    const totalPrice = bait.price * quantity;
    if (this.state.money >= totalPrice) {
      this.state.money -= totalPrice;
      this.state.baitInventory[baitId] = currentStock + quantity;
      this.notify();
      return true;
    }
    return false;
  }

  // 消耗鱼饵
  consumeBait(baitId: BaitType, quantity: number = 1): boolean {
    const currentStock = this.state.baitInventory[baitId] || 0;
    if (currentStock >= quantity) {
      this.state.baitInventory[baitId] = currentStock - quantity;
      this.notify();
      return true;
    }
    return false;
  }

  // 购买雷达
  buyRadar(level: number): boolean {
    const radar = [null, { price: 600 }, { price: 1800 }, { price: 4500 }][level];
    if (!radar) return false;
    
    if (this.state.money >= radar.price && this.state.radarLevel < level) {
      this.state.money -= radar.price;
      this.state.radarLevel = level;
      this.notify();
      return true;
    }
    return false;
  }

  // 添加鱼类到收藏
  addFishToCollection(fishId: string, weight: number): void {
    if (!this.state.fishCollection[fishId]) {
      this.state.fishCollection[fishId] = { count: 0, maxWeight: 0 };
    }
    this.state.fishCollection[fishId].count++;
    if (weight > this.state.fishCollection[fishId].maxWeight) {
      this.state.fishCollection[fishId].maxWeight = weight;
    }
    this.notify();
  }

  // 解锁成就
  unlockAchievement(achievementId: string): void {
    if (!this.state.achievements.includes(achievementId)) {
      this.state.achievements.push(achievementId);
      this.notify();
    }
  }

  // 检查游戏失败
  isGameOver(): boolean {
    const inventoryValue = this.calculateInventoryValue();
    return this.state.money < GAME_CONSTANTS.MIN_SURVIVAL_MONEY && 
           inventoryValue < GAME_CONSTANTS.MIN_SURVIVAL_MONEY;
  }

  // 检查游戏胜利
  isVictory(): boolean {
    return this.state.fishCollection['abyssKing']?.count > 0;
  }

  // 重置游戏
  reset(): void {
    this.state = this.getInitialState();
    this.combo = 0;
    this.backLuckActive = false;
    this.tideState = 'normal';
    this.tideTimer = 0;
    this.notify();
  }
}

// 创建单例实例
export const gameState = new GameStateManager();
