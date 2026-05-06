// ===== 全局异常处理 =====
window.onerror = function(msg, url, line, col, error) {
  console.error('[ERROR] 全局错误 - ', msg, ' | 位置: 第' + line + '行');
  console.error('[ERROR] 堆栈: ', error ? error.stack : '无堆栈信息');
  return false;
};

window.onunhandledrejection = function(e) {
  console.error('[ERROR] 未处理的Promise拒绝: ', e.reason);
};

// ===== 50种花朵数据 =====
const FLOWERS_DB = [
  { id: 1, name: "玫瑰", family: "蔷薇科", lang: "爱情、热恋", feature: "带刺的灌木，花瓣层叠，芳香浓郁，是表达爱意的经典花卉", color: "#E74C3C", accent: "#C0392B" },
  { id: 2, name: "郁金香", family: "百合科", lang: "爱的告白、祝福", feature: "杯状花，色彩丰富，荷兰国花", color: "#F39C12", accent: "#D68910" },
  { id: 3, name: "向日葵", family: "菊科", lang: "忠诚、热爱", feature: "大型黄色花盘，会追随太阳转动", color: "#F1C40F", accent: "#D4AC0D" },
  { id: 4, name: "薰衣草", family: "唇形科", lang: "等待爱情、纯洁", feature: "紫色穗状花序，香气怡人", color: "#9B59B6", accent: "#7D3C98" },
  { id: 5, name: "牡丹", family: "芍药科", lang: "富贵、圆满", feature: "大型重瓣花，国色天香", color: "#FF6B9D", accent: "#E84393" },
  { id: 6, name: "樱花", family: "蔷薇科", lang: "生命、幸福", feature: "粉色五瓣花，漫天飞舞如雪", color: "#FFB7C5", accent: "#FF91A4" },
  { id: 7, name: "莲花", family: "睡莲科", lang: "纯洁、高尚", feature: "水生花卉，出淤泥而不染", color: "#E8DAEF", accent: "#D7BDE2" },
  { id: 8, name: "雏菊", family: "菊科", lang: "纯洁的美、暗恋", feature: "小型头状花，清新可爱", color: "#FFFFFF", accent: "#FDFEFE" },
  { id: 9, name: "百合", family: "百合科", lang: "百年好合", feature: "喇叭形花朵，香气浓郁", color: "#FFF5E1", accent: "#FAEBD7" },
  { id: 10, name: "风信子", family: "风信子科", lang: "忘记悲伤", feature: "密集穗状花序，芳香四溢", color: "#7D3C98", accent: "#6C3483" },
  { id: 11, name: "梅花", family: "蔷薇科", lang: "坚强、高洁", feature: "冬末春初开放，迎雪傲立", color: "#FF7675", accent: "#E74C3C" },
  { id: 12, name: "菊花", family: "菊科", lang: "高洁、长寿", feature: "品种繁多，秋季节花", color: "#FDCB6E", accent: "#F39C12" },
  { id: 13, name: "兰花", family: "兰科", lang: "淡泊、高雅", feature: "花中君子，清香幽远", color: "#81ECEC", accent: "#00CEC9" },
  { id: 14, name: "月季", family: "蔷薇科", lang: "幸福、光荣", feature: "月月开花，品种繁多", color: "#FF9FF3", accent: "#FD79A8" },
  { id: 15, name: "杜鹃", family: "杜鹃花科", lang: "爱的喜悦", feature: "漏斗形花，又名映山红", color: "#E17055", accent: "#D35400" },
  { id: 16, name: "山茶花", family: "山茶科", lang: "理想的爱", feature: "花期长，冬春季开放", color: "#D63031", accent: "#C0392B" },
  { id: 17, name: "桂花", family: "木犀科", lang: "吉祥、美好", feature: "金黄或银白，香飘十里", color: "#FDCB6E", accent: "#E67E22" },
  { id: 18, name: "水仙", family: "石蒜科", lang: "自恋、陶醉", feature: "清雅芳香，凌波仙子", color: "#FFFDE7", accent: "#FFF9C4" },
  { id: 19, name: "紫藤", family: "豆科", lang: "沉迷、缠绵", feature: "紫色蝶形花，如万千紫蝶飞舞", color: "#A29BFE", accent: "#6C5CE7" },
  { id: 20, name: "木香", family: "蔷薇科", lang: "消遣、英雄气息", feature: "白色或黄色，攀援藤本", color: "#FFFEF0", accent: "#FFF8DC" },
  { id: 21, name: "铁线莲", family: "毛茛科", lang: "高洁、心之美", feature: "藤本皇后，花大色艳", color: "#A8E6CF", accent: "#76D7C4" },
  { id: 22, name: "绣球", family: "虎耳草科", lang: "团圆、美满", feature: "大型球形花序，颜色丰富", color: "#74B9FF", accent: "#5DADE2" },
  { id: 23, name: "鸢尾", family: "鸢尾科", lang: "爱的使者", feature: "蓝紫色蝶形花，法国国花", color: "#6C5CE7", accent: "#5B2C6F" },
  { id: 24, name: "桔梗", family: "桔梗科", lang: "永恒的爱", feature: "蓝色钟形花，花苞如小灯笼", color: "#A29BFE", accent: "#8E7CC3" },
  { id: 25, name: "茉莉", family: "木犀科", lang: "忠贞、友谊", feature: "白色小香花，极芳香", color: "#FFFFFF", accent: "#FAFAFA" },
  { id: 26, name: "紫罗兰", family: "十字花科", lang: "永恒的美", feature: "小型四瓣花，香气优雅", color: "#A29BFE", accent: "#9B59B6" },
  { id: 27, name: "芍药", family: "芍药科", lang: "情有所钟", feature: "与牡丹相似，被誉为花相", color: "#FFEAA7", accent: "#F9CA24" },
  { id: 28, name: "海棠", family: "蔷薇科", lang: "温和、游子思乡", feature: "花姿潇洒，有花贵妃之称", color: "#FFB8D0", accent: "#F48FB1" },
  { id: 29, name: "桃花", family: "蔷薇科", lang: "爱情、宏图大展", feature: "粉红色五瓣，春天代表花卉", color: "#FF6B81", accent: "#E74C3C" },
  { id: 30, name: "梨花", family: "蔷薇科", lang: "纯情、寂寞", feature: "白色五瓣，如雪似玉", color: "#FFFFFF", accent: "#F8F8FF" },
  { id: 31, name: "杏花", family: "蔷薇科", lang: "少女的爱", feature: "粉白色，胭脂红蕾", color: "#FFCCCC", accent: "#FFAAAA" },
  { id: 32, name: "玉兰", family: "木兰科", lang: "报恩、纯洁", feature: "大型白色花朵，先花后叶", color: "#FFFFFF", accent: "#F5F5F5" },
  { id: 33, name: "丁香", family: "木犀科", lang: "忧愁、思念", feature: "小型四瓣花，芳香四溢", color: "#D2B4DE", accent: "#BB8FCE" },
  { id: 34, name: "迎春花", family: "木犀科", lang: "希望、活力", feature: "金黄色，先叶开放", color: "#F9CA24", accent: "#F39C12" },
  { id: 35, name: "凌霄花", family: "紫葳科", lang: "攀附、敬佩", feature: "橙红色漏斗形，攀援而上", color: "#E17055", accent: "#CA6F1E" },
  { id: 36, name: "金银花", family: "忍冬科", lang: "鸳鸯成对", feature: "初白后黄，一蒂二花", color: "#FDFEBD", accent: "#FCF3CF" },
  { id: 37, name: "蔷薇", family: "蔷薇科", lang: "爱情、美好", feature: "攀援灌木，繁花似锦", color: "#FFB3BA", accent: "#FF91A4" },
  { id: 38, name: "珊瑚藤", family: "蓼科", lang: "爱的链锁", feature: "粉红色藤本，花期长", color: "#FFB3BA", accent: "#FF8A80" },
  { id: 39, name: "牵牛花", family: "旋花科", lang: "爱情、冷静", feature: "喇叭形，晨开午谢", color: "#A8E6CF", accent: "#7DCEA0" },
  { id: 40, name: "波斯菊", family: "菊科", lang: "少女的心", feature: "又名秋英，五颜六色", color: "#FDA7DF", accent: "#BB8FCE" },
  { id: 41, name: "大丽花", family: "菊科", lang: "大方、富丽", feature: "大型重瓣花，色彩艳丽", color: "#FF6B6B", accent: "#E74C3C" },
  { id: 42, name: "仙客来", family: "报春花科", lang: "喜迎贵客", feature: "兔耳形花瓣，冬季名花", color: "#FF7675", accent: "#E74C3C" },
  { id: 43, name: "鹤望兰", family: "芭蕉科", lang: "自由、幸福", feature: "花形似飞鸟，又名天堂鸟", color: "#FFB347", accent: "#FF8C00" },
  { id: 44, name: "朱顶红", family: "石蒜科", lang: "渴望被爱", feature: "喇叭形大花，红白粉色", color: "#FF6B6B", accent: "#E53935" },
  { id: 45, name: "三色堇", family: "堇菜科", lang: "思念、爱的告白", feature: "三色花瓣，似猫脸", color: "#A29BFE", accent: "#8E7CC3" },
  { id: 46, name: "虎刺梅", family: "大戟科", lang: "忠诚、勇敢", feature: "小型红色花，有刺", color: "#E74C3C", accent: "#C0392B" },
  { id: 47, name: "长春花", family: "夹竹桃科", lang: "愉快的回忆", feature: "又名日日春，四季花开", color: "#FF9FF3", accent: "#FD79A8" },
  { id: 48, name: "虞美人", family: "罂粟科", lang: "生死别离", feature: "轻盈飘逸，似蝶飞舞", color: "#FF7675", accent: "#E74C3C" },
  { id: 49, name: "格桑花", family: "菊科", lang: "幸福时光", feature: "又名秋英，藏区象征幸福", color: "#FDA7DF", accent: "#D2B4DE" },
  { id: 50, name: "铃兰", family: "百合科", lang: "幸福归来", feature: "白色小铃铛形花，芳香", color: "#FFFFFF", accent: "#F0FFF0" },
  { id: 51, name: "大王花", family: "大花草科", lang: "不拘小节、独自流浪", feature: "世界最大的花，直径可达1米，重达7公斤。红褐色五瓣，散发腐肉臭味吸引苍蝇授粉。寄生植物，无根无叶，生长于东南亚热带雨林。", color: "#8B4513", accent: "#5D3A1A" },
];

