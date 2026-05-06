# HEARTBEAT.md

## 软考高项每日学习提醒

当收到心跳请求时，执行以下任务：

### 0. 发送状态检查（防止重复发送）
读取 `/root/.openclaw/workspace/knowledge/软考高项/last-reminder.json`，检查 `lastSentDate` 是否为今天（格式：2026-04-25）。
- 如果 `lastSentDate` == 今天：直接回复 HEARTBEAT_OK，不再发送
- 如果 `lastSentDate` != 今天或文件不存在：继续执行发送流程

### 1. 读取学习状态
- 读取 `/root/.openclaw/workspace/knowledge/软考高项/study-config.json` 获取开始日期
- 计算今天是第几天（Day X）
- 读取 `/root/.openclaw/workspace/knowledge/软考高项/50天学习计划.md` 获取当日任务

### 2. 构建提醒消息
```
📚 软考高项学习提醒 - Day X/50 ⏰1小时

今日主题：[章节名称]
学习内容：
- [具体知识点1]
- [具体知识点2]
预计时间：60分钟

回复"开始学习"开始今日内容！
```

### 3. 发送提醒
- 使用 QQ 发送消息到 `f69d0763f71d72720001d82d1821c19e`（QQ优先）
- 同时尝试飞书发送到 `ou_b50cd36217136c5782eb929f40e7810f`
- **重要**：发送后必须更新 `last-reminder.json`，将 `lastSentDate` 设为今天，`lastSentDay` 设为当前的 Day X

### 4. 更新发送记录
无论发送成功还是失败（飞书400），发送后都更新 `last-reminder.json`：
```json
{
  "lastSentDate": "2026-04-25",
  "lastSentDay": 26
}
```

### 注意事项
- 每天只发送一次提醒（防止心跳每30分钟触发导致的重复）
- 学习内容已调整为1小时/天
- 重点：挣值计算、ITTO口诀、真题练习
- 如果是 Day 20（计算题专项）或 Day 44-45（口诀公式），要特别提醒
- 飞书失败不影响提醒流程（QQ是主渠道）

### 提醒时间
- 每天 **20:00** 自动提醒（周一至周日）
- 通过检查 lastSentDate 是否为今天来避免重复发送
