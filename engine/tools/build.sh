#!/bin/bash
# usage (from engine/): bash tools/build.sh <slug>  -> cues + mix + frames + ../videos/<slug>.mp4
set -e; cd "$1"; s=$(basename "$PWD")
python3 ../tools/autocues.py; python3 ../tools/mix.py > mix.log 2>&1
rm -rf fr; node ../render.js video > render.log 2>&1
ffmpeg -v error -y -framerate 30 -i fr/%05d.jpg -i mix.wav -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart /tmp/build_$s.mp4
ffprobe -v error /tmp/build_$s.mp4 && mv -f /tmp/build_$s.mp4 ../../videos/$s.mp4   # write elsewhere, then move: a git sync mid-encode can't corrupt the video
rm -rf fr still_*.png; echo "built $s $(ffprobe -v error -show_entries format=duration -of csv=p=0 ../../videos/$s.mp4)"
