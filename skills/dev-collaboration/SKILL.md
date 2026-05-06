# 开发协作 Skill

## 适用场景

当用户进行代码开发、bug修复、功能迭代时，使用此skill进行需求确认、测试验证和版本管理。

## 核心原则

1. **先分析后动手** - 遇到问题先分析原因，判断是代码错误还是逻辑问题
2. **确认再修改** - 每次修改前先提出方案，征得用户同意后再执行
3. **版本管理** - 每次修改形成新版本，区分功能版本和bug修正版本
4. **不破坏已有功能** - 修复bug时确保不影响之前正常工作的功能

## 开发流程

### 1. 需求确认
- 理解用户描述的问题或需求
- 分析可能的原因
- 提出修改方案
- **必须等用户同意后再修改**

### 2. 问题排查
```
问题分析步骤：
1. 查看相关代码逻辑
2. 检查是否有语法错误 (node -e "new Function(code)")
3. 检查控制台/网络错误
4. 对比之前正常版本的区别
```

### 3. 修改执行
- 每次修改形成新版本文件
- 版本命名规则：`原文件名-vX.X.X.html`
  - 大版本.功能版本.Bug修正
  - 例：v1.0 → v1.1 → v1.1.1 → v1.1.2

### 4. 测试验证
- 发送文件给用户测试
- 用户确认"定稿"或"回滚"
- 定稿则更新版本记录

### 5. 版本管理
```
VERSION.md 文件内容：
---
## 当前版本：vX.X.X ✅ 定稿

## 版本历史
- v1.0 - 初始版本 ✅
- v1.1 - 功能增加 ✅
- v1.1.1 - Bug修复 ✅
```

## 常用命令

### 版本管理
```bash
# 复制文件形成新版本
cp index-v2-v1.1.8.html index-v2-v1.1.9.html

# 更新VERSION.md记录版本

# 推送到GitHub
git add . && git commit -m "版本描述"
git push origin master
```

### 代码检查
```bash
# 检查JS语法
node -e "const fs=require('fs');const html=fs.readFileSync('file.html','utf8');const m=html.match(/<script>([\s\S]*?)<\/script>/);if(m){try{new Function(m[1]);console.log('OK')}catch(e){console.log('Error:',e.message)}}"
```

### 服务器部署
```bash
# 启动服务
ssh user@host "cd ~ && nohup npx -y serve -l 8888 . > /tmp.log 2>&1 &"

# 检查服务状态
curl -s -o /dev/null -w "%{http_code}" http://host:8888/file.html
```

## 沟通模板

### 遇到问题时
```
问题分析：...
可能原因：...
建议方案：...
请确认以上理解是否正确，以及是否同意按此方案修改？
```

### 修改完成后
```
已发送 vX.X.X 版本！

修复内容：
1. ...
2. ...

测试看看？
```

### 定稿确认
```
版本 vX.X.X 已定稿！
- 文件：xxx
- 功能：xxx
- 状态：✅
```

## 注意事项

- 每次发版前检查语法
- 不要在用户同意前随意修改
- 保持版本追溯能力
- 记录重要决策到 VERSION.md