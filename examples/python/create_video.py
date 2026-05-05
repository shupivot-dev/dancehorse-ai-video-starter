import json
import os
import sys
import urllib.request


BASE_URL = os.environ.get("DANCEHORSE_BASE_URL", "https://api.dancehorse.ai")
API_KEY = os.environ.get("DANCEHORSE_API_KEY")


if not API_KEY:
    raise SystemExit("Set DANCEHORSE_API_KEY before running this example.")


payload = {
    "model": "seedance-2.0",
    "scene": "short_drama",
    "prompt": (
        "A vertical short drama shot. A young founder stands in a rainy alley, "
        "holding a cracked phone, cinematic lighting."
    ),
    "duration": 5,
    "resolution": "720P",
    "aspect_ratio": "9:16",
    "watermark": True,
}

request = urllib.request.Request(
    f"{BASE_URL}/v1/videos/generations",
    data=json.dumps(payload).encode("utf-8"),
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    },
    method="POST",
)

try:
    with urllib.request.urlopen(request, timeout=60) as response:
        print(response.read().decode("utf-8"))
except urllib.error.HTTPError as exc:
    sys.stderr.write(exc.read().decode("utf-8"))
    raise