// ===== 游戏状态 =====
const state = {
  game: 1,              // 第几盘（从1开始）
  turn: 1,             // 本盘内的第几轮（从1开始）
  playerWins: 0,        // 玩家赢的盘数
  npcWins: 0,          // NPC赢的盘数
  totalFlowers: 10,     // 本盘花朵总数
  uglyCount: 1,        // 本盘丑花数量
  flowers: [],
  uglyFlowers: new Set(),
  clickedFlowers: new Set(),
  isPlayerTurn: true,  // 当前轮的先手是谁
  gameActive: false,
  cardCloseCallback: null,
  currentPicker: null,  // 当前是谁在选花（'player' 或 'npc'）
  firstPickerThisTurn: null,  // 本轮的先手
};

let flowerStyleIdx = 0;

// ===== 大王花SVG（丑花） =====
function generateUglyFlowerSVG(size) {
  return `<svg viewBox="0 0 60 55" width="${size}" height="${size * 0.9}">
    <ellipse cx="30" cy="14" rx="13" ry="10" fill="#8B4513" stroke="#5D3A1A" stroke-width="0.8" transform="rotate(0 30 22)"/>
    <ellipse cx="30" cy="14" rx="13" ry="10" fill="#A0522D" stroke="#5D3A1A" stroke-width="0.8" transform="rotate(72 30 22)"/>
    <ellipse cx="30" cy="14" rx="13" ry="10" fill="#8B4513" stroke="#5D3A1A" stroke-width="0.8" transform="rotate(144 30 22)"/>
    <ellipse cx="30" cy="14" rx="13" ry="10" fill="#A0522D" stroke="#5D3A1A" stroke-width="0.8" transform="rotate(216 30 22)"/>
    <ellipse cx="30" cy="14" rx="13" ry="10" fill="#8B4513" stroke="#5D3A1A" stroke-width="0.8" transform="rotate(288 30 22)"/>
    <circle cx="28" cy="12" r="1.5" fill="#5D3A1A" opacity="0.6"/>
    <circle cx="33" cy="15" r="1" fill="#5D3A1A" opacity="0.6"/>
    <circle cx="25" cy="16" r="1.2" fill="#5D3A1A" opacity="0.5"/>
    <circle cx="35" cy="13" r="1" fill="#5D3A1A" opacity="0.5"/>
    <circle cx="30" cy="10" r="1.3" fill="#5D3A1A" opacity="0.6"/>
    <circle cx="30" cy="22" r="12" fill="#CD853F"/>
    <circle cx="30" cy="22" r="10" fill="#B87333"/>
    <circle cx="30" cy="13" r="2" fill="#8B4513"/>
    <circle cx="23" cy="17" r="1.8" fill="#8B4513"/>
    <circle cx="37" cy="17" r="1.8" fill="#8B4513"/>
    <circle cx="25" cy="23" r="1.6" fill="#8B4513"/>
    <circle cx="35" cy="23" r="1.6" fill="#8B4513"/>
    <circle cx="26" cy="28" r="1.4" fill="#8B4513"/>
    <circle cx="34" cy="28" r="1.4" fill="#8B4513"/>
    <circle cx="30" cy="30" r="1.5" fill="#8B4513"/>
    <circle cx="30" cy="22" r="5" fill="#6B3A1F"/>
    <circle cx="30" cy="22" r="3" fill="#4A2511"/>
    <path d="M 15 8 Q 12 5 15 2" stroke="#9E9E9E" stroke-width="0.8" fill="none" opacity="0.4"/>
    <path d="M 45 8 Q 48 5 45 2" stroke="#9E9E9E" stroke-width="0.8" fill="none" opacity="0.4"/>
    <path d="M 30 2 Q 30 -1 30 2" stroke="#9E9E9E" stroke-width="0.8" fill="none" opacity="0.4"/>
    <circle cx="13" cy="6" r="1.2" fill="#424242"/>
    <circle cx="47" cy="6" r="1.2" fill="#424242"/>
  </svg>`;
}

