# MEMORY.md - 长期记忆

> 这是邓炜的助手系统的长期记忆文件。重要信息会更新到这里。

---

## 用户信息

- **姓名**：邓炜
- **飞书ID**：ou_70fb5ece05ca4d458332b616aec644d9
- **时区**：Asia/Shanghai

---

## 云服务器

| 服务器 | IP | 用户 | SSH密钥 | 用途 |
|--------|-----|------|---------|------|
| 应用部署服务器 | 49.235.162.179 | ubuntu | ~/.ssh/id_ed25519 | 应用服务器（游戏、网站等） |
| Openclaw应用服务器 | 111.229.129.184 | root | ~/.ssh/id_ed25519 | Openclaw主服务 |

> 💡 记住：云服务器 = 应用服务器，用于托管和运行应用

---

## 已部署项目

### 租房管理系统
- **地址**：https://daviddeng.online/rent/
- **服务器目录**：/var/www/html/rent/
- **仓库**：daviddeng1980/rent

### 游戏平台
- **游戏列表**：https://game.daviddeng.online/
- **服务器目录**：/var/www/html/bean-game/

### 克莱尔抓花游戏
- **地址**：https://game.daviddeng.online/flower-game/
- **部署时间**：2026-04-18
- **状态**：已上线运行

---

## 用户偏好（编程习惯）

### 详细文档
- 路径：`/root/.openclaw/workspace/knowledge/邓炜编程习惯.md`

### 关键要求
1. **修复必须说明原因** - 告诉用户哪里出了问题、为什么
2. **必须部署到云服务器** - 不只发代码，要验证可访问
3. **先写PRD再开发** - 重要功能要先确认需求
4. **审美风格** - 可爱清新插画风
5. **透明沟通** - 遇到问题直接说，不要藏着

---

## GitHub

- **Owner**：daviddeng1980
- **Token**：保存在 `~/.openclaw/credentials/github.json`

---

## Vercel

- **Token**：保存在 TOOLS.md
- **Account**：daviddeng1980s-projects

---

*最后更新：2026-04-18*
