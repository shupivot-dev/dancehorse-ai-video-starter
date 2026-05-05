# DanceHorse Client Events

Dependency-free JavaScript helpers for starter attribution events.

This package is intentionally small. It is not a warehouse client and it does
not contain Kafka, ClickHouse, billing, or provider routing logic.

## Usage

```js
import {
  createClientEvent,
  createVideoJobSubmittedEvent,
  emitClientEvent
} from "@dancehorse/client-events";

const event = createVideoJobSubmittedEvent({
  actor_id: "dev_team_demo",
  session_id: "sess_demo",
  trace_id: "trace_demo",
  scene_pack: "short-drama-workshop",
  model: "seedance-2.0",
  metadata: {
    duration: 5,
    resolution: "720P",
    aspect_ratio: "9:16"
  }
});

await emitClientEvent(event, {
  endpoint: "https://receive.videomodelbenchmark.com/events"
});
```

Environment defaults:

```text
DANCEHORSE_EVENTS_ENDPOINT=https://receive.videomodelbenchmark.com/events
DANCEHORSE_ATTRIBUTION_SOURCE=github-starter
```
