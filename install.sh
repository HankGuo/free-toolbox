#!/bin/bash
# 把 free-toolbox skill 软链安装到各主流 AI 编程工具的 skills 扫描目录。
# 软链而非复制:项目目录是唯一数据源,改一处,处处生效。
# 重复执行安全(幂等)。
set -e

SRC="$(cd "$(dirname "$0")" && pwd)/skills/free-toolbox"
if [ ! -f "$SRC/SKILL.md" ]; then
  echo "找不到 $SRC/SKILL.md,请在插件根目录运行本脚本" >&2
  exit 1
fi

TARGETS=(
  "$HOME/.agents/skills"      # 通用跨工具目录(Kimi Code 等会扫描)
  "$HOME/.kimi-code/skills"   # Kimi Code 专属
  "$HOME/.claude/skills"      # Claude Code 个人 skills
  "$HOME/.codex/skills"       # OpenAI Codex CLI
)

for dir in "${TARGETS[@]}"; do
  mkdir -p "$dir"
  dst="$dir/free-toolbox"
  if [ -e "$dst" ] && [ ! -L "$dst" ]; then
    mv "$dst" "$dst.bak.$(date +%Y%m%d%H%M%S)"
    echo "已备份原有目录: $dst"
  fi
  ln -sfn "$SRC" "$dst"
  echo "已安装: $dst -> $SRC"
done

echo ""
echo "完成。重启各工具的会话后生效。"
