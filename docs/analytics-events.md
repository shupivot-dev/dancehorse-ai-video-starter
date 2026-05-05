# Analytics Events

Stage: Current build scope

This repository exposes the public client event contract for DanceHorse starter
templates. It does not expose the hosted analytics warehouse, Kafka topics,
ClickHouse credentials, provider cost rules, or billing control plane.

The purpose is simple:

```text
VBM recommendation -> DanceHorse Try API -> video job -> credits -> usage log
```

Developers should be able to emit enough events for attribution and production
hygiene without seeing private infrastructure.

## Public Event Flow

```text
GitHub starter
  -> client event logger
  -> https://receive.videomodelbenchmark.com/events
  -> hosted receive pipeline
  -> hosted warehouse and dashboards
```

Private hosted systems may map events into streams such as recommendation,
web, skill, or arena events. The exact Kafka and ClickHouse configuration is
not part of this repository.

## Required Event Envelope

Every event should include:

```json
{
  "event_id": "evt_01jexample",
  "event_name": "video_job_submitted",
  "occurred_at": "2026-05-05T12:00:00.000Z",
  "source": "github-starter",
  "actor_id": "dev_team_demo",
  "session_id": "sess_demo",
  "trace_id": "trace_demo",
  "scene_pack": "short-drama-workshop",
  "model": "seedance-2.0",
  "metadata": {}
}
```

## Recommended Event Names

Use these names first:

| Event | When to emit |
| --- | --- |
| `recommendation_viewed` | A VBM recommendation or model card is viewed. |
| `try_api_opened` | A developer opens the Apifox-first Try API flow. |
| `model_selected` | A developer selects a model for a scene pack. |
| `video_job_submitted` | A video generation request is accepted by the client. |
| `video_job_completed` | A generation finishes and has an output URL. |
| `video_job_failed` | A generation fails or is rejected. |
| `usage_log_created` | A job is persisted into a usage or production log. |
| `starter_pack_charged` | A first recharge or starter-pack purchase is completed. |
| `usage_feedback_submitted` | A team reports accepted output, retry count, or quality notes. |

## Production Metadata

For AI video production hygiene, include these metadata fields where possible:

```json
{
  "duration": 5,
  "resolution": "720P",
  "aspect_ratio": "9:16",
  "credits_estimated": 20,
  "credits_charged": 18,
  "retry_count": 2,
  "accepted_output": true,
  "input_asset_sources": ["user_uploaded_image"],
  "ai_generated_label": true
}
```

Do not send secrets, raw provider keys, private customer contracts, or sensitive
source assets in the event metadata.

## Hosted Boundary

Open source:

- Event names.
- Safe envelope schema.
- Client-side helper functions.
- Example JSONL.

Hosted:

- API key authentication.
- Fraud checks.
- Billing and Stripe recharge.
- Provider cost and routing.
- Kafka / ClickHouse / dashboard configuration.
- Private benchmark datasets.

## Local Example

See:

- [packages/client-events](../packages/client-events)
- [examples/events/client-events.jsonl](../examples/events/client-events.jsonl)
