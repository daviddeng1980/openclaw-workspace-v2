import type { 
  BaitConfig, 
  RodConfig, 
  FishConfig, 
  SceneConfig, 
  TrashConfig, 
  RadarConfig,
  EmotionConfig,
  AchievementConfig
} from './types';

// 鱼饵数据
export const BAITS: Record<string, BaitConfig> = {
  bread: {
    id: 'bread',
    name: '面包屑',
    price: 10,
    maxStock: 99,
    attractFish: ['trash', 'smallCrucian', 'grassCarp'],
    emoji: '🍞'
  },
  worm: {
    id: 'worm',
    name: '蚯蚓',
    price: 30,
    maxStock: 50,
    attractFish: ['smallCrucian', 'bigCrucian', 'carp', 'grassCarp'],
    specialEffect: '减少假动作频率',
    emoji: '🪱'
  },
  shrimp: {
    id: 'shrimp',
    name: '虾仁',
    price: 80,
    maxStock: 30,
    attractFish: ['carp', 'snakehead', 'smallShark', 'bigShark'],
    specialEffect: '增加大型鱼出现率',
    emoji: '🦐'
  },
  glow: {
    id: 'glow',
    name: '发光饵',
    price: 200,
    maxStock: 15,
    attractFish: ['glowFish', 'smallShark', 'bigShark', 'abyssKing'],
    specialEffect: '月光湖泊/深渊必备',
    emoji: '✨'
  },
  golden: {
    id: 'golden',
    name: '黄金饵',
    price: 500,
    maxStock: 5,
    attractFish: ['goldfish', 'abyssKing'],
    specialEffect: '触发隐藏鱼种',
    emoji: '👑'
  }
};

// 钓竿数据
export const RODS: RodConfig[] = [
  {
    level: 1,
    name: '竹竿',
    maxWeight: 3,
    slotCount: 1,
    price: 100,
    emoji: '🎋'
  },
  {
    level: 2,
    name: '玻璃钢竿',
    maxWeight: 8,
    slotCount: 2,
    price: 400,
    specialEffect: '起钓反应时间+0.5秒宽裕',
    emoji: '🎣'
  },
  {
    level: 3,
    name: '碳素竿',
    maxWeight: 15,
    slotCount: 2,
    price: 1200,
    specialEffect: '重量预警条（绿/黄/红）',
    emoji: '🏹'
  },
  {
    level: 4,
    name: '钛合金竿',
    maxWeight: 30,
    slotCount: 3,
    price: 4000,
    specialEffect: '断竿时50%概率保住1个鱼饵',
    emoji: '⚡'
  },
  {
    level: 5,
    name: '纳米合成竿',
    maxWeight: 60,
    slotCount: 4,
    price: 10000,
    specialEffect: '可安装鱼雷达模块',
    emoji: '🚀'
  }
];

