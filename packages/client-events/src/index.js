const DEFAULT_ENDPOINT = "https://receive.videomodelbenchmark.com/events";
const DEFAULT_SOURCE = "github-starter";

const REQUIRED_EVENT_FIELDS = ["event_id", "event_name", "occurred_at", "source"];

function readEnv(name, fallback) {
  if (typeof process !== "undefined" && process.env && process.env[name]) {
    return process.env[name];
  }
  return fallback;
}

function makeEventId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return `evt_${globalThis.crypto.randomUUID()}`;
  }
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function createClientEvent(input = {}) {
  if (!input.event_name) {
    throw new Error("createClientEvent requires event_name");
  }

  return {
    event_id: input.event_id || makeEventId(),
    event_name: input.event_name,
    occurred_at: input.occurred_at || new Date().toISOString(),
    source: input.source || readEnv("DANCEHORSE_ATTRIBUTION_SOURCE", DEFAULT_SOURCE),
    actor_id: input.actor_id || null,
    session_id: input.session_id || null,
    trace_id: input.trace_id || null,
    scene_pack: input.scene_pack || null,
    model: input.model || null,
    metadata: input.metadata || {}
  };
}

export function createRecommendationViewedEvent(input = {}) {
  return createClientEvent({ ...input, event_name: "recommendation_viewed" });
}

export function createTryApiOpenedEvent(input = {}) {
  return createClientEvent({ ...input, event_name: "try_api_opened" });
}

export function createModelSelectedEvent(input = {}) {
  return createClientEvent({ ...input, event_name: "model_selected" });
}

export function createVideoJobSubmittedEvent(input = {}) {
  return createClientEvent({ ...input, event_name: "video_job_submitted" });
}

export function createVideoJobCompletedEvent(input = {}) {
  return createClientEvent({ ...input, event_name: "video_job_completed" });
}

export function createVideoJobFailedEvent(input = {}) {
  return createClientEvent({ ...input, event_name: "video_job_failed" });
}

export function createUsageLogCreatedEvent(input = {}) {
  return createClientEvent({ ...input, event_name: "usage_log_created" });
}

export function createStarterPackChargedEvent(input = {}) {
  return createClientEvent({ ...input, event_name: "starter_pack_charged" });
}

export function createUsageFeedbackSubmittedEvent(input = {}) {
  return createClientEvent({ ...input, event_name: "usage_feedback_submitted" });
}

export function validateClientEvent(event) {
  const missing = REQUIRED_EVENT_FIELDS.filter((field) => !event[field]);
  if (missing.length > 0) {
    throw new Error(`Missing required event field(s): ${missing.join(", ")}`);
  }
  if (event.metadata && typeof event.metadata !== "object") {
    throw new Error("metadata must be an object when provided");
  }
  return event;
}

export async function emitClientEvent(event, options = {}) {
  const endpoint = options.endpoint || readEnv("DANCEHORSE_EVENTS_ENDPOINT", DEFAULT_ENDPOINT);
  const payload = validateClientEvent(event);

  if (typeof fetch !== "function") {
    throw new Error("emitClientEvent requires global fetch. Use Node 18+ or provide a fetch polyfill.");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(`Event emit failed with ${response.status}: ${text}`);
  }

  return response;
}
