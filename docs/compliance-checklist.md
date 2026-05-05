# AI Video Production Checklist

This checklist is for AI video teams preparing short drama, animated drama,
commerce, or brand creative workflows.

It is not legal advice. It is a production hygiene checklist for developers.

## Before Generation

- Record the source of every input image, video, audio, voice, and character
  reference.
- Avoid using real people's faces, voices, likeness, or identifiable style
  without permission.
- Avoid prompts that intentionally imitate a specific public figure.
- Keep prompt, parameter, model, and source-material records for every task.
- Decide whether the output needs an AI-generated label or watermark.

## During Generation

- Store the model id, prompt, input asset ids, duration, resolution, aspect
  ratio, and generation timestamp.
- Store retry count and rejected outputs when evaluating accepted cost.
- Keep separate notes for user-supplied assets versus stock or licensed assets.
- Prefer small same-prompt tests before large batch runs.

## Before Publishing

- Review whether any generated face, voice, costume, setting, or character is
  recognizably tied to a real person or protected work.
- Add AI-generated labels where required by platform or local rules.
- Preserve records for model call, source material, and final output.
- Do not claim legal clearance just because a video was AI-generated.

## Hosted DanceHorse Fields To Preserve

The hosted product should preserve:

- `task_id`
- `model`
- `provider_model`
- `prompt`
- `input_asset_sources`
- `duration`
- `resolution`
- `aspect_ratio`
- `retry_count`
- `accepted_output`
- `credits_estimated`
- `credits_charged`
- `ai_generated_label`
- `created_at`
- `completed_at`
