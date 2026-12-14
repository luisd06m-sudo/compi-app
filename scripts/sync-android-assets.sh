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

# Inject Supabase credentials from environment variables (e.g., GitHub Secrets)
if [[ -n "${SUPABASE_URL:-}" && -n "${SUPABASE_ANON_KEY:-}" ]]; then
  python3 - "$TARGET_DIR/js/config.js" "$SUPABASE_URL" "$SUPABASE_ANON_KEY" <<'PY'
import json, re, sys
from urllib.parse import urlparse

cfg_path = sys.argv[1]
raw_url = sys.argv[2].strip().strip("\"'` ")
raw_key = sys.argv[3].strip().strip("\"'` ")

# Guard against accidentally swapped secrets
if re.match(r"^(sb_publishable_|eyJ)", raw_url, re.I) and re.search(r"supabase\.(co|in|com)", raw_key, re.I):
    raw_url, raw_key = raw_key, raw_url

# Normalize URL (supports /rest/v1, dashboard links, or bare host)
dash = re.search(r"supabase\.com/dashboard/project/([a-z0-9_-]+)", raw_url, re.I)
if dash:
    norm_url = f"https://{dash.group(1).lower()}.supabase.co"
else:
    if not re.match(r"^https?://", raw_url, re.I):
        raw_url = "https://" + raw_url
    parsed = urlparse(raw_url)
    norm_url = f"https://{parsed.hostname.lower()}" if parsed.hostname else raw_url.rstrip("/")

with open(cfg_path, "r", encoding="utf-8") as f:
    src = f.read()

# Use JSON string encoding so special chars never break JS syntax
src = src.replace('"__COMPI_SUPABASE_URL__"', json.dumps(norm_url))
src = src.replace('"__COMPI_SUPABASE_ANON_KEY__"', json.dumps(raw_key))

with open(cfg_path, "w", encoding="utf-8") as f:
    f.write(src)

print("Injected and normalized Supabase config into Android bundle.")
PY
fi

echo "Synced web assets into $TARGET_DIR"
