#!/usr/bin/env sh
set -eu

if [ -f .env ]; then
  set -a
  . ./.env
  set +a
fi

BASE_URL="${DANCEHORSE_BASE_URL:-https://api.dancehorse.ai}"
API_KEY="${DANCEHORSE_API_KEY:-}"

if [ -z "$API_KEY" ]; then
  echo "Set DANCEHORSE_API_KEY first." >&2
  exit 1
fi

curl -sS "$BASE_URL/v1/videos/generations" \
  -H "Authorization: Bearer $API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "seedance-2.0",
    "scene": "short_drama",
    "prompt": "A vertical short drama shot. A young founder stands in a rainy alley, holding a cracked phone, cinematic lighting.",
    "duration": 5,
    "resolution": "720P",
    "aspect_ratio": "9:16",
    "watermark": true
  }'