// ===== 花朵真实图片映射（用于图鉴和知识卡片） =====
const FLOWER_IMAGES = {
  '玫瑰': 'images/rose.jpg',
  '郁金香': 'images/tulip.jpg',
  '向日葵': 'images/sunflower.jpg',
  '薰衣草': 'images/lavender.jpg',
  '牡丹': 'images/peony.jpg',
  '樱花': 'images/sakura.jpg',
  '莲花': 'images/lotus.jpg',
  '雏菊': 'images/daisy2.jpg',
  '百合': 'images/lily.jpg',
  '绣球': 'images/hydrangea.jpg',
  '茉莉': 'images/jasmine.jpg',
  '杏花': 'images/plum.jpg',
  '菊花': 'images/chrysanthemum.jpg',
  '兰花': 'images/orchid.jpg',
  '虞美人': 'images/carnation.jpg',
  '格桑花': 'images/dandelion.jpg',
  '大王花': 'images/rafflesia.jpg',
  '风信子': 'images/hyacinth.jpg',
  '梅花': 'images/plum_blossom.jpg',
  '山茶花': 'images/camellia.jpg',
  '桂花': 'images/osmanthus.jpg',
  '水仙': 'images/narcissus.jpg',
  '紫藤': 'images/wisteria.jpg',
  '鸢尾': 'images/iris.jpg',
  '紫罗兰': 'images/violet.jpg',
  '芍药': 'images/peony2.jpg',
  '海棠': 'images/begonia.jpg',
  '桃花': 'images/peach_blossom.jpg',
  '梨花': 'images/pear_blossom.jpg',
  '玉兰': 'images/magnolia.jpg',
  '丁香': 'images/lilac.jpg',
  '迎春花': 'images/forsythia.jpg',
  '凌霄花': 'images/trumpet_vine.jpg',
  '金银花': 'images/honeysuckle.jpg',
  '蔷薇': 'images/sweet_pea.jpg',
  '珊瑚藤': 'images/coral_plant.jpg',
  '牵牛花': 'images/morning_glory.jpg',
  '波斯菊': 'images/cosmos.jpg',
  '大丽花': 'images/dahlia.jpg',
  '仙客来': 'images/cyclamen.jpg',
  '鹤望兰': 'images/bird_paradise.jpg',
  '朱顶红': 'images/amaryllis.jpg',
  '三色堇': 'images/pansy.jpg',
  '虎刺梅': 'images/christmas_cherry.jpg',
  '长春花': 'images/periwinkle.jpg',
  '铃兰': 'images/lily_of_valley.jpg',
  '铁线莲': 'images/clematis.jpg',
  '桔梗': 'images/bellflower.jpg',
  '木香': 'images/moxa.jpg',
};

// ===== 获取真实图片路径 =====
function getFlowerImagePath(name) {
  return FLOWER_IMAGES[name] || null;
}

// ===== 游戏用随机花朵SVG - 所有花造型相同，颜色随机 =====
var flowerColorPalette = [
  '#FFB7C5', '#FF91A4', '#FF6B9D', '#E84393',  // 粉色系
  '#F39C12', '#F1C40F', '#FFD700', '#D4AC0D',    // 黄色系
  '#9B59B6', '#8E44AD', '#7D3C98', '#6C3483',    // 紫色系
  '#3498DB', '#2980B9', '#1ABC9C', '#16A085',    // 蓝色系
  '#E74C3C', '#C0392B', '#E67E22', '#D35400',    // 红色系
  '#FFFFFF', '#FFF5E1', '#FDEDEC', '#FDEBD0',    // 白色系
  '#85C1E9', '#AED6F1', '#A9CCE3', '#7FB3D5',    // 浅蓝色系
  '#F5B7B1', '#FADBD8', '#F1948A', '#E6B0AA',    // 浅红色系
];

function makeGameFlowerSVG(size) {
  // 随机选一个可爱颜色
  var c = flowerColorPalette[Math.floor(Math.random() * flowerColorPalette.length)];
  // 深色版本作为边框
  var d = adjustColor(c, -30);
  
  // 所有花用同一种可爱5瓣花造型
  return '<svg viewBox="0 0 40 48" width="' + size + '" height="' + (size * 1.2) + '">' +
    '<line x1="20" y1="48" x2="20" y2="32" stroke="#388E3C" stroke-width="2.5" stroke-linecap="round"/>' +
    '<ellipse cx="13" cy="40" rx="6" ry="2.5" fill="#43A047" transform="rotate(-35 13 40)"/>' +
    '<ellipse cx="27" cy="39" rx="6" ry="2.5" fill="#43A047" transform="rotate(35 27 39)"/>' +
    '<circle cx="20" cy="14" r="9" fill="' + c + '" stroke="' + d + '" stroke-width="0.5"/>' +
    '<circle cx="11" cy="22" r="8" fill="' + c + '" stroke="' + d + '" stroke-width="0.5"/>' +
    '<circle cx="29" cy="22" r="8" fill="' + c + '" stroke="' + d + '" stroke-width="0.5"/>' +
    '<circle cx="13" cy="30" r="7" fill="' + c + '" stroke="' + d + '" stroke-width="0.5"/>' +
    '<circle cx="27" cy="30" r="7" fill="' + c + '" stroke="' + d + '" stroke-width="0.5"/>' +
    '<circle cx="20" cy="22" r="6" fill="#FFD700"/>' +
    '<circle cx="18" cy="20" r="1.2" fill="#FFA000"/><circle cx="22" cy="20" r="1.2" fill="#FFA000"/>' +
    '<circle cx="20" cy="23" r="1.2" fill="#FFA000"/><circle cx="17" cy="22" r="0.8" fill="#FFA000"/>' +
    '</svg>';
}

