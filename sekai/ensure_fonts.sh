#!/bin/bash
# フォント確認（サムネ生成・Remotion書き出し・pipeline書き出しの前に必ず通す）。
# Noto Sans CJK JP の Black(900) が無いと、別のフォントで黙って描かれる（2026-12-05 24話サムネで発生）。
# 無ければ apt で自動インストール。それでも無ければ exit 1 で書き出しを止める。
check() { fc-match "Noto Sans CJK JP:weight=900" family style 2>/dev/null | grep -q "Noto Sans CJK JP" && fc-match "Noto Sans CJK JP:weight=900" style 2>/dev/null | grep -qi "black"; }
if check; then exit 0; fi
echo "[ensure_fonts] Noto Sans CJK JP Black が無いのでインストールします…" >&2
SUDO=""; [ "$(id -u)" != "0" ] && SUDO="sudo"
$SUDO apt-get update -q >/dev/null 2>&1
$SUDO apt-get install -y -q fonts-noto-cjk fonts-noto-cjk-extra >/dev/null 2>&1
fc-cache -f >/dev/null 2>&1
if check; then echo "[ensure_fonts] OK" >&2; exit 0; fi
echo "[ensure_fonts] ERROR: Noto Sans CJK JP Black を用意できませんでした。書き出しを止めます（別フォントで描かれてしまうため）。" >&2
exit 1