// 鱼类数据
export const FISHES: Record<string, FishConfig> = {
  trash: {
    id: 'trash',
    name: '杂鱼',
    weightRange: [0.1, 0.5],
    pricePerKg: 10,
    preferredBait: ['bread'],
    scenes: ['sakura', 'moonlight', 'coast', 'abyss'],
    baseProbability: 0.3,
    emoji: '🐟'
  },
  smallCrucian: {
    id: 'smallCrucian',
    name: '小鲫鱼',
    weightRange: [0.3, 1],
    pricePerKg: 30,
    preferredBait: ['bread', 'worm'],
    scenes: ['sakura', 'moonlight'],
    baseProbability: 0.25,
    emoji: '🐠'
  },
  bigCrucian: {
    id: 'bigCrucian',
    name: '大鲫鱼',
    weightRange: [1, 2],
    pricePerKg: 35,
    preferredBait: ['worm'],
    scenes: ['moonlight'],
    baseProbability: 0.15,
    emoji: '🐡'
  },
  carp: {
    id: 'carp',
    name: '鲤鱼',
    weightRange: [1, 5],
    pricePerKg: 50,
    preferredBait: ['worm', 'shrimp'],
    scenes: ['moonlight', 'coast'],
    baseProbability: 0.12,
    emoji: '🎏'
  },
  grassCarp: {
    id: 'grassCarp',
    name: '草鱼',
    weightRange: [2, 10],
    pricePerKg: 40,
    preferredBait: ['bread', 'worm'],
    scenes: ['sakura', 'moonlight'],
    baseProbability: 0.1,
    emoji: '🐋'
  },
  snakehead: {
    id: 'snakehead',
    name: '黑鱼',
    weightRange: [5, 15],
    pricePerKg: 80,
    preferredBait: ['shrimp'],
    scenes: ['coast'],
    baseProbability: 0.08,
    emoji: '🦈'
  },
  glowFish: {
    id: 'glowFish',
    name: '夜光鱼',
    weightRange: [2, 5],
    pricePerKg: 100,
    preferredBait: ['glow'],
    scenes: ['moonlight', 'abyss'],
    baseProbability: 0.05,
    emoji: '🔮'
  },
  goldfish: {
    id: 'goldfish',
    name: '金鱼',
    weightRange: [0.5, 0.5],
    pricePerKg: 0,
    preferredBait: ['bread', 'worm', 'shrimp', 'glow', 'golden'],
    scenes: ['sakura', 'moonlight', 'coast', 'abyss'],
    baseProbability: 0.02,
    emoji: '🌟',
    isFixedWeight: true,
    fixedPrice: 250
  },
  smallShark: {
    id: 'smallShark',
    name: '小鲨鱼',
    weightRange: [10, 20],
    pricePerKg: 80,
    preferredBait: ['shrimp'],
    scenes: ['coast'],
    baseProbability: 0.03,
    emoji: '🦈'
  },
  bigShark: {
    id: 'bigShark',
    name: '大鲨鱼',
    weightRange: [20, 50],
    pricePerKg: 100,
    preferredBait: ['shrimp', 'glow'],
    scenes: ['coast', 'abyss'],
    baseProbability: 0.02,
    emoji: '🦖'
  },
  abyssKing: {
    id: 'abyssKing',
    name: '深渊鱼王',
    weightRange: [50, 100],
    pricePerKg: 300,
    preferredBait: ['golden'],
    scenes: ['abyss'],
    baseProbability: 0.01,
    emoji: '👑'
  }
};

// 场景数据
export const SCENES: Record<string, SceneConfig> = {
  sakura: {
    id: 'sakura',
    name: '樱花小溪',
    emoji: '🌸',
    unlockCondition: 0,
    visualTheme: '粉色樱花飘落，木质小桥',
    fishPool: ['trash', 'smallCrucian', 'grassCarp', 'goldfish'],
    specialMechanic: '新手保护期，断竿率降低',
    trashRate: 0.1,
    snakeRate: 0.05
  },
  moonlight: {
    id: 'moonlight',
    name: '月光湖泊',
    emoji: '🌙',
    unlockCondition: 2000,
    visualTheme: '夜晚湖面反光，萤火虫',
    fishPool: ['trash', 'smallCrucian', 'bigCrucian', 'carp', 'grassCarp', 'glowFish', 'goldfish'],
    specialMechanic: '夜间模式：必须使用发光饵才能钓到稀有鱼',
    trashRate: 0.08,
    snakeRate: 0.03
  },
  coast: {
    id: 'coast',
    name: '蔚蓝海岸',
    emoji: '🌊',
    unlockCondition: 8000,
    visualTheme: '海浪拍打，海鸥飞翔，远处有船',
    fishPool: ['trash', 'carp', 'snakehead', 'smallShark', 'bigShark', 'goldfish'],
    specialMechanic: '潮汐系统：涨潮时大鱼概率+30%，退潮时垃圾增多',
    trashRate: 0.05,
    snakeRate: 0
  },
  abyss: {
    id: 'abyss',
    name: '深渊裂缝',
    emoji: '🌌',
    unlockCondition: 20000,
    visualTheme: '紫黑色水域，闪电，神秘石碑',
    fishPool: ['glowFish', 'bigShark', 'abyssKing', 'goldfish'],
    specialMechanic: '深渊诅咒：每次钓鱼有10%概率被地震打断，损失当前鱼饵',
    trashRate: 0,
    snakeRate: 0
  }
};

// 垃圾/陷阱数据
export const TRASHES: Record<string, TrashConfig> = {
  shoe: {
    id: 'shoe',
    name: '破鞋',
    penalty: 20,
    emoji: '👟'
  },
  can: {
    id: 'can',
    name: '破罐头',
    penalty: 30,
    emoji: '🥫'
  },
  snake: {
    id: 'snake',
    name: '蛇',
    penalty: 50,
    emoji: '🐍'
  }
};

// 雷达数据
export const RADARS: RadarConfig[] = [
  {
    level: 0,
    name: '无',
    price: 0,
    function: '盲钓'
  },
  {
    level: 1,
    name: '基础雷达',
    price: 600,
    function: '显示鱼群密度（高/中/低）'
  },
  {
    level: 2,
    name: '进阶雷达',
    price: 1800,
    function: '显示最大可能鱼重范围'
  },
  {
    level: 3,
    name: '专业雷达',
    price: 4500,
    function: '显示鱼种概率分布饼图'
  }
];

