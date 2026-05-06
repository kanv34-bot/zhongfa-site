#!/bin/bash
cd "$(dirname "$0")"
echo "=========================================="
echo "  ZHONGFA 新网站预览"
echo "=========================================="
echo ""
open http://localhost:8080
echo "浏览器已打开: http://localhost:8080"
echo "中英文切换: /en/ 或 /zh/"
echo "按 Ctrl+C 停止服务器"
echo "=========================================="
echo ""
python3 -m http.server 8080 --directory dist
