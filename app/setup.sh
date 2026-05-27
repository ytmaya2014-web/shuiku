#!/bin/bash
# ═══════════════════════════════════════
# 水库 · 一键安装脚本
# ═══════════════════════════════════════

echo ""
echo "  💧 水库 - AI水业管理系统"
echo "  ────────────────────────"
echo ""

cd "$(dirname "$0")"

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "❌ 未找到 Node.js，请先安装：https://nodejs.org"
  exit 1
fi

echo "✅ Node.js $(node -v)"

# Install dependencies
echo ""
echo "📦 正在安装依赖..."
npm install

if [ $? -ne 0 ]; then
  echo "❌ 安装失败，请检查网络连接后重试"
  exit 1
fi

echo "✅ 依赖安装完成"

# Initialize database
echo ""
echo "🔧 正在初始化数据库..."
node -e "require('./lib/db')"

if [ $? -ne 0 ]; then
  echo "❌ 数据库初始化失败"
  exit 1
fi

echo ""
echo "═══════════════════════════════════════"
echo "  ✅ 安装完成！"
echo ""
echo "  启动方式："
echo "    npm run dev"
echo ""
echo "  浏览器打开："
echo "    C端小程序：http://localhost:3000/c"
echo "    B端后台：  http://localhost:3000/b"
echo "    CMS后台：  http://localhost:3000/cms"
echo ""
echo "  CMS登录账号：admin"
echo "  CMS登录密码：admin123"
echo "═══════════════════════════════════════"
echo ""
