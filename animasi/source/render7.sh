# render2.sh <output.mp4> : 225 frames in 5 parallel parts
python build7.py; rm -f l7.txt
for i in 0 1 2 3 4; do a=$((i*45)); echo "file r$i.mkv" >> l7.txt; node scene7.js range $a $((a+45)) | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -qp 0 -preset ultrafast r$i.mkv & done; wait
ffmpeg -v error -y -f concat -i l7.txt -i amb7.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -t 7.5 -movflags +faststart "$1"
