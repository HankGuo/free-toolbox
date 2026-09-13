#!/bin/bash
# 把本仓库 skills/ 下的 12 个独立 skill 软链安装到各主流 AI 编程工具的 skills 扫描目录。
# 软链而非复制:项目目录是唯一数据源,改一处,处处生效。
# 重复执行安全(幂等)。
set -e

SKILLS_DIR="$(cd "$(dirname "$0")" && pwd)/skills"
if [ ! -d "$SKILLS_DIR" ]; then
  echo "找不到 $SKILLS_DIR,请在插件根目录运行本脚本" >&2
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

  # 清理旧版单一 free-toolbox skill 的残留(软链直接删;真实目录先备份)
  legacy="$dir/free-toolbox"
  if [ -L "$legacy" ]; then
    rm "$legacy"
    echo "已移除旧链接: $legacy"
  elif [ -e "$legacy" ]; then
    mv "$legacy" "$legacy.bak.$(date +%Y%m%d%H%M%S)"
    echo "已备份原有目录: $legacy"
  fi

  for skill in "$SKILLS_DIR"/*/; do
    src="${skill%/}"
    name="$(basename "$src")"
    [ -f "$src/SKILL.md" ] || continue
    dst="$dir/$name"
    if [ -L "$dst" ]; then
      rm "$dst"
    elif [ -e "$dst" ]; then
      mv "$dst" "$dst.bak.$(date +%Y%m%d%H%M%S)"
      echo "已备份原有目录: $dst"
    fi
    ln -sfn "$src" "$dst"
    echo "已安装: $dst -> $src"
  done
done

echo ""
echo "完成。重启各工具的会话后生效。"
