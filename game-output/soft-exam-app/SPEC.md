# 软考高项学习助手 - 移动端 App 规格

## 1. 概念与愿景

一款帮助用户在50天内通过软考高项（信息系统项目管理师）的学习工具。设计风格简洁高效，降低认知负荷，让用户专注于学习本身。交互流畅，成就感强，让每天的学习都像"打怪升级"。

## 2. 设计语言

**美学方向**：现代极简 + 进度可视化（参考Duolingo的成就系统）

**色彩系统**：
- 主色：#4A90E2（科技蓝）
- 次色：#50C878（成功绿）
- 强调色：#FF6B6B（警示红，用于错题）
- 背景：#F8F9FA（浅灰白）
- 文字：#2D3436（深灰黑）
- 卡片：#FFFFFF（纯白）

**字体**：
- 主字体：系统字体（-apple-system, "PingFang SC", "Microsoft YaHei"）
- 标题：Bold, 18-24px
- 正文：Regular, 14-16px

**动效**：
- 页面切换：slide 300ms ease-out
- 按钮点击：scale 0.95, 100ms
- 进度更新：fadeIn 400ms
- 答题反馈：正确绿色闪烁，错误红色抖动

## 3. 布局与结构

**底部导航**（4个Tab）：
1. 📚 学习 - 每日课程
2. ✍️ 练习 - 题库刷题
3. 📊 进度 - 学习统计
4. 🎯 目标 - 考试计划

**顶部**：
- 剩余天数倒计时
- 今日学习进度条

## 4. 功能清单

### 4.1 每日学习（Home）
- 显示当前Day和主题
- 今日目标列表
- 知识点卡片展示
- 背诵口诀模块

### 4.2 题库练习
- 章节选择（十大管理+其他）
- 题目类型：单选、多选、案例
- 计时功能
- 答案解析
- 错题收集

### 4.3 学习进度
- 50天进度日历
- 正确率趋势图
- 薄弱章节标记
- 成就徽章

### 4.4 考试计划
- 倒计时日历
- 重要日期提醒
- 冲刺计划

## 5. 数据结构

```javascript
// 学习进度
progress: {
  currentDay: 1,
  completedDays: [],
  totalDays: 50,
  accuracy: 0,
  questionsAnswered: 0,
  correctAnswers: 0
}

// 错题本
mistakes: [
  { day: 1, question: "...", correct: "A", userAnswer: "B", chapter: "整合管理" }
]

// 成就
achievements: ["first_day", "streak_7", "perfect_score"]
```

## 6. 技术方案

- **单文件HTML** + CSS + JavaScript
- **LocalStorage** 持久化数据
- **PWA** 支持（可安装到手机桌面）
- **离线访问**（学习内容内置）
- **每日提醒**（使用Notification API）

## 7. 内容覆盖

基于 `/root/.openclaw/workspace/knowledge/软考高项/` 知识库：
- 50天学习计划（每天一个主题）
- 十大管理背诵口诀
- 高频考点速记
- 模拟题库