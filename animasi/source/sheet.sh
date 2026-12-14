# sheet.sh t1,t2,... cols out
${B:-python build2.py} && node ${N:-scene2.js} still $1 q || exit 1
IFS=, read -ra A <<< "$1"; n=0; rm -f z_*.png; for t in "${A[@]}"; do cp q$t.png z_$(printf %02d $n).png; n=$((n+1)); done
ffmpeg -v error -y -i z_%02d.png -vf "scale=${4:-480}:-1,tile=$2" -frames:v 1 $3
