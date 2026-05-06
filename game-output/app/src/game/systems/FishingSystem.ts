import type { 
  BaitType, 
  FishConfig, 
  FloatState, 
  SignalPattern, 
  FishingResult,
  TrashConfig
} from '../data/types';
import { FISHES, TRASHES, SCENES, GAME_CONSTANTS } from '../data/gameData';
import { gameState } from './GameState';

// 浮标信号生成器
export class FloatSignal {
  private pattern: SignalPattern;
  private currentIndex: number = 0;
  private state: FloatState = 'idle';
  private signalSequence: FloatState[] = [];
  private timer: number = 0;
  private readonly SIGNAL_INTERVAL = 1500; // 信号间隔毫秒

  constructor(pattern: SignalPattern, _baitType: BaitType) {
    this.pattern = pattern;
    this.generateSignalSequence();
  }

  private generateSignalSequence(): void {
    switch (this.pattern) {
      case 'normal':
        this.signalSequence = ['idle', 'shake1', 'shake2', 'bite'];
        break;
      case 'hesitate':
        this.signalSequence = ['idle', 'shake1', 'shake2', 'shake1', 'shake2', 'bite'];
        break;
      case 'trap':
        this.signalSequence = ['idle', 'shake1', 'shake2', 'eaten'];
        break;
      case 'firm':
        this.signalSequence = ['idle', 'shake1', 'shake2', 'bite', 'bite', 'bite'];
        break;
    }
  }

  // 更新浮标状态
  update(delta: number): void {
    this.timer += delta;
    if (this.timer >= this.SIGNAL_INTERVAL) {
      this.timer = 0;
      if (this.currentIndex < this.signalSequence.length - 1) {
        this.currentIndex++;
        this.state = this.signalSequence[this.currentIndex];
      }
    }
  }

  getState(): FloatState {
    return this.state;
  }

  isBite(): boolean {
    return this.state === 'bite';
  }

  isEaten(): boolean {
    return this.state === 'eaten';
  }

  reset(): void {
    this.currentIndex = 0;
    this.state = 'idle';
    this.timer = 0;
  }
}

// 钓鱼系统
export class FishingSystem {
  private floats: Map<number, FloatSignal> = new Map();
  private activeBaits: BaitType[] = [];
  private caughtFishes: FishConfig[] = [];
  private caughtTrash: TrashConfig | null = null;
  private isFishing: boolean = false;
  private onStateChange: (state: string) => void;
  private onEmotionChange: (emotion: string) => void;

  constructor(
    onStateChange: (state: string) => void,
    onEmotionChange: (emotion: string) => void
  ) {
    this.onStateChange = onStateChange;
    this.onEmotionChange = onEmotionChange;
  }

  // 开始钓鱼
  startFishing(baits: BaitType[]): void {
    this.activeBaits = baits;
    this.floats.clear();
    this.caughtFishes = [];
    this.caughtTrash = null;
    this.isFishing = true;

    // 检查救援模式
    const isRescue = gameState.checkRescueMode();

    // 为每个鱼饵创建浮标
    baits.forEach((bait, index) => {
      const pattern = this.generateSignalPattern(bait, isRescue);
      this.floats.set(index, new FloatSignal(pattern, bait));
    });

    this.onStateChange('fishing');
    this.onEmotionChange('waiting');
  }

  // 生成信号模式
  private generateSignalPattern(baitType: BaitType, isRescue: boolean): SignalPattern {
    // 救援模式必定出现金鱼
    if (isRescue && Math.random() < 0.5) {
      return 'firm';
    }

    const patterns: SignalPattern[] = ['normal', 'hesitate', 'trap', 'firm'];
    let weights: number[];

    // 根据鱼饵类型调整概率
    switch (baitType) {
      case 'worm':
        weights = [50, 30, 5, 15];
        break;
      case 'golden':
        weights = [40, 20, 0, 40];
        break;
      default:
        weights = [60, 25, 10, 5];
    }

    return this.weightedRandom(patterns, weights);
  }

