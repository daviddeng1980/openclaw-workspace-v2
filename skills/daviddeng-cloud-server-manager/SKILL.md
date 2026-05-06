---
name: daviddeng-cloud-server-manager
description: 云服务器管理助手 - 通过SSH安全登录和管理云服务器，支持密码/密钥认证，加密存储服务器凭证。
metadata:
  openclaw:
    emoji: 🖥️
    triggers:
      - "登录我的云服务器"
      - "登录服务器"
      - "ssh"
      - "连接服务器"
      - "部署应用到服务器"
      - "服务器部署"
      - "云服务器管理"
---

# Cloud Server Manager - 云服务器管理助手

## 功能概述

1. **SSH 登录** - 通过密码或 SSH 密钥连接服务器
2. **凭证管理** - 加密保存/读取服务器地址、账号、密码、密钥
3. **远程执行** - 在服务器上执行命令
4. **文件传输** - 上传/下载文件（SCP/SFTP）

## 触发关键词

当用户说以下内容时自动触发：
- "登录我的云服务器"
- "连接服务器"
- "ssh"
- "部署应用到服务器"
- "服务器部署"
- "云服务器管理"

## 交互流程

### 场景1：首次添加服务器

**用户**：添加一台服务器

**AI**：
请提供服务器信息：
1. 服务器名称/别名（如：生产服务器、测试服务器）
2. IP 地址或域名
3. 端口（默认22）
4. 用户名
5. 认证方式（密码/密钥）

### 场景2：登录服务器

**用户**：登录我的云服务器

**AI**：
请选择要登录的服务器：
1. 生产服务器 (1.2.3.4)
2. 测试服务器 (5.6.7.8)
3. 添加新服务器

### 场景3：部署应用

**用户**：在我的云服务器部署应用

**AI**：
请选择：
1. 服务器（生产/测试）
2. 要部署的项目/应用
3. 部署命令或脚本

## 技术实现

### 凭证加密存储

使用 `gpg` 对敏感信息进行加密：

```bash
# 加密保存
echo "$SERVER_INFO" | gpg --symmetric --cipher-algo AES256 --output ~/.openclaw/credentials/servers.gpg

# 解密读取
gpg --decrypt ~/.openclaw/credentials/servers.gpg 2>/dev/null
```

### SSH 登录方式

**密码认证**：
```bash
ssh user@hostname -p port
# 使用 sshpass 或交互式输入密码
```

**密钥认证**：
```bash
ssh -i ~/.ssh/private_key user@hostname -p port
```

### 服务器列表格式

保存为 JSON 格式（密码加密存储）：

```json
{
  "servers": [
    {
      "alias": "生产服务器",
      "host": "1.2.3.4",
      "port": 22,
      "user": "root",
      "auth_type": "key",
      "key_path": "/root/.ssh/prod_key",
      "password_encrypted": false
    },
    {
      "alias": "测试服务器",
      "host": "5.6.7.8",
      "port": 22,
      "user": "ubuntu",
      "auth_type": "password",
      "password_encrypted": "gpg加密内容",
      "password_encrypted": true
    }
  ]
}
```

## 使用示例

### 添加服务器

```
用户：添加一台阿里云服务器
AI：请提供服务器信息：
  - 名称：阿里云生产
  - IP：47.xxx.xxx.xxx
  - 端口：22
  - 用户名：root
  - 认证方式：密钥
AI：已保存并加密存储
```

### 登录服务器

```
用户：登录我的阿里云服务器
AI：正在通过SSH连接...
  ✓ 已连接到 47.xxx.xxx.xxx (阿里云生产)
  用户：root
  目录：~
```

### 部署应用

```
用户：部署应用到生产服务器
AI：请问部署什么应用？
用户：部署 Docker 容器
AI：执行部署命令...
```

## 安全注意事项

- 密码和密钥必须加密存储
- 不在日志中输出敏感信息
- 使用完成后及时退出 SSH 会话
- 定期更换密码/密钥

## 文件结构

```
~/.openclaw/
├── credentials/
│   └── servers.json          # 服务器凭证（Base64编码）
├── skills/
│   └── cloud-server-manager/
│       └── SKILL.md
```

## 服务器凭证格式

```json
{
  "servers": [
    {
      "alias": "服务器别名",
      "host": "IP或域名",
      "port": 22,
      "user": "用户名",
      "auth_type": "password 或 key",
      "password": "密码(Base64编码)",
      "key_path": "SSH私钥路径",
      "key_pub_path": "SSH公钥路径"
    }
  ],
  "ssh_key": {
    "private_key": "/root/.ssh/id_ed25519",
    "public_key": "/root/.ssh/id_ed25519.pub",
    "fingerprint": "SHA256:xxx"
  }
}
```

## 依赖工具

- `ssh` - SSH 客户端
- `gpg` - 加密工具
- `sshpass` - 密码方式 SSH（可选）
- `scp` - 文件传输
- `gh` - GitHub CLI
- `git` - Git版本控制

---

## GitHub 操作功能

### 凭证存储

GitHub Personal Access Token 保存在：
```
~/.openclaw/credentials/github.json
```

格式：
```json
{
  "github_token": "ghp_xxx",
  "owner": "daviddeng1980",
  "repo": "yolo-annotator"
}
```

### 使用 gh CLI 操作 GitHub

**配置 token：**
```bash
gh auth login --with-token < ~/.openclaw/credentials/github.json
```

**推送代码：**
```bash
cd /path/to/repo
git remote set-url origin https://daviddeng1980:${github_token}@github.com/daviddeng1980/yolo-annotator.git
git add .
git commit -m "update"
git push origin master
```

**拉取代码：**
```bash
git pull origin master
```

**查看仓库信息：**
```bash
gh repo view daviddeng1980/yolo-annotator
```

**列出仓库内容：**
```bash
gh api repos/daviddeng1980/yolo-annotator/contents
```

---

**作者**：用户私有技能
**版本**：1.0.0