// 克莱尔表情数据
export const EMOTIONS: Record<string, EmotionConfig> = {
  waiting: {
    id: 'waiting',
    emoji: '😊',
    bubbleText: '鱼儿快来~',
    animation: 'gentle_sway'
  },
  curious: {
    id: 'curious',
    emoji: '🤔',
    bubbleText: '有动静？',
    animation: 'lean_forward'
  },
  focused: {
    id: 'focused',
    emoji: '😮',
    bubbleText: '在试探呢...',
    animation: 'grip_tight'
  },
  excited: {
    id: 'excited',
    emoji: '😲',
    bubbleText: '就是现在！',
    animation: 'rod_up'
  },
  happy: {
    id: 'happy',
    emoji: '😆',
    bubbleText: '钓到啦！',
    animation: 'jump_celebrate'
  },
  sad: {
    id: 'sad',
    emoji: '😭',
    bubbleText: '呜呜跑掉了...',
    animation: 'head_down'
  },
  worried: {
    id: 'worried',
    emoji: '😰',
    bubbleText: '竿子要断啦！',
    animation: 'sweat_shake'
  },
  broken: {
    id: 'broken',
    emoji: '💔',
    bubbleText: '我的竿子——！',
    animation: 'fall_cry'
  },
  scared: {
    id: 'scared',
    emoji: '😱',
    bubbleText: '蛇啊啊啊！',
    animation: 'jump_scared'
  },
  star: {
    id: 'star',
    emoji: '🤩',
    bubbleText: '是金鱼！发财啦！',
    animation: 'star_eyes'
  },
  cold: {
    id: 'cold',
    emoji: '🥶',
    bubbleText: '救、救命——！',
    animation: 'shiver_wet'
  }
};

// 成就数据
export const ACHIEVEMENTS: AchievementConfig[] = [
  {
    id: 'firstCatch',
    name: '克莱尔的第一次',
    condition: '首次钓到鱼',
    reward: '解锁克莱尔表情包贴纸',
    emoji: '🎣'
  },
  {
    id: 'snakeMaster',
    name: '蛇蛇惊吓',
    condition: '累计钓到10条蛇',
    reward: '蛇变成宠物（不再扣钱，收藏用）',
    emoji: '🐍'
  },
  {
    id: 'goldfishHunter',
    name: '金鱼猎人',
    condition: '钓到50条金鱼',
    reward: '金鱼出现率永久+5%',
    emoji: '🐟'
  },
  {
    id: 'rodCollector',
    name: '竿竿收藏家',
    condition: '拥有过所有等级钓竿',
    reward: '解锁皮肤"黄金克莱尔"',
    emoji: '👑'
  },
  {
    id: 'abyssConqueror',
    name: '深渊征服者',
    condition: '钓到鱼王',
    reward: '解锁隐藏场景"星空鱼塘"',
    emoji: '🌌'
  },
  {
    id: 'comboMaster',
    name: '连击大师',
    condition: '达成15连击',
    reward: '起始资金+¥100（新游戏）',
    emoji: '🔥'
  },
  {
    id: 'moneySaver',
    name: '省钱达人',
    condition: '不买雷达赚到¥5000',
    reward: '雷达价格永久-20%',
    emoji: '💰'
  },
  {
    id: 'brokenWarrior',
    name: '断竿勇士',
    condition: '断竿10次',
    reward: '断竿时保留鱼饵概率+10%',
    emoji: '💔'
  }
];

// 游戏常量
export const GAME_CONSTANTS = {
  INITIAL_MONEY: 300,
  MIN_SURVIVAL_MONEY: 50,
  COMBO_BONUS_3: 0.2,
  COMBO_BONUS_5: 'goldfish',
  COMBO_BONUS_7: 0.5,
  COMBO_BONUS_10: 500,
  RESCUE_TRIGGER_MONEY: 80,
  RESCUE_TRIGGER_INVENTORY: 150,
  BACKLUCK_SHARK_CHANCE: 0.3,
  ABYSS_EARTHQUAKE_CHANCE: 0.1,
  TIDE_HIGH_DURATION: 120,
  TIDE_NORMAL_DURATION: 60,
  TIDE_LOW_DURATION: 120,
  TIDE_HIGH_BONUS: 0.3,
  TIDE_LOW_PENALTY: 0.3
};
