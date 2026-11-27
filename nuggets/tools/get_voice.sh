#!/usr/bin/env bash
# Lädt die deutsche Piper-Stimme "thorsten" (Qualitätsstufe low) von den Piper-Releases auf GitHub.
# Bessere Stimmen (medium/high) gibt es unter https://huggingface.co/rhasspy/piper-voices – Pfad dann per PIPER_VOICE setzen.
set -euo pipefail
cd "$(dirname "$0")" && mkdir -p voices && cd voices
[ -f de-thorsten-low.onnx ] && exit 0
curl -fsSL https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-de-thorsten-low.tar.gz | tar xz
