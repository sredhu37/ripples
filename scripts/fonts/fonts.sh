#!/usr/bin/env bash
# npm run fonts: build the two app fonts (web/src/kit/fonts/Fredoka.woff2, Nunito.woff2).
# The design kit ships Fredoka and Nunito as Latin subsets without Polish letters (ADR 0018).
# build.py downloads the full Google Fonts files (pinned by commit and sha256) and cuts one
# woff2 per family with Latin, Latin Extended and the combining accents. Details: README.md.
# Needs uv. Runs in a few seconds.
set -euo pipefail

here=$(cd "$(dirname "$0")" && pwd)
venv="$here/.cache/venv"

if ! command -v uv >/dev/null; then
  echo "fonts: uv is missing (macOS: brew install uv)" >&2
  exit 1
fi

if [ ! -x "$venv/bin/python" ] || ! cmp -s "$here/requirements.txt" "$venv/requirements.txt"; then
  # PYTHONPATH from another Python setup would leak into the venv.
  PYTHONPATH='' uv venv --quiet --allow-existing --python 3.12 "$venv"
  PYTHONPATH='' uv pip install --quiet --python "$venv/bin/python" -r "$here/requirements.txt"
  cp "$here/requirements.txt" "$venv/requirements.txt"
fi

PYTHONPATH='' "$venv/bin/python" "$here/build.py"
