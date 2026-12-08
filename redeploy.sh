#!/bin/bash
set -e

echo "=========================================="
echo "  Redeploy Haruna Web (Next.js)"
echo "=========================================="

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

echo "[1/2] Rebuild image dan restart container..."
docker compose up -d --build

echo ""
echo "[2/3] Cek status container..."
sleep 3
docker ps | grep haruna_web

echo ""
echo "[3/3] Sync source ke R2 untuk auto-deploy server backup..."
if [ -f /root/harunaweb_sync_r2.sh ]; then
    bash /root/harunaweb_sync_r2.sh
else
    echo "  (Skip: /root/harunaweb_sync_r2.sh tidak ditemukan)"
fi

echo ""
echo "=========================================="
echo "  REDEPLOY SELESAI!"
echo "=========================================="
echo "  Cek: https://haruna.coffee"
echo "=========================================="
