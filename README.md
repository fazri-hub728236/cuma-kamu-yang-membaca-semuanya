# Cuma Kamu yang Membaca Semuanya

Video self-healing vertikal (1080x1920, 30 fps, 2:25) dari **Peluk Pelan** (@pelukpelan). Semua animasinya digambar dengan kode (Node.js + `@napi-rs/canvas`) dan dirender dengan FFmpeg.

- `final/` - video siap unggah, sampul, audio final, voice over, naskah, subtitle, dan prompt
- `animasi/` - adegan 1-11 (MP4) dan naskah
- `animasi/source/` - kode semua adegan, suara latar, caption, watermark, dan ekspor

## Mengambil proyek
File media disimpan dengan Git LFS:

    git lfs install
    git clone <alamat repo ini>

## Merender ulang
Butuh Node.js, Python + numpy, FFmpeg, dan Git Bash. Jalankan `npm install` di `animasi/source`, ganti `NAMA-USER` di `final.js`, `final_audio.py`, dan `finish.sh` dengan alamat folder di komputermu, lalu jalankan `bash finish.sh` (adegan 11, campuran audio, ekspor akhir).

File musik latar mentah (`backsound.mp3`, `Backsound 2-25.mp3`) tidak disertakan karena alasan hak cipta.
