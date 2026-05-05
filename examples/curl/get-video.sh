#!/usr/bin/env sh
set -eu

if [ -f .env ]; then
  set -a
  . ./.env
  set +a
fi

BASE_URL="${DANCEHORSE_BASE_URL:-https://api.dancehorse.ai}"
API_KEY="${DANCEHORSE_API_KEY:-}"
VIDEO_ID="${1:-}"

if [ -z "$API_KEY" ]; then
  echo "Set DANCEHORSE_API_KEY first." >&2
  exit 1
fi

if [ -z "$VIDEO_ID" ]; then
  echo "Usage: sh examples/curl/get-video.sh video_01hxyz" >&2
  exit 1
fi

curl -sS "$BASE_URL/v1/videos/generations/$VIDEO_ID" \
  -H "Authorization: Bearer $API_KEY"
