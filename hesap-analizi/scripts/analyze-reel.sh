#!/usr/bin/env bash
# Tek bir Reels/Shorts videosunu "neden izlendi / neden kaydırıldı" çalışması için analiz eder.
#
# Kullanım: analyze-reel.sh <video.mp4> [çıktı-klasörü]
# Varsayılan çıktı: ./analiz/out/<ad>/  (bu klasörü git'e koyma)
#
# Üretilenler:
#   hook.jpg        ilk 3 sn, 0,5 sn'de bir kare (6 kare, soldan sağa) — hepsi birbirinden farklı olmalı
#   body.jpg        bütün video, saniyede 1 kare (satır başına 10 kare = 10 sn)
#   cuts.txt        sahne kesimi zamanları + her 10 sn'deki kesim sayısı + ilk kesim
#   transcript.*    whisper dökümü (varsa)
#   summary.txt     süre, çözünürlük, fps, ses yüksekliği (LUFS), kesim özeti
#
# Ortam değişkenleri (isteğe bağlı):
#   WHISPER_CLI    whisper.cpp ikili dosyası (ör. .../whisper.cpp/build/bin/whisper-cli)
#   WHISPER_MODEL  ggml modeli (ör. ggml-large-v3-turbo-q5_0.bin)
#   WHISPER_LANG   döküm dili (varsayılan: tr)
#   SCENE_THRESH   kesim eşiği 0–1 (varsayılan: 0.30)
# Gerekli: ffmpeg, ffprobe, python3.
set -euo pipefail

in="${1:?Kullanım: analyze-reel.sh <video.mp4> [çıktı-klasörü]}"
name="$(basename "${in%.*}")"
out="${2:-./analiz/out/$name}"
lang="${WHISPER_LANG:-tr}"
thresh="${SCENE_THRESH:-0.30}"
mkdir -p "$out"

dur="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$in")"
res="$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$in")"

# 1) hook: 0–3 sn, 0,5 sn'de bir
ffmpeg -loglevel error -y -t 3 -i "$in" -vf "fps=2,scale=360:-2,tile=6x1:padding=6:color=white" -frames:v 1 "$out/hook.jpg"

# 2) gövde: saniyede 1 kare, satır başına 10
rows=$(python3 -c "import math;print(max(1,math.ceil(float('$dur')/10)))")
ffmpeg -loglevel error -y -i "$in" -vf "fps=1,scale=216:-2,tile=10x${rows}:padding=4:color=white" -frames:v 1 "$out/body.jpg"

# 3) sahne kesimleri
ffmpeg -hide_banner -i "$in" -vf "select='gt(scene,${thresh})',showinfo" -an -f null - 2>&1 \
  | grep -o "pts_time:[0-9.]*" | cut -d: -f2 > "$out/cuts.raw" || true
python3 - "$out/cuts.raw" "$dur" > "$out/cuts.txt" <<'PY'
import sys, math
cuts = [float(x) for x in open(sys.argv[1]) if x.strip()]
dur = float(sys.argv[2])
print("cuts (s):", " ".join(f"{c:.2f}" for c in cuts))
print(f"total cuts: {len(cuts)}  avg shot length: {dur/(len(cuts)+1):.2f}s")
for b in range(math.ceil(dur / 10)):
    n = sum(1 for c in cuts if b * 10 <= c < b * 10 + 10)
    print(f"{b*10:>3}-{b*10+10:<3}s: {n} cuts")
gaps = [b - a for a, b in zip([0.0] + cuts, cuts + [dur])]
print(f"longest gap without a cut: {max(gaps):.2f}s")
first = next((c for c in cuts), None)
print("first cut at:", f"{first:.2f}s" if first is not None else "none")
PY
rm -f "$out/cuts.raw"

# 4) ses yüksekliği
lufs="$(ffmpeg -hide_banner -i "$in" -af ebur128 -f null - 2>&1 | grep -E '^\s+I:' | tail -1 | awk '{print $2}')" || lufs="n/a"

# 5) döküm (whisper.cpp)
if [ -n "${WHISPER_CLI:-}" ] && [ -x "${WHISPER_CLI}" ] && [ -f "${WHISPER_MODEL:-}" ]; then
  ffmpeg -loglevel error -y -i "$in" -ar 16000 -ac 1 -c:a pcm_s16le "$out/audio.wav"
  "$WHISPER_CLI" -m "$WHISPER_MODEL" -l "$lang" -t 8 -osrt -otxt -of "$out/transcript" -f "$out/audio.wav" >/dev/null 2>&1 \
    || echo "whisper failed" > "$out/transcript.txt"
  rm -f "$out/audio.wav"
else
  echo "whisper yok (WHISPER_CLI / WHISPER_MODEL ayarlanmadı)" > "$out/transcript.txt"
fi

{
  echo "file: $in"
  echo "duration: ${dur}s"
  echo "video (w,h,fps): $res"
  echo "loudness: ${lufs} LUFS"
  head -2 "$out/cuts.txt"
  tail -2 "$out/cuts.txt"
} > "$out/summary.txt"
cat "$out/summary.txt"
