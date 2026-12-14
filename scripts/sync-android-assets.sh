#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET_DIR="$ROOT_DIR/android/app/src/main/assets/www"

rm -rf "$TARGET_DIR"
mkdir -p "$TARGET_DIR"

cp "$ROOT_DIR/index.html" "$TARGET_DIR/"
cp "$ROOT_DIR/manifest.json" "$TARGET_DIR/"
cp "$ROOT_DIR/sw.js" "$TARGET_DIR/"
cp -R "$ROOT_DIR/css" "$TARGET_DIR/"
cp -R "$ROOT_DIR/js" "$TARGET_DIR/"
cp -R "$ROOT_DIR/data" "$TARGET_DIR/"
cp -R "$ROOT_DIR/icons" "$TARGET_DIR/"

# Optionally inject Supabase credentials from environment variables (e.g., GitHub Secrets)
if [[ -n "${SUPABASE_URL:-}" && -n "${SUPABASE_ANON_KEY:-}" ]]; then
  python3 - "$TARGET_DIR/js/config.js" "$SUPABASE_URL" "$SUPABASE_ANON_KEY" <<'PY'
import sys
cfg_path, sb_url, sb_key = sys.argv[1], sys.argv[2].strip().rstrip("/"), sys.argv[3].strip()
with open(cfg_path, "r", encoding="utf-8") as f:
    src = f.read()
src = src.replace("__COMPI_SUPABASE_URL__", sb_url).replace("__COMPI_SUPABASE_ANON_KEY__", sb_key)
with open(cfg_path, "w", encoding="utf-8") as f:
    f.write(src)
print("Injected SUPABASE_URL and SUPABASE_ANON_KEY into Android bundle.")
PY
fi

echo "Synced web assets into $TARGET_DIR"
