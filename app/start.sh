#!/bin/bash
cd "$(dirname "$0")"

echo ""
echo "  💧 水库 · 启动"
echo ""

# Stop old server on port 3000
lsof -ti:3000 2>/dev/null | xargs kill -9 2>/dev/null

# Create logs dir
mkdir -p logs

# Copy launchd plist to system folder
cp com.shuiku.server.plist ~/Library/LaunchAgents/
launchctl unload ~/Library/LaunchAgents/com.shuiku.server.plist 2>/dev/null
launchctl load ~/Library/LaunchAgents/com.shuiku.server.plist

echo ""
echo "  ═══════════════════════════════════"
echo "  ✅ 水库已启动（系统守护模式）"
echo "  📱 C端：http://localhost:3000/c"
echo "  🏢 B端：http://localhost:3000/b"
echo "  ✏️ CMS：http://localhost:3000/cms"
echo "  🔑 CMS账号：admin / admin123"
echo ""
echo "  💡 服务器开机自动启动，无需手动操作"
echo "  📋 查看日志：cat logs/out.log"
echo "  ⚠️  停止服务：launchctl unload ~/Library/LaunchAgents/com.shuiku.server.plist"
echo "  ═══════════════════════════════════"
echo ""