  // 加权随机
  private weightedRandom<T>(items: T[], weights: number[]): T {
    const totalWeight = weights.reduce((sum, w) => sum + w, 0);
    let random = Math.random() * totalWeight;
    
    for (let i = 0; i < items.length; i++) {
      random -= weights[i];
      if (random <= 0) {
        return items[i];
      }
    }
    return items[items.length - 1];
  }

  // 更新钓鱼状态
  update(delta: number): void {
    if (!this.isFishing) return;

    let hasBite = false;
    let hasShake = false;

    this.floats.forEach((float) => {
      float.update(delta);
      const state = float.getState();
      if (state === 'bite') hasBite = true;
      if (state === 'shake1' || state === 'shake2') hasShake = true;
    });

    // 更新克莱尔表情
    if (hasBite) {
      this.onEmotionChange('excited');
    } else if (hasShake) {
      this.onEmotionChange('curious');
    }
  }

  // 获取浮标状态
  getFloatStates(): FloatState[] {
    return Array.from(this.floats.values()).map(f => f.getState());
  }

  // 起钓
  catch(): FishingResult {
    if (!this.isFishing) {
      return { result: 'empty', message: '还没有开始钓鱼' };
    }

    const biteIndices: number[] = [];
    this.floats.forEach((float, index) => {
      if (float.isBite()) {
        biteIndices.push(index);
      }
    });

    if (biteIndices.length === 0) {
      // 没有可起钓的鱼
      this.onEmotionChange('sad');
      this.isFishing = false;
      gameState.resetCombo();
      return { result: 'empty', message: '时机不对，鱼跑掉了' };
    }

    // 生成捕获的鱼
    this.caughtFishes = [];
    let totalWeight = 0;

    for (const index of biteIndices) {
      const bait = this.activeBaits[index];
      const fish = this.selectFish(bait);
      
      if (fish) {
        const weight = fish.isFixedWeight ? fish.weightRange[0] : 
          fish.weightRange[0] + Math.random() * (fish.weightRange[1] - fish.weightRange[0]);
        
        const fishWithWeight = { ...fish, weightRange: [weight, weight] as [number, number] };
        this.caughtFishes.push(fishWithWeight);
        totalWeight += weight;

        // 添加到收藏
        gameState.addFishToCollection(fish.id, weight);
      }
    }

    // 检查是否钓到垃圾/蛇
    this.checkTrash();

    // 断竿判定
    const rod = gameState.getState().rod;
    const breakChance = this.calculateBreakChance(totalWeight, rod.maxWeight);
    
    if (Math.random() < breakChance) {
      this.onEmotionChange('broken');
      this.isFishing = false;
      gameState.resetCombo();
      
      // 消耗鱼饵
      this.activeBaits.forEach(bait => {
        gameState.consumeBait(bait);
      });

      return { 
        result: 'broken', 
        message: '竿子断了！',
        fishes: this.caughtFishes,
        totalWeight
      };
    }

    // 计算收益
    let earnings = 0;
    for (const fish of this.caughtFishes) {
      if (fish.isFixedWeight && fish.fixedPrice) {
        earnings += fish.fixedPrice;
      } else {
        earnings += fish.weightRange[0] * fish.pricePerKg;
      }
    }

    // 扣除垃圾惩罚
    if (this.caughtTrash) {
      earnings -= this.caughtTrash.penalty;
    }

    // 连击奖励
    const combo = gameState.getCombo();
    let comboBonus = 0;
    if (combo >= 10) {
      comboBonus = GAME_CONSTANTS.COMBO_BONUS_10;
    } else if (combo >= 7) {
      comboBonus = earnings * GAME_CONSTANTS.COMBO_BONUS_7;
    } else if (combo >= 5) {
      // 5连击必出金鱼
      const goldfish = FISHES['goldfish'];
      this.caughtFishes.push(goldfish);
      earnings += goldfish.fixedPrice || 250;
    } else if (combo >= 3) {
      comboBonus = earnings * GAME_CONSTANTS.COMBO_BONUS_3;
    }
    earnings += comboBonus;

    // 增加连击
    gameState.incrementCombo();

    // 更新表情
    const hasGoldfish = this.caughtFishes.some(f => f.id === 'goldfish');
    const hasShark = this.caughtFishes.some(f => f.id === 'smallShark' || f.id === 'bigShark');
    const hasSnake = this.caughtTrash?.id === 'snake';
    const hasAbyssKing = this.caughtFishes.some(f => f.id === 'abyssKing');

    if (hasSnake) {
      this.onEmotionChange('scared');
      gameState.triggerBackLuck();
    } else if (hasAbyssKing) {
      this.onEmotionChange('star');
    } else if (hasGoldfish) {
      this.onEmotionChange('star');
    } else if (hasShark) {
      this.onEmotionChange('cold');
    } else {
      this.onEmotionChange('happy');
    }

    // 增加金钱
    gameState.addMoney(Math.floor(earnings));

    // 消耗鱼饵
    this.activeBaits.forEach(bait => {
      gameState.consumeBait(bait);
    });

    // 清除救援模式
    gameState.clearRescueMode();

    this.isFishing = false;
    this.onStateChange('result');

    return {
      result: 'success',
      fishes: this.caughtFishes,
      trash: this.caughtTrash || undefined,
      earnings: Math.floor(earnings),
      totalWeight,
      message: this.generateResultMessage()
    };
  }

