# DanceHorse AI Video Starter

GitHub-first open-source starter templates for building AI video workflows with
DanceHorse.

This repository follows the Barney / Yusheng developer-ecosystem plan:

```text
GitHub open source -> Apifox-first Try API -> hosted scene pack -> credits -> usage log
```

It is for developers inside short drama, animated drama, and commerce teams who
want to test, fork, and adapt AI video production flows before moving to the
hosted DanceHorse API, credits, and usage tracking experience.

The goal is not to publish another generic video demo. The goal is to use
GitHub as the trust layer for vertical developers, then send qualified usage to
DanceHorse hosted scene packs.

## What This Is

DanceHorse AI Video Starter provides:

- A minimal OpenAPI contract for DanceHorse video generation.
- Apifox-first API debugging instructions.
- Example curl requests for the first successful video call.
- Two open-source Skills / Scene Packs adapted from mature workflow patterns:
  - Short Drama Workshop
  - Infinite Canvas Workflow
- Prompt examples for short drama, animated drama, and commerce video tasks.
- A dependency-free client event logger for hosted attribution.
- A lightweight AI video production compliance checklist.

See [docs/open-source-strategy.md](docs/open-source-strategy.md) for the current
build scope and future planning boundary.

## What This Is Not

This repo is not:

- A token relay or API reseller.
- A credentials pooling system.
- A full SaaS billing system.
- A hosted production console.
- A promise that any model will produce viral or legally compliant content.

Real production usage should go through DanceHorse hosted API keys, credits,
usage logs, and model routing rules.

AWS Marketplace, Codex/Copilot plugin distribution, BYOK enterprise packaging,
and North America app-matrix growth are future planning surfaces. They are not
part of this starter repo's current build scope.

## Quick Start

1. Copy the environment template:

```bash
cp .env.example .env
```

2. Add your DanceHorse API key:

```bash
DANCEHORSE_API_KEY=dh_live_xxx
```

3. Run a sample request:

```bash
sh examples/curl/create-video.sh
```

4. Poll the task status:

```bash
sh examples/curl/get-video.sh video_01hxyz
```

## Try In Apifox

DanceHorse is Apifox-first. Import this file into Apifox:

```text
openapi/dancehorse-openapi.yaml
```

Recommended Apifox environments:

```text
Production: https://api.dancehorse.ai
Sandbox: https://api-sandbox.dancehorse.ai
```

Recommended variable:

```text
DANCEHORSE_API_KEY
```

See [docs/apifox-setup.md](docs/apifox-setup.md).

## Production Checklist

Before scaling any generated video workflow, review:

- [docs/open-source-strategy.md](docs/open-source-strategy.md)
- [docs/open-source-boundary.md](docs/open-source-boundary.md)
- [docs/analytics-events.md](docs/analytics-events.md)
- [docs/compliance-checklist.md](docs/compliance-checklist.md)

## Skills / Scene Packs

### Short Drama Workshop

Use this when you want to build a short drama, AI drama, or animated drama
workflow around scene prompts, aspect ratios, model selection, and retry logs.

See [templates/short-drama-workshop](templates/short-drama-workshop).
Agent-facing instructions live at
[skills/short-drama-workshop/SKILL.md](skills/short-drama-workshop/SKILL.md).

### Infinite Canvas Workflow

Use this when you want to build a canvas-style creative workflow for video
concepts, product visuals, storyboard blocks, and reusable prompt modules.

See [templates/infinite-canvas-workflow](templates/infinite-canvas-workflow).
Agent-facing instructions live at
[skills/infinite-canvas-workflow/SKILL.md](skills/infinite-canvas-workflow/SKILL.md).

## Usage Events

The hosted product records recommendation, API trial, generation, recharge, and
usage feedback events. The open-source repo includes the public client-side
event contract only; Kafka, ClickHouse, billing, and provider routing remain
hosted.

Start with:

- [docs/analytics-events.md](docs/analytics-events.md)
- [packages/client-events](packages/client-events)
- [examples/events/client-events.jsonl](examples/events/client-events.jsonl)

Minimal JavaScript usage:

```js
import { createClientEvent, emitClientEvent } from "./packages/client-events/src/index.js";

await emitClientEvent(
  createClientEvent({
    event_name: "video_job_submitted",
    actor_id: "dev_team_demo",
    scene_pack: "short-drama-workshop",
    model: "seedance-2.0",
    source: "github-starter"
  })
);
```

## Hosted Version

The open-source templates are intentionally small. The hosted DanceHorse product
adds:

- API key management.
- Credits and Stripe recharge.
- Usage logs.
- Provider cost and retry tracking.
- VBM attribution.
- Scene-pack recommendations.

AWS Marketplace packaging can happen after the GitHub template, hosted scene
pack, first recharge, and repeated recharge loop has evidence. See
[docs/aws-marketplace-readiness.md](docs/aws-marketplace-readiness.md).

Public links:

- DanceHorse: https://dancehorse.ai
- Try API: https://dancehorse.ai/try-api
- Video Model Benchmark: https://videomodelbenchmark.com

## License

MIT. See [LICENSE](LICENSE).
