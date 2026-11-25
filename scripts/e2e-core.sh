#!/usr/bin/env bash
# 活体集成测试（core 代码路径打真实内核）—— bash scripts/e2e-core.sh
# 前置：隔离靶场实例（写型冒烟禁直打在用工作区——见 CONTRIBUTING「内核靶场约定」）。
# 可选脚本语义：工作区不可达/缺凭据 → SKIP 退出 0；靶场守卫拒绝 → 退出 1。
# 结果：vitest 退出码直通；测试数据落在专用笔记本 siyuan-home-smoke-真机批 内，跑完自清理。
set -u
export MSYS2_ARG_CONV_EXCL="*"
# 必须显式传入隔离靶场凭据（禁止回落宿主 ~/.config/siyuan/env 或默认端口 6806）
SIYUAN_URL="${SIYUAN_BASE_URL:-${SIYUAN_URL:-}}"
SIYUAN_TOKEN="${SIYUAN_TOKEN:-}"
if [ -z "$SIYUAN_URL" ] || [ -z "$SIYUAN_TOKEN" ]; then
    echo "SKIP：必须显式设置隔离靶场 SIYUAN_BASE_URL（或 SIYUAN_URL）与 SIYUAN_TOKEN"
    exit 0
fi
export SIYUAN_URL SIYUAN_TOKEN

echo "== 门禁（单次探测）=="
v=$(curl -sS --max-time 5 -X POST "$SIYUAN_URL/api/notebook/lsNotebooks" -H "Authorization: Token $SIYUAN_TOKEN" -H "Content-Type: application/json" -d '{}' 2>/dev/null | head -c 20)
if [ -z "$v" ]; then
    echo "SKIP：工作区不可用（401 外来工作区 / 429 鉴权锁定 / 内核未启动）——稍后重跑，严禁循环重试"
    exit 0
fi
SCRIPT_DIR=$(cd "$(dirname "$0")" && pwd)
echo "== 靶场守卫（清扫残留 + 共享内核防呆）=="
node "$SCRIPT_DIR/lib/smoke-kernel.mjs" || exit 1
echo "靶场在线 → 活体集成测试"
pnpm exec vitest run --config vitest.live.config.ts "$@"
