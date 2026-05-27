#!/bin/bash
# 水库数据库备份脚本
# 用法: bash backup.sh
# PM2 会自动每天执行

cd "$(dirname "$0")"
BACKUP_DIR="data/backups"
mkdir -p "$BACKUP_DIR"

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
cp data/shuiku.json "$BACKUP_DIR/shuiku_$TIMESTAMP.json"

# 保留最近 30 天的备份
ls -t "$BACKUP_DIR"/shuiku_*.json 2>/dev/null | tail -n +31 | xargs rm -f 2>/dev/null

echo "[$(date '+%Y-%m-%d %H:%M:%S')] Backup saved: shuiku_$TIMESTAMP.json"
