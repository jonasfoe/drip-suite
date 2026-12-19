#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd -- "$SCRIPT_DIR/../.." && pwd)"
OUT_DIR="${1:-$SCRIPT_DIR/out}"
SVG="$SCRIPT_DIR/screenshot-overlays.svg"
BASE_PNG="$SCRIPT_DIR/screenshot.png"

if ! command -v rsvg-convert >/dev/null 2>&1; then
  echo "Error: rsvg-convert is required but not found in PATH." >&2
  exit 1
fi

for required in "$SVG" "$BASE_PNG"; do
  if [[ ! -f "$required" ]]; then
    echo "Error: missing required file: $required" >&2
    exit 1
  fi
done

TMP_CSS="$(mktemp --suffix=.css)"
trap 'rm -f "$TMP_CSS"' EXIT

export_variant() {
  local out_path="$1"
  local active_layer="${2:-}"

  mkdir -p "$(dirname "$out_path")"

  cat > "$TMP_CSS" <<EOF
#layer-base { display: inline !important; }
#layer-dim-dripgrep, #layer-dim-dripview, #layer-dim-dripdb { display: none !important; }
EOF
  if [[ -n "$active_layer" ]]; then
    printf '#%s { display: inline !important; }\n' "$active_layer" >> "$TMP_CSS"
  fi

  rsvg-convert -w 1600 -h 900 -s "$TMP_CSS" "$SVG" -o "$out_path"
  echo "Exported $out_path"
}

export_variant "$REPO_ROOT/images/screenshot-suite.png"
export_variant "$OUT_DIR/screenshot-search.png" "layer-dim-dripgrep"
export_variant "$OUT_DIR/screenshot-viewer.png" "layer-dim-dripview"
export_variant "$OUT_DIR/screenshot-dripdb.png" "layer-dim-dripdb"
