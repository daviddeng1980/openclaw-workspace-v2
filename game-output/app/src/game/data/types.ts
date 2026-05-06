// 游戏类型定义

// 鱼饵类型
export type BaitType = 'bread' | 'worm' | 'shrimp' | 'glow' | 'golden';

// 鱼饵配置
export interface BaitConfig {
  id: BaitType;
  name: string;
  price: number;
  maxStock: number;
  attractFish: string[];
  specialEffect?: string;
  emoji: string;
}

// 钓竿配置
export interface RodConfig {
  level: number;
  name: string;
  maxWeight: number;
  slotCount: number;
  price: number;
  specialEffect?: string;
  emoji: string;
}

// 鱼类配置
export interface FishConfig {
  id: string;
  name: string;
  weightRange: [number, number];
  pricePerKg: number;
  preferredBait: BaitType[];
  scenes: string[];
  baseProbability: number;
  emoji: string;
  isFixedWeight?: boolean;
  fixedPrice?: number;
}

// 场景配置
export interface SceneConfig {
  id: string;
  name: string;
  emoji: string;
  unlockCondition: number;
  visualTheme: string;
  fishPool: string[];
  specialMechanic?: string;
  trashRate: number;
  snakeRate: number;
}

// 垃圾/陷阱配置
export interface TrashConfig {
  id: string;
  name: string;
  penalty: number;
  emoji: string;
}

// 雷达配置
export interface RadarConfig {
  level: number;
  name: string;
  price: number;
  function: string;
}

// 游戏状态
export interface GameState {
  money: number;
  currentScene: string;
  rod: RodConfig;
  baitInventory: Record<BaitType, number>;
  radarLevel: number;
  unlockedScenes: string[];
  totalEarned: number;
  combo: number;
  achievements: string[];
  fishCollection: Record<string, { count: number; maxWeight: number }>;
  backLuckActive: boolean;
  rescueMode: boolean;
}

// 浮标状态
export type FloatState = 'idle' | 'shake1' | 'shake2' | 'bite' | 'eaten';

// 浮标信号模式
export type SignalPattern = 'normal' | 'hesitate' | 'trap' | 'firm';

// 钓鱼结果
export interface FishingResult {
  result: 'success' | 'broken' | 'empty';
  fishes?: FishConfig[];
  trash?: TrashConfig;
  earnings?: number;
  totalWeight?: number;
  message?: string;
}

// 克莱尔表情
export type ClaireEmotion = 
  | 'waiting' 
  | 'curious' 
  | 'focused' 
  | 'excited' 
  | 'happy' 
  | 'sad' 
  | 'worried' 
  | 'broken' 
  | 'scared' 
  | 'star' 
  | 'cold';

// 表情配置
export interface EmotionConfig {
  id: ClaireEmotion;
  emoji: string;
  bubbleText?: string;
  animation: string;
}

// 成就配置
export interface AchievementConfig {
  id: string;
  name: string;
  condition: string;
  reward: string;
  emoji: string;
}

// 潮汐状态
export type TideState = 'high' | 'normal' | 'low';