// 颜色调整函数（变深或变浅）
function adjustColor(hex, amount) {
  var num = parseInt(hex.slice(1), 16);
  var r = Math.min(255, Math.max(0, (num >> 16) + amount));
  var g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
  var b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
  return '#' + (0x1000000 + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// ===== 普通花SVG - 5种可爱风格轮流 =====
function makeFlowerSVG(data, size) {
  const c = data.color, d = data.accent;
  const s = flowerStyleIdx++ % 5;

  if (s === 0) {
    // 经典5瓣花
    return `<svg viewBox="0 0 40 48" width="${size}" height="${size*1.2}">
      <line x1="20" y1="48" x2="20" y2="32" stroke="#388E3C" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="13" cy="40" rx="6" ry="2.5" fill="#43A047" transform="rotate(-35 13 40)"/>
      <ellipse cx="27" cy="39" rx="6" ry="2.5" fill="#43A047" transform="rotate(35 27 39)"/>
      <circle cx="20" cy="14" r="9" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <circle cx="11" cy="22" r="8" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <circle cx="29" cy="22" r="8" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <circle cx="13" cy="30" r="7" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <circle cx="27" cy="30" r="7" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <circle cx="20" cy="22" r="6" fill="#FFD700"/>
      <circle cx="18" cy="20" r="1.2" fill="#FFA000"/><circle cx="22" cy="20" r="1.2" fill="#FFA000"/>
      <circle cx="20" cy="23" r="1.2" fill="#FFA000"/><circle cx="17" cy="22" r="0.8" fill="#FFA000"/>
    </svg>`;
  } else if (s === 1) {
    // 郁金香杯形
    return `<svg viewBox="0 0 40 50" width="${size}" height="${size*1.25}">
      <line x1="20" y1="50" x2="20" y2="28" stroke="#388E3C" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="12" cy="42" rx="7" ry="3" fill="#43A047" transform="rotate(-25 12 42)"/>
      <ellipse cx="28" cy="40" rx="7" ry="3" fill="#43A047" transform="rotate(25 28 40)"/>
      <ellipse cx="20" cy="18" rx="11" ry="14" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <ellipse cx="12" cy="20" rx="6" ry="12" fill="${c}" stroke="${d}" stroke-width="0.5" transform="rotate(-15 12 20)"/>
      <ellipse cx="28" cy="20" rx="6" ry="12" fill="${c}" stroke="${d}" stroke-width="0.5" transform="rotate(15 28 20)"/>
      <path d="M 20 8 Q 18 14 20 20" stroke="${d}" stroke-width="0.5" fill="none" opacity="0.5"/>
      <ellipse cx="20" cy="12" rx="3" ry="2" fill="#FFD700" opacity="0.8"/>
    </svg>`;
  } else if (s === 2) {
    // 向日葵大盘花
    return `<svg viewBox="0 0 44 52" width="${size}" height="${size*1.18}">
      <line x1="22" y1="52" x2="22" y2="34" stroke="#388E3C" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="13" cy="46" rx="8" ry="3" fill="#43A047" transform="rotate(-30 13 46)"/>
      <ellipse cx="31" cy="44" rx="8" ry="3" fill="#43A047" transform="rotate(30 31 44)"/>
      <ellipse cx="22" cy="8" rx="2.5" ry="9" fill="${c}" stroke="${d}" stroke-width="0.3" transform="rotate(0 22 22)"/>
      <ellipse cx="22" cy="8" rx="2.5" ry="9" fill="${c}" stroke="${d}" stroke-width="0.3" transform="rotate(45 22 22)"/>
      <ellipse cx="22" cy="8" rx="2.5" ry="9" fill="${c}" stroke="${d}" stroke-width="0.3" transform="rotate(90 22 22)"/>
      <ellipse cx="22" cy="8" rx="2.5" ry="9" fill="${c}" stroke="${d}" stroke-width="0.3" transform="rotate(135 22 22)"/>
      <ellipse cx="22" cy="8" rx="2.5" ry="9" fill="${c}" stroke="${d}" stroke-width="0.3" transform="rotate(180 22 22)"/>
      <ellipse cx="22" cy="8" rx="2.5" ry="9" fill="${c}" stroke="${d}" stroke-width="0.3" transform="rotate(225 22 22)"/>
      <ellipse cx="22" cy="8" rx="2.5" ry="9" fill="${c}" stroke="${d}" stroke-width="0.3" transform="rotate(270 22 22)"/>
      <ellipse cx="22" cy="8" rx="2.5" ry="9" fill="${c}" stroke="${d}" stroke-width="0.3" transform="rotate(315 22 22)"/>
      <circle cx="22" cy="22" r="11" fill="#5D4037"/><circle cx="22" cy="22" r="9" fill="#4E342E"/>
      <circle cx="19" cy="19" r="1.5" fill="#3E2723"/><circle cx="25" cy="19" r="1.5" fill="#3E2723"/>
      <circle cx="22" cy="23" r="1.5" fill="#3E2723"/><circle cx="18" cy="24" r="1.2" fill="#3E2723"/>
      <circle cx="26" cy="24" r="1.2" fill="#3E2723"/>
    </svg>`;
  } else if (s === 3) {
    // 绣球球形
    return `<svg viewBox="0 0 40 50" width="${size}" height="${size*1.25}">
      <line x1="20" y1="50" x2="20" y2="30" stroke="#388E3C" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="12" cy="44" rx="7" ry="2.5" fill="#43A047" transform="rotate(-30 12 44)"/>
      <ellipse cx="28" cy="43" rx="7" ry="2.5" fill="#43A047" transform="rotate(30 28 43)"/>
      <circle cx="20" cy="18" r="7" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <circle cx="13" cy="14" r="6" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <circle cx="27" cy="14" r="6" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <circle cx="15" cy="23" r="6" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <circle cx="25" cy="23" r="6" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <circle cx="10" cy="20" r="5" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <circle cx="30" cy="20" r="5" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <circle cx="20" cy="20" r="5" fill="${d}" opacity="0.5"/>
      <circle cx="17" cy="15" r="1.5" fill="white" opacity="0.4"/>
      <circle cx="23" cy="18" r="1" fill="white" opacity="0.3"/>
    </svg>`;
  } else {
    // 牵牛花喇叭形
    return `<svg viewBox="0 0 42 50" width="${size}" height="${size*1.2}">
      <line x1="21" y1="50" x2="21" y2="32" stroke="#388E3C" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="13" cy="44" rx="6" ry="2.5" fill="#43A047" transform="rotate(-30 13 44)"/>
      <ellipse cx="29" cy="42" rx="6" ry="2.5" fill="#43A047" transform="rotate(30 29 42)"/>
      <ellipse cx="21" cy="20" rx="14" ry="16" fill="${c}" stroke="${d}" stroke-width="0.5"/>
      <ellipse cx="21" cy="20" rx="8" ry="10" fill="${d}" opacity="0.4"/>
      <path d="M 10 18 Q 8 22 12 26" stroke="${d}" stroke-width="0.8" fill="none" opacity="0.6"/>
      <path d="M 32 18 Q 34 22 30 26" stroke="${d}" stroke-width="0.8" fill="none" opacity="0.6"/>
      <ellipse cx="21" cy="8" rx="4" ry="3" fill="#43A047" transform="rotate(0 21 8)"/>
    </svg>`;
  }
}

// ===== 花知识卡片SVG或图片（小图标）=====
function makeFlowerIcon(data) {
  // 优先用真实图片
  const imgPath = FLOWER_IMAGES[data.name];
  if (imgPath) {
    return `<img src="${imgPath}" width="60" height="60" style="border-radius:8px;object-fit:cover;">`;
  }
  const c = data.color, d = data.accent;
  return `<svg viewBox="0 0 60 60" width="60" height="60">
    <circle cx="30" cy="22" r="9" fill="${c}" stroke="${d}" stroke-width="0.8"/>
    <circle cx="19" cy="30" r="8" fill="${c}" stroke="${d}" stroke-width="0.8"/>
    <circle cx="41" cy="30" r="8" fill="${c}" stroke="${d}" stroke-width="0.8"/>
    <circle cx="22" cy="38" r="7" fill="${c}" stroke="${d}" stroke-width="0.8"/>
    <circle cx="38" cy="38" r="7" fill="${c}" stroke="${d}" stroke-width="0.8"/>
    <circle cx="30" cy="30" r="7" fill="#FFD700"/>
    <circle cx="27" cy="28" r="1.5" fill="#FFA000"/>
    <circle cx="33" cy="28" r="1.5" fill="#FFA000"/>
    <circle cx="30" cy="32" r="1.5" fill="#FFA000"/>
  </svg>`;
}

// ===== 花瓣飘落动画 =====
function createPetals() {
  const container = document.getElementById('petals-container');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (5 + Math.random() * 5) + 's';
    p.style.animationDelay = Math.random() * 6 + 's';
    const sz = 6 + Math.random() * 8;
    p.style.width = sz + 'px';
    p.style.height = sz + 'px';
    p.style.background = ['#FFB7C5','#FF91A4','#FFFFFF','#FFD3E0','#FFC0CB'][Math.floor(Math.random()*5)];
    container.appendChild(p);
  }
}

// ===== 生成花朵布局 =====
function generateFlowers() {
  const field = document.getElementById('flower-field');
  if (!field) return;
  field.innerHTML = '';
  state.flowers = [];
  state.uglyFlowers.clear();
  state.clickedFlowers.clear();

  // 随机选丑花位置
  const uglyIndices = new Set();
  while (uglyIndices.size < state.uglyCount) {
    uglyIndices.add(Math.floor(Math.random() * state.totalFlowers));
  }
  uglyIndices.forEach(i => state.uglyFlowers.add(i));

  // 从50种花中随机选
  const shuffled = [...FLOWERS_DB].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, state.totalFlowers - state.uglyCount);

  // 混合丑花和普通花
  const allItems = [];
  let fi = 0;
  for (let i = 0; i < state.totalFlowers; i++) {
    if (uglyIndices.has(i)) {
      allItems.push({ isUgly: true });
    } else {
      allItems.push({ isUgly: false, data: selected[fi++] });
    }
  }
  allItems.sort(() => Math.random() - 0.5);

  // 中心向外扩散布局
  var fw = field.offsetWidth || 380;
  var fh = field.offsetHeight || 480;
  var sz = state.totalFlowers > 20 ? 36 : 44;
  
  // 中心点
  var centerX = fw / 2;
  var centerY = fh / 2;
  
  // 生成螺旋线上的位置（从中心向外扩散）
  var positions = [];
  var angle = 0;
  var radius = 0;
  var angleStep = 0.5; // 螺旋角度步进
  var radiusStep = 8;  // 半径步进
  
  for (var i = 0; i < state.totalFlowers; i++) {
    // 计算螺旋位置
    var x = centerX + Math.cos(angle) * radius;
    var y = centerY + Math.sin(angle) * radius;
    
    // 添加随机扰动
    x += (Math.random() - 0.5) * 20;
    y += (Math.random() - 0.5) * 20;
    
    // 检查是否在边界内
    var margin = 30;
    if (x < margin) x = margin;
    if (x > fw - margin) x = fw - margin;
    if (y < margin) y = margin;
    if (y > fh - margin) y = fh - margin;
    
    // 检查与已有点的最小距离
    var minDist = sz + 10;
    var tooClose = false;
    for (var j = 0; j < positions.length; j++) {
      var dx = positions[j].x - x;
      var dy = positions[j].y - y;
      if (Math.sqrt(dx*dx + dy*dy) < minDist) {
        tooClose = true;
        break;
      }
    }
    
    // 如果太近，尝试调整位置
    if (tooClose) {
      x = centerX + (Math.random() - 0.5) * fw * 0.7;
      y = centerY + (Math.random() - 0.5) * fh * 0.7;
      x = Math.max(margin, Math.min(fw - margin, x));
      y = Math.max(margin, Math.min(fh - margin, y));
    }
    
    positions.push({x: x, y: y});
    
    // 更新螺旋参数
    angle += angleStep;
    radius += radiusStep * (0.1 + i * 0.02);
  }

  allItems.forEach((item, i) => {
    var pos = positions[i];
    var x = pos.x - sz / 2;
    var y = pos.y - sz / 2;

    const div = document.createElement('div');
    div.className = 'flower';
    div.style.left = x + 'px';
    div.style.top = y + 'px';
    div.style.animationDelay = (Math.random() * 2) + 's';

    // 所有花都用随机颜色的同款可爱花造型（丑花也不例外，看不出来）
    div.innerHTML = makeGameFlowerSVG(sz);
    div.dataset.ugly = item.isUgly ? 'true' : 'false';
    if (!item.isUgly) {
      div.dataset.name = item.data.name;
      div.dataset.family = item.data.family;
      div.dataset.lang = item.data.lang;
      div.dataset.feature = item.data.feature;
    }

    div.onclick = () => onFlowerClick(div, item);
    field.appendChild(div);
    state.flowers.push(div);
  });
}

