#!/usr/bin/env bash
# Lädt die deutsche Piper-Stimme "kerstin" (Qualitätsstufe low) aus dem offiziellen Repository rhasspy/piper-voices.
# Andere Stimmen: https://huggingface.co/rhasspy/piper-voices – Pfad dann per PIPER_VOICE setzen.
set -euo pipefail
cd "$(dirname "$0")" && mkdir -p voices && cd voices
[ -f de-kerstin-low.onnx ] && exit 0
BASE=https://huggingface.co/rhasspy/piper-voices/resolve/main/de/de_DE/kerstin/low
curl -fsSL -o de-kerstin-low.onnx      "$BASE/de_DE-kerstin-low.onnx"
curl -fsSL -o de-kerstin-low.onnx.json "$BASE/de_DE-kerstin-low.onnx.json"
