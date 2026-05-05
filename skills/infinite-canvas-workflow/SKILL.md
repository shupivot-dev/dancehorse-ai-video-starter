# Infinite Canvas Workflow Skill

Use this skill when a developer wants to explore a canvas-style AI video
workflow for storyboard blocks, commerce shots, prompt modules, or reusable
scene planning.

## Current Build Scope

This skill should help the user:

- Break a video concept into reusable prompt blocks.
- Select a scene pack and model for the first API test.
- Use Apifox-first Try API.
- Track model, prompt, asset source, retry count, and accepted output.
- Move production usage to hosted DanceHorse credits and usage logs.

## Default Request Shape

```json
{
  "model": "auto",
  "scene": "ecommerce",
  "prompt": "A clean product showcase with one primary object, one camera move, and one lighting style.",
  "duration": 5,
  "resolution": "720P",
  "aspect_ratio": "9:16",
  "watermark": true
}
```

## Guardrails

- This is not a full node editor or collaboration engine.
- Do not include private provider pricing, routing, or billing logic.
- Do not treat the canvas as legal clearance.
- Keep North America app-matrix and third-party plugin distribution as future
  planning unless the user explicitly asks for roadmap notes.

## Recommended Follow-Up Event

Emit `model_selected`, `video_job_submitted`, and `usage_log_created` when a
prompt block is promoted into a real production run.