// ===== 点击花朵 =====
function onFlowerClick(element, item) {
  try {
    console.log('[CLICK] 玩家点击花朵, gameActive=' + state.gameActive + ', isPlayerTurn=' + state.isPlayerTurn);
    if (!state.gameActive || !state.isPlayerTurn) {
      console.log('[CLICK] 忽略点击：游戏未激活或非玩家回合');
      return;
    }
    if (state.clickedFlowers.has(element)) {
      console.log('[CLICK] 忽略点击：花朵已被选中');
      return;
    }

  state.clickedFlowers.add(element);
  element.style.pointerEvents = 'none';

  if (item.isUgly) {
    element.classList.add('ugly-reveal');
    showKnowledgeCard({
      name: '大王花',
      family: '大花草科',
      lang: '不拘小节、独自流浪',
      feature: '世界最大的花，直径可达1米，重达7公斤。红褐色五瓣，散发腐肉臭味吸引苍蝇授粉。',
      color: '#8B4513',
    });
    state.cardCloseCallback = function() {
      endRound('npc');
    };
  } else {
    element.classList.add('normal-reveal');
    showKnowledgeCard(item.data);
    state.cardCloseCallback = function() {
      doPlayerTurnEnd();
    };
  }
  } catch(e) {
    console.error('[ERROR] onFlowerClick异常: ', e.message, e.stack);
  }
}

