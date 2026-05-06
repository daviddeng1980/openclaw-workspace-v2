# AI Agent 团队配置方案

## 目标

在 OpenClaw 中创建一个 AI Agent 研发团队：
- 主 Agent = 团队经理
- 7 个子 Agent = 不同角色
- 每个子 Agent 有独立的工作区、技能、文件
- 通过飞书机器人进行沟通

---

## 一、飞书机器人设置

### 1. 创建飞书机器人

1. 打开飞书开放平台：https://open.feishu.cn/
2. 创建企业自建应用 → 添加机器人
3. 获取 App ID 和 App Secret
4. 添加权限：
   - im:chat:members:readonly (读取群成员)
   - im:chat:message:readonly_as_bot (读取消息)
   - im:chat:message:send_as_bot (发送消息)
   - im:chat:create:chat (创建群聊)

### 2. 配置 OpenClaw 飞书

在 OpenClaw 中配置飞书凭据：
```bash
openclaw configure --section feishu
```

---

## 二、OpenClaw Agent 配置

### 1. 目录结构

```
/root/.openclaw/workspace/
├── agents/
│   ├── team-manager/           # 主Agent - 团队经理
│   │   ├── AGENTS.md          # 角色定义
│   │   ├── skills/            # 管理技能
│   │   └── memory/           # 团队记忆
│   │
│   ├── business-manager/      # 子Agent - 业务经理
│   │   ├── AGENTS.md
│   │   ├── skills/           # 飞书沟通技能
│   │   └── memory/
│   │
│   ├── product-manager/       # 子Agent - 产品经理
│   │   ├── AGENTS.md
│   │   ├── skills/           # 文档技能
│   │   └── files/           # 产品文档模板
│   │
│   ├── architect/            # 子Agent - 架构师
│   │   ├── AGENTS.md
│   │   ├── skills/           # 架构设计技能
│   │   └── files/           # 架构模板
│   │
│   ├── backend-engineer/     # 子Agent - 后端工程师
│   │   ├── AGENTS.md
│   │   ├── skills/           # 后端技能
│   │   └── files/           # 代码模板
│   │
│   ├── frontend-engineer/    # 子Agent - 前端工程师
│   │   ├── AGENTS.md
│   │   ├── skills/           # 前端技能
│   │   └── files/           # 前端模板
│   │
│   ├── qa-engineer/         # 子Agent - 测试工程师
│   │   ├── AGENTS.md
│   │   ├── skills/           # 测试技能
│   │   └── files/           # 测试模板
│   │
│   └── devops/              # 子Agent - DevOps
│       ├── AGENTS.md
│       ├── skills/           # DevOps技能
│       └── files/           # 部署配置
```

### 2. 主 Agent 配置 (team-manager)

```yaml
# AGENTS.md
# 团队经理 - 主Agent

角色：AI软件研发团队经理
职责：
1. 接收用户需求
2. 分析任务，拆解工作
3. 调用合适的子Agent执行任务
4. 协调子Agent之间的协作
5. 汇总结果，反馈给用户

子Agent列表：
- business-manager: 业务对接
- product-manager: 产品设计
- architect: 架构设计
- backend-engineer: 后端开发
- frontend-engineer: 前端开发
- qa-engineer: 测试
- devops: 部署运维

工作流程：
1. 理解用户需求
2. 判断需要哪些子Agent
3. 使用 sessions_spawn 启动子Agent
4. 收集子Agent结果
5. 整合后回复用户
```

### 3. 子Agent配置示例

#### 业务经理 (business-manager)

```yaml
# AGENTS.md
角色：业务经理
职责：
1. 与客户沟通，理解业务需求
2. 梳理业务流程
3. 编写业务需求文档

技能：
- 飞书沟通
- 文档编写

工作区：/root/.openclaw/workspace/agents/business-manager
```

#### 产品经理 (product-manager)

```yaml
# AGENTS.md
角色：产品经理
职责：
1. 需求分析
2. 功能设计
3. 编写PRD

技能：
- 文档编写
- 需求分析

工作区：/root/.openclaw/workspace/agents/product-manager
```

---

## 三、子Agent技能配置

### 1. 业务经理技能

```
skills/business-manager/
├── feishu-communication.md   # 飞书沟通
└── requirements-template.md   # 需求模板
```

### 2. 后端工程师技能

```
skills/backend-engineer/
├── python.md                # Python开发
├── fastapi.md               # FastAPI框架
├── database.md              # 数据库设计
└── templates/               # 代码模板
    ├── api-template.py
    ├── model-template.py
```

### 3. 前端工程师技能

```
skills/frontend-engineer/
├── react.md                 # React开发
├── vue.md                  # Vue开发
├── css.md                  # 样式指南
└── templates/              # 前端模板
```

### 4. 测试工程师技能

```
skills/qa-engineer/
├── test-planning.md         # 测试计划
├── automation.md           # 自动化测试
└── templates/              # 测试模板
```

---

## 四、启动方式

### 1. 飞书群聊方式

创建飞书群聊，把机器人拉入群，@机器人提出需求：
- 主Agent会自动响应
- 根据需求调度子Agent
- 子Agent在群里回复

### 2. 私聊方式

直接@主Agent，提出需求：
- 主Agent分析需求
- 调度子Agent处理
- 返回结果

### 3. 手动启动

```bash
# 启动团队
openclaw start --agent team-manager

# 或者指定子Agent
openclaw start --agent backend-engineer --workspace /path/to/workspace
```

---

## 五、配置步骤

### 步骤1：创建工作区目录

```bash
mkdir -p /root/.openclaw/workspace/agents/{team-manager,business-manager,product-manager,architect,backend-engineer,frontend-engineer,qa-engineer,devops}
```

### 步骤2：配置主Agent

编辑 `/root/.openclaw/workspace/agents/team-manager/AGENTS.md`

### 步骤3：配置子Agent

为每个子Agent创建：
- AGENTS.md
- 技能文件
- 工作模板

### 步骤4：配置飞书机器人

在飞书开放平台创建应用，获取凭据后配置到OpenClaw

---

## 六、使用示例

### 用户：帮我开发一个电商网站

**主Agent响应：**
```
好的，我来帮你开发电商网站。我需要调度以下Agent：

1. 业务经理 - 确认电商网站的具体需求
2. 产品经理 - 设计功能列表
3. 架构师 - 设计系统架构
4. 后端工程师 - 开发后端API
5. 前端工程师 - 开发前端界面

让我先问一下具体需求...
```

**协作流程：**
1. 主Agent调用业务经理 → 了解需求
2. 主Agent调用产品经理 → 设计功能
3. 主Agent调用架构师 → 设计架构
4. 主Agent并行调用后端/前端 → 开发
5. 主Agent调用测试 → 验证
6. 主Agent调用DevOps → 部署
7. 汇总结果给用户

---

需要我帮你创建具体的配置文件吗？
