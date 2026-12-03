#!/bin/bash
# 拼网页版：只放运行需要的文件（编辑器 _server、editor.html、server.py 和工具都不放），并切成网页版设置：
#   - 版本号换成提交号，玩家不会拿到旧缓存
#   - 只放一周目：不带二周目及以后的差异文件（见 project/plugins.js 的 hasRound）
#   - 只放主塔 0–20 层：封出口、打倒吸血鬼就是结局（见 project/release.js），名字叫“魔塔 v1.0”
# 用法：tools/build-web.sh <输出目录> <版本号>
# GitHub Pages（.github/workflows/pages.yml）和 zlink.blog（zlink-server/deploy.sh）都用它。
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=$1
VER=$2

mkdir -p "$OUT"
cp -R index.html main.js styles.css logo.png logoDefault.png hkbdt.ttf ubuntu.ttf libs project "$OUT/"
find "$OUT" -name .DS_Store -delete

# 改一处，改不上就报错停下（源文件变了，这里要跟着改）
edit() {
	perl -pi -e "$2" "$OUT/$1"
	grep -qF -- "$3" "$OUT/$1" || { echo "build-web.sh：$1 里没改成（找不到 $3）" >&2; exit 1; }
}
# 脚本和图片的 ?v= 用这个版本号
edit main.js "s/this.version = \"[^\"]*\"/this.version = \"$VER\"/" "this.version = \"$VER\""
# main.js 和 styles.css 本身也带上版本号：普通刷新拿到新的 index.html 后就会请求新文件，不会用缓存里的旧版
edit index.html "s/src='main.js'/src='main.js?v=$VER'/; s/href='styles.css'/href='styles.css?v=$VER'/" "main.js?v=$VER"
grep -qF "styles.css?v=$VER" "$OUT/index.html"
edit project/rounds/index.js 's/main.roundFiles = \[[^\]]*\];/main.roundFiles = [];/' "main.roundFiles = [];"
rm "$OUT"/project/rounds/round*.js
edit project/release.js 's/^main.release = null;/main.release = main.releaseWeb;/' "main.release = main.releaseWeb;"
# 游戏名（firstData.title，两个 tab 缩进那一行）；存档用的 firstData.name 不能改，改了玩家存档全丢
edit project/data.js 's/^\t\t"title": "[^"]*"/\t\t"title": "魔塔 v1.0"/' '"title": "魔塔 v1.0"'
edit index.html 's#<title>[^<]*</title>#<title>魔塔 v1.0</title>#' "<title>魔塔 v1.0</title>"
echo "网页版已拼好：$OUT（版本 $VER）"