function doPlayerTurnEnd() {
  console.log('[PLAYER] doPlayerTurnEnd 被调用');
  state.isPlayerTurn = false;
  var ind = document.getElementById('turn-indicator');
  ind.style.display = 'block';
  ind.textContent = '洛洛在思考...';
  console.log('[PLAYER] 1秒后启动NPC回合');
  setTimeout(npcTurn, 1000);
}

// ===== NPC回合 =====
function npcTurn() {
  console.log('[NPC] npcTurn 被调用, gameActive=' + state.gameActive);
  if (!state.gameActive) {
    console.log('[NPC] 游戏未激活，直接返回');
    return;
  }
  var bubble = document.getElementById('npc-bubble');
  bubble.textContent = ['让我想想...', '这朵不错~', '选哪朵呢？'][Math.floor(Math.random()*3)];
  bubble.classList.add('show');
  console.log('[NPC] 显示思考气泡，等待1.2秒...');

  setTimeout(function() {
    console.log('[NPC] 1.2秒到，开始选花');
    bubble.classList.remove('show');
    var available = state.flowers.filter(function(f) { return !state.clickedFlowers.has(f); });
    console.log('[NPC] 可用花朵数:', available.length);
    if (!available.length) {
      console.log('[NPC] 没有可用花朵！');
      return;
    }

    // 50%概率避开丑花
    var safe = available.filter(function(f) { return f.dataset.ugly !== 'true'; });
    var chosen;
    if (safe.length > 0 && Math.random() < 0.5) {
      chosen = safe[Math.floor(Math.random() * safe.length)];
    } else {
      chosen = available[Math.floor(Math.random() * available.length)];
    }

    var isUgly = chosen.dataset.ugly === 'true';
    var flowerId = parseInt(chosen.dataset.flowerId);
    var flowerData = flowerId ? FLOWERS_DB.find(function(f) { return f.id === flowerId; }) : null;
    console.log('[NPC] 选中花朵, isUgly=' + isUgly);

    state.clickedFlowers.add(chosen);
    chosen.style.pointerEvents = 'none';

    if (isUgly) {
      bubble.textContent = '啊！不是我！😱';
      bubble.classList.add('show');
      chosen.classList.add('ugly-reveal');
      showKnowledgeCard({
        name: '大王花',
        family: '大花草科',
        lang: '不拘小节、独自流浪',
        feature: '世界最大的花，直径可达1米，重达7公斤。红褐色五瓣，散发腐肉臭味吸引苍蝇授粉。',
        color: '#8B4513',
      });
      // NPC不需要点"太棒"，直接1.5秒后自动结束
      setTimeout(function() {
        bubble.classList.remove('show');
        closeCard();
        endRound('player');
      }, 1500);
      console.log('[NPC] 显示丑花卡片，1.5秒后自动结束');
    } else {
      bubble.textContent = ['还好还好~', '这朵是安全的✨', '运气不错！'][Math.floor(Math.random()*3)];
      bubble.classList.add('show');
      chosen.classList.add('normal-reveal');
      setTimeout(function() {
        console.log('[NPC] 0.6秒到，显示NPC知识卡片');
        if (!state.gameActive) {
          console.log('[NPC] 游戏已结束，返回');
          return;
        }
        bubble.classList.remove('show');
        if (flowerData) showKnowledgeCard(flowerData);
        // NPC不需要点"太棒"，直接2秒后自动关闭卡片继续
        console.log('[NPC] 2秒后自动关闭卡片继续');
        setTimeout(function() {
          if (!state.gameActive) return;
          closeCard(); // 关闭NPC的卡片
          doNpcTurnEnd();
        }, 2000);
      }, 600);
    }
  }, 1200);
}

function doNpcTurnEnd() {
  // 如果游戏已结束，不再处理
  if (!state.gameActive) return;
  
  // 本轮结束，双方都没踩丑花。交换先手，继续下一轮（不重新生成花）
  state.turn++;
  state.isPlayerTurn = !state.isPlayerTurn;  // 交换先手
  
  var nextFirst = state.isPlayerTurn ? '👤 你' : '🤖 洛洛';
  var ind = document.getElementById('turn-indicator');
  ind.style.display = 'block';
  ind.innerHTML = '<span style="font-size:14px;">🎯 第' + state.turn + '轮 - ' + nextFirst + '先手</span><br><span style="font-size:12px;color:#FFD700;">' + (state.isPlayerTurn ? '轮到你了！' : '洛洛在思考...') + '</span>';
  
  // 更新轮次显示
  document.getElementById('round-info').textContent = '第 ' + state.game + '盘 / 第' + state.turn + '轮';
  
  // 先手是玩家则等待玩家点击，先手是NPC则NPC先选
  if (state.isPlayerTurn) {
    // 玩家先手，等待玩家点击
    state.gameActive = true;
  } else {
    // NPC先手，延迟1秒开始
    state.gameActive = true;
    setTimeout(npcTurn, 1000);
  }
}

