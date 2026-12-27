#!/bin/bash
# bash nxirr.sh <dosja e python me scipy> <dosja e kitares> emri=skedari.mp3 [emri=skedari.mp3 ...]  : del ig-<emri>.mp4 dhe tiktok-<emri>.mp4
PY=$1; M=$2; shift 2; E=(); for a in "$@"; do n=${a%%=*}; E+=($n); [ -f $n.html ] || sed "s#sije.js#$n.js#" sije.html > $n.html; done
node tinguj.cjs "${E[@]}" >/dev/null; for n in "${E[@]}"; do node kap.cjs $n.html 24 v-$n.mp4; done
for a in "$@"; do $PY/bin/python zeri.py ${a%%=*} v-${a%%=*}.mp4 $M/${a#*=} & done; wait; rm -f *.wav
for n in "${E[@]}"; do for k in ig tiktok; do f=$k-$n.mp4; echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) $(ffmpeg -hide_banner -i $f -af volumedetect -vn -f null - 2>&1 | grep -oE '(mean|max)_volume: [-0-9.]+' | tr '\n' ' ')"; done; done
