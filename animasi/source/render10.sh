# render10.sh <output.mp4> : 351 frames in 6 parallel parts
python build10.py; rm -f l10.txt
for i in 0 1 2 3 4 5; do a=$((i*59)); b=$((a+59)); [ $b -gt 351 ] && b=351; echo "file r$i.mkv" >> l10.txt; node scene10.js range $a $b | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -qp 0 -preset ultrafast r$i.mkv & done; wait
ffmpeg -v error -y -f concat -i l10.txt -i amb10.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t 11.7 -movflags +faststart "$1"
