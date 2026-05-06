#!/bin/bash
# Dify 部署脚本 - 低空智能机器人

# 1. 系统要求检查
echo "=== 检查系统环境 ==="
docker --version || { echo "请先安装 Docker"; exit 1; }
docker-compose --version || { echo "请先安装 Docker Compose"; exit 1; }

# 2. 创建目录
mkdir -p /opt/dify && cd /opt/dify

# 3. 下载 Dify
echo "=== 下载 Dify ==="
git clone https://github.com/langgenius/dify.git
cd dify/docker

# 4. 配置环境变量
echo "=== 配置环境 ==="
cp .env.example .env

# 修改关键配置
sed -i 's/CONSOLE_API_URL=.*/CONSOLE_API_URL=http:\/\/your-server-ip:5001/' .env
sed -i 's/APP_API_URL=.*/APP_API_URL=http:\/\/your-server-ip:5001/' .env

# 5. 启动服务
echo "=== 启动 Dify ==="
docker-compose up -d

# 6. 检查状态
echo "=== 检查服务状态 ==="
sleep 10
docker-compose ps

echo ""
echo "=== 部署完成 ==="
echo "访问地址: http://your-server-ip:5001"
echo "默认账号: admin@dify.ai"
echo "默认密码: difyai123456"