// ===== 回合结束 =====
function endRound(winner) {
  state.gameActive = false;
  const modal = document.getElementById('result-modal');
  const overlay = document.getElementById('result-overlay');

  if (winner === 'player') {
    state.playerWins++;
    document.getElementById('result-emoji').textContent = '🎉';
    document.getElementById('result-title').textContent = '你赢了！';
    document.getElementById('result-subtitle').textContent = '洛洛踩到丑花了~';
  } else {
    state.npcWins++;
    document.getElementById('result-emoji').textContent = '😢';
    document.getElementById('result-title').textContent = '你输了！';
    document.getElementById('result-subtitle').textContent = '踩到丑花了...';
  }
  document.getElementById('player-score').textContent = '👤 胜' + state.playerWins;
  document.getElementById('npc-score').textContent = '🤖 胜' + state.npcWins;
  overlay.classList.add('show');
  modal.classList.add('show');
}

// ===== 下一盘（有人踩丑花后重新开始）=====
function startNextRound() {
  closeResult();
  
  // 开始新的一盘
  state.game++;
  state.turn = 1;  // 重置轮次
  state.clickedFlowers.clear();  // 清空已选花朵
  state.uglyFlowers.clear();
  
  // 根据盘数设置花朵数量
  var configs = [[10,1],[15,3],[20,5],[25,7],[30,9],[30,10]];
  var cfg = configs[Math.min(state.game-1, configs.length-1)];
  state.totalFlowers = cfg[0];
  state.uglyCount = cfg[1];
  
  // 更新显示
  document.getElementById('round-info').textContent = '第 ' + state.game + '盘';
  
  // 重新进入猜拳画面
  document.getElementById('game-screen').style.display = 'none';
  document.getElementById('turn-indicator').style.display = 'none';
  document.getElementById('rps-screen').style.display = 'flex';
}

// ===== 石头剪刀布 =====
function playRPS(choice) {
  var choices = ['rock','scissors','paper'];
  var emojis = {'rock':'✊','scissors':'✌️','paper':'✋'};
  var npc = choices[Math.floor(Math.random()*3)];
  var result;
  if (choice === npc) result = 'draw';
  else if ((choice==='rock'&&npc==='scissors')||(choice==='scissors'&&npc==='paper')||(choice==='paper'&&npc==='rock')) result = 'win';
  else result = 'lose';

  // 显示结果动画
  var overlay = document.getElementById('rps-result-overlay');
  var playerChoice = document.getElementById('rps-player-choice');
  var npcChoice = document.getElementById('rps-npc-choice');
  var resultText = document.getElementById('rps-result-text');
  var rpsScreen = document.getElementById('rps-screen');

  // 先显示选择（问号）
  playerChoice.textContent = '❓';
  npcChoice.textContent = '❓';
  resultText.textContent = '';
  overlay.style.display = 'flex';
  rpsScreen.style.display = 'none';

  // 延迟显示双方选择
  setTimeout(function() {
    playerChoice.textContent = emojis[choice];
    npcChoice.textContent = emojis[npc];

    setTimeout(function() {
      if (result === 'draw') {
        resultText.textContent = '🤝 平局！再来一次~';
        resultText.style.color = '#FFD700';
        setTimeout(function() {
          overlay.style.display = 'none';
          rpsScreen.style.display = 'flex';
        }, 1500);
      } else if (result === 'win') {
        resultText.textContent = '🎉 你赢了！你先手！';
        resultText.style.color = '#4CAF50';
        setTimeout(function() {
          overlay.style.display = 'none';
          state.isPlayerTurn = true;
          document.getElementById('game-screen').style.display = 'flex';
          document.getElementById('turn-indicator').style.display = 'block';
          document.getElementById('turn-indicator').textContent = '轮到你了！';
          generateFlowers();
          state.gameActive = true;
        }, 2000);
      } else {
        resultText.textContent = '😅 洛洛赢了！洛洛先手~';
        resultText.style.color = '#FF7043';
        setTimeout(function() {
          overlay.style.display = 'none';
          state.isPlayerTurn = false;
          document.getElementById('game-screen').style.display = 'flex';
          document.getElementById('turn-indicator').style.display = 'block';
          document.getElementById('turn-indicator').textContent = '洛洛在思考...';
          generateFlowers();
          state.gameActive = true;
          setTimeout(npcTurn, 1000);
        }, 2000);
      }
    }, 600);
  }, 300);
}

// ===== 知识卡片 =====
function showKnowledgeCard(data) {
  document.getElementById('card-title').textContent = data.name;
  document.getElementById('card-subtitle').textContent = data.family;
  document.getElementById('card-flower-lang').textContent = data.lang;
  document.getElementById('card-feature').textContent = data.feature;
  // 丑花用大王花图片或SVG
  if (data.name === '大王花') {
    if (FLOWER_IMAGES['大王花']) {
      document.getElementById('card-icon').innerHTML = `<img src="${FLOWER_IMAGES['大王花']}" width="60" height="60" style="border-radius:8px;">`;
    } else {
      document.getElementById('card-icon').innerHTML = generateUglyFlowerSVG(60);
    }
  } else {
    document.getElementById('card-icon').innerHTML = makeFlowerIcon(data);
  }
  document.getElementById('overlay').classList.add('show');
  document.getElementById('knowledge-card').classList.add('show');
}
function closeCard() {
  document.getElementById('overlay').classList.remove('show');
  document.getElementById('knowledge-card').classList.remove('show');
  // 执行关闭后的回调（只执行一次）
  if (state.cardCloseCallback) {
    var cb = state.cardCloseCallback;
    state.cardCloseCallback = null;
    try {
      console.log('[CARD] 执行关闭回调');
      cb();
    } catch(e) {
      console.error('[ERROR] cardCloseCallback执行异常: ', e.message, e.stack);
    }
  }
}

// ===== 结果弹窗 =====
function closeResult() {
  document.getElementById('result-overlay').classList.remove('show');
  document.getElementById('result-modal').classList.remove('show');
}

// ===== 开始游戏 =====
function startGame() {
  document.getElementById('menu-screen').style.display = 'none';
  document.getElementById('rps-screen').style.display = 'flex';
}

// ===== 返回菜单 =====
function goToMenu() {
  closeResult();
  state.round = 1; state.playerWins = 0; state.npcWins = 0;
  state.totalFlowers = 10; state.uglyCount = 1;
  document.getElementById('round-info').textContent = '第 1 轮';
  document.getElementById('player-score').textContent = '👤 胜0';
  document.getElementById('npc-score').textContent = '🤖 胜0';
  document.getElementById('turn-indicator').style.display = 'none';
  document.getElementById('menu-screen').style.display = 'flex';
}