  // 选择鱼类
  private selectFish(baitType: BaitType): FishConfig | null {
    const state = gameState.getState();
    const scene = SCENES[state.currentScene];
    const tideState = gameState.getTideState();

    // 获取候选鱼类
    const candidates = scene.fishPool.map(fishId => FISHES[fishId]).filter(Boolean);
    
    // 计算权重
    const weights = candidates.map(fish => {
      let weight = fish.baseProbability;
      
      // 鱼饵偏好
      if (fish.preferredBait.includes(baitType)) {
        weight *= 3;
      }

      // 潮汐影响
      if (scene.id === 'coast') {
        const isBigFish = fish.weightRange[1] > 10;
        if (tideState === 'high' && isBigFish) {
          weight *= (1 + GAME_CONSTANTS.TIDE_HIGH_BONUS);
        } else if (tideState === 'low' && !isBigFish) {
          weight *= (1 - GAME_CONSTANTS.TIDE_LOW_PENALTY);
        }
      }

      // 背运影响
      if (gameState.isBackLuckActive()) {
        const isShark = fish.id === 'smallShark' || fish.id === 'bigShark';
        if (isShark) {
          weight *= 2;
        }
      }

      return weight;
    });

    return this.weightedRandom(candidates, weights);
  }

  // 检查是否钓到垃圾
  private checkTrash(): void {
    const state = gameState.getState();
    const scene = SCENES[state.currentScene];
    
    // 检查蛇
    if (Math.random() < scene.snakeRate) {
      this.caughtTrash = TRASHES['snake'];
      return;
    }

    // 检查其他垃圾
    if (Math.random() < scene.trashRate) {
      const trashTypes = ['shoe', 'can'];
      const randomTrash = trashTypes[Math.floor(Math.random() * trashTypes.length)];
      this.caughtTrash = TRASHES[randomTrash];
    }
  }

  // 计算断竿概率
  private calculateBreakChance(totalWeight: number, rodMaxWeight: number): number {
    const state = gameState.getState();
    const scene = SCENES[state.currentScene];
    
    // 新手保护期
    if (scene.id === 'sakura') {
      return 0;
    }

    if (totalWeight <= rodMaxWeight) {
      return 0;
    } else if (totalWeight <= rodMaxWeight * 1.2) {
      return 0.5;
    } else {
      return 0.9;
    }
  }

  // 生成结果消息
  private generateResultMessage(): string {
    const fishNames = this.caughtFishes.map(f => f.name).join('、');
    if (this.caughtTrash) {
      return `钓到了 ${fishNames}，但也钓到了${this.caughtTrash.name}！`;
    }
    return `成功钓到了 ${fishNames}！`;
  }

  // 是否正在钓鱼
  isActive(): boolean {
    return this.isFishing;
  }

  // 停止钓鱼
  stop(): void {
    this.isFishing = false;
    this.floats.clear();
  }
}
