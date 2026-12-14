# render2.sh <output.mp4> : 384 frames in 6 parallel parts
python build2.py; rm -f l2.txt
for i in 0 1 2 3 4 5; do a=$((i*64)); echo "file r$i.mkv" >> l2.txt; node scene2.js range $a $((a+64)) | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -qp 0 -preset ultrafast r$i.mkv & done; wait
ffmpeg -v error -y -f concat -i l2.txt -i amb2.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t 12.8 -movflags +faststart "$1"
