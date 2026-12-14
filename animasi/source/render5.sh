# render2.sh <output.mp4> : 246 frames in 6 parallel parts
python build5.py; rm -f l5.txt
for i in 0 1 2 3 4 5; do a=$((i*41)); echo "file r$i.mkv" >> l5.txt; node scene5.js range $a $((a+41)) | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -qp 0 -preset ultrafast r$i.mkv & done; wait
ffmpeg -v error -y -f concat -i l5.txt -i amb5.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t 8.2 -movflags +faststart "$1"
