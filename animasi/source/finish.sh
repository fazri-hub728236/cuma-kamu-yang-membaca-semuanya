set -e
PD="/c/Users/NAMA-USER/OneDrive/Desktop/02 Cuma Kamu yang Membaca Semuanya"; FD="/c/Users/NAMA-USER/Videos/Konten Self Healing/02 Cuma Kamu yang Membaca Semuanya"; OUT="$FD/Cuma Kamu yang Membaca Semuanya - Upload.mp4"
python amb11.py; bash render11.sh "$PD/Scene 11.mp4"
ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames,duration -of compact "$PD/Scene 11.mp4"
python final_audio.py; node final.js render "$OUT"
cp s11_part.js scene11.js build11.py amb11.py amb11.wav render11.sh finish.sh final.js final_audio.py capup.json "$PD/source/"
ffprobe -v error -count_frames -show_entries stream=codec_name,width,height,nb_read_frames,duration -of compact "$OUT"
ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
n=0; rm -f fz_*.png; for t in 4 46 61 78 83.6 96 112 113 121 129 134 139; do ffmpeg -v error -y -ss $t -i "$OUT" -frames:v 1 -vf scale=400:-1 fz_$(printf %02d $n).png; n=$((n+1)); done
ffmpeg -v error -y -i fz_%02d.png -vf tile=6x2 -frames:v 1 final.png; echo ALLDONE
