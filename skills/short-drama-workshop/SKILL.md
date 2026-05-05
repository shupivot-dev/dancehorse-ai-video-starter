# Short Drama Workshop Skill

Use this skill when a developer wants to test a short drama, AI drama, or
animated drama scene against DanceHorse video models.

## Current Build Scope

This skill should help the user:

- Start from the Short Drama Workshop scene pack.
- Choose Seedance 2.0 for the first low-friction production test.
- Use Apifox-first Try API rather than a Playground-first flow.
- Preserve task, prompt, model, retry, and accepted-output records.
- Move production usage to hosted DanceHorse credits and usage logs.

## Default Request Shape

```json
{
  "model": "seedance-2.0",
  "scene": "short_drama",
  "prompt": "A vertical short drama shot with one clear character action, emotional close-up, cinematic lighting.",
  "duration": 5,
  "resolution": "720P",
  "aspect_ratio": "9:16",
  "watermark": true
}
```

## Guardrails

- Do not promise viral performance or platform approval.
- Do not use real people, voices, likenesses, or identifiable IP without rights.
- Do not expose provider keys, account pools, or routing rules.
- Treat AWS Marketplace, Codex/Copilot distribution, and app-matrix growth as
  future planning unless the user explicitly asks for roadmap notes.

## Recommended Follow-Up Event

Emit `video_job_submitted`, then `usage_feedback_submitted` after the developer
records retry count and accepted output.