// ===== 花朵图鉴 =====
function showAlbum() {
  var overlay = document.getElementById('album-overlay');
  if (overlay) { overlay.style.display = 'block'; return; }
  
  overlay = document.createElement('div');
  overlay.id = 'album-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.92);z-index:200;overflow-y:auto;display:block;padding:20px;box-sizing:border-box;';
  
  var html = '<div style="max-width:600px;margin:0 auto;">';
  html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;padding-top:20px;">';
  html += '<h2 style="color:#FFB7C5;font-size:1.5rem;margin:0;">🌸 花朵图鉴</h2>';
  html += '<span onclick="closeAlbum()" style="background:#FF6B9D;color:white;padding:8px 16px;border-radius:20px;cursor:pointer;font-size:14px;">关闭</span>';
  html += '</div>';
  html += '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;padding-bottom:40px;">';
  
  for (var i = 0; i < FLOWERS_DB.length; i++) {
    var f = FLOWERS_DB[i];
    var imgPath = FLOWER_IMAGES[f.name];
    var icon = imgPath 
      ? '<img src="' + imgPath + '" style="width:50px;height:50px;border-radius:8px;object-fit:cover;">' 
      : '<div style="width:50px;height:50px;background:' + f.color + ';border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:24px;">🌸</div>';
    html += '<div style="background:rgba(255,255,255,0.1);border-radius:12px;padding:12px;cursor:pointer;" onclick="showFlowerDetail(' + f.id + ')">';
    html += '<div style="display:flex;gap:10px;align-items:center;">';
    html += icon;
    html += '<div>';
    html += '<div style="color:white;font-weight:bold;font-size:14px;">' + f.name + '</div>';
    html += '<div style="color:#FFB7C5;font-size:11px;">' + f.family + '</div>';
    html += '</div></div></div>';
  }
  html += '</div></div>';
  overlay.innerHTML = html;
  document.body.appendChild(overlay);
}

function closeAlbum() {
  var overlay = document.getElementById('album-overlay');
  if (overlay) overlay.style.display = 'none';
}

function showFlowerDetail(id) {
  for (var i = 0; i < FLOWERS_DB.length; i++) {
    var f = FLOWERS_DB[i];
    if (f.id === id) {
      var imgPath = getFlowerImagePath(f.name);
      var imgHtml = '';
      if (imgPath) {
        imgHtml = '<img src="' + imgPath + '" style="width:120px;height:120px;border-radius:12px;object-fit:cover;margin-bottom:12px;">';
      } else {
        imgHtml = '<div style="width:120px;height:120px;background:' + f.color + ';border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:60px;margin-bottom:12px;">🌸</div>';
      }
      
      var detailHtml = '<div id="flower-detail-modal" style="position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#2a1a4a;border-radius:20px;padding:24px;z-index:300;text-align:center;max-width:320px;width:90%;box-shadow:0 10px 40px rgba(0,0,0,0.5);">';
      detailHtml += imgHtml;
      detailHtml += '<div style="color:#FFB7C5;font-size:14px;margin-bottom:4px;">' + f.family + '</div>';
      detailHtml += '<div style="color:white;font-size:22px;font-weight:bold;margin-bottom:12px;">' + f.name + '</div>';
      detailHtml += '<div style="background:rgba(255,255,255,0.1);border-radius:12px;padding:12px;margin-bottom:12px;">';
      detailHtml += '<div style="color:#FFB7C5;font-size:12px;margin-bottom:4px;">💮 花语</div>';
      detailHtml += '<div style="color:white;font-size:14px;">' + f.lang + '</div>';
      detailHtml += '</div>';
      detailHtml += '<div style="color:rgba(255,255,255,0.8);font-size:13px;line-height:1.5;margin-bottom:16px;text-align:left;">' + f.feature + '</div>';
      detailHtml += '<button onclick="closeFlowerDetail()" style="background:linear-gradient(135deg,#FF91A4,#FF6F88);color:white;border:none;padding:10px 24px;border-radius:20px;cursor:pointer;font-size:14px;">关闭</button>';
      detailHtml += '</div>';
      
      var overlay = document.getElementById('flower-detail-overlay');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'flower-detail-overlay';
        overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:299;display:none;';
        overlay.onclick = closeFlowerDetail;
        document.body.appendChild(overlay);
      }
      overlay.innerHTML = detailHtml;
      overlay.style.display = 'block';
      return;
    }
  }
}

function closeFlowerDetail() {
  var overlay = document.getElementById('flower-detail-overlay');
  if (overlay) overlay.style.display = 'none';
}

// ===== 初始化 =====
function createAlbumOverlay() {
  const overlay = document.createElement('div');
  overlay.id = 'album-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.85);z-index:200;overflow-y:auto;display:none;';
  
  let html = `<div style="padding:20px;max-width:600px;margin:0 auto;">`;
  html += `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">`;
  html += `<h2 style="color:#FFB7C5;font-size:1.5rem;">🌸 花朵图鉴</h2>`;
  html += `<button onclick="closeAlbum()" style="background:#FF6B9D;color:white;border:none;padding:8px 16px;border-radius:20px;cursor:pointer;">关闭</button>`;
  html += `</div>`;
  html += `<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;">`;
  
  FLOWERS_DB.forEach(f => {
    const imgPath = FLOWER_IMAGES[f.name];
    const icon = imgPath ? `<img src="${imgPath}" style="width:50px;height:50px;border-radius:8px;object-fit:cover;">` : `<div style="width:50px;height:50px;background:${f.color};border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:24px;">🌸</div>`;
    html += `<div style="background:rgba(255,255,255,0.1);border-radius:12px;padding:12px;cursor:pointer;" onclick="showFlowerDetail(${f.id})">`;
    html += `<div style="display:flex;gap:10px;align-items:center;">`;
    html += icon;
    html += `<div>`;
    html += `<div style="color:white;font-weight:bold;font-size:14px;">${f.name}</div>`;
    html += `<div style="color:#FFB7C5;font-size:11px;">${f.family}</div>`;
    html += `</div></div></div>`;
  });
  
  html += '</div></div>';
  overlay.innerHTML = html;
  document.body.appendChild(overlay);
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', function() {
  createPetals();
  // 隐藏所有弹窗层
  document.getElementById('game-screen').style.display = 'none';
  document.getElementById('rps-screen').style.display = 'none';
  document.getElementById('turn-indicator').style.display = 'none';
  document.getElementById('result-overlay').classList.remove('show');
  document.getElementById('result-modal').classList.remove('show');
  document.getElementById('overlay').classList.remove('show');
  document.getElementById('knowledge-card').classList.remove('show');
  document.getElementById('album-overlay') || createAlbumOverlay();
});