import {
  createTryApiOpenedEvent,
  createVideoJobSubmittedEvent,
  emitClientEvent
} from "../../packages/client-events/src/index.js";

const baseUrl = process.env.DANCEHORSE_BASE_URL || "https://api.dancehorse.ai";
const apiKey = process.env.DANCEHORSE_API_KEY;

if (!apiKey) {
  throw new Error("Set DANCEHORSE_API_KEY before running this example.");
}

async function safeEmit(event) {
  try {
    await emitClientEvent(event);
  } catch (error) {
    console.warn(`Event emit skipped: ${error.message}`);
  }
}

await safeEmit(
  createTryApiOpenedEvent({
    actor_id: "local_demo",
    scene_pack: "short-drama-workshop",
    model: "seedance-2.0",
    metadata: { surface: "javascript-example" }
  })
);

const body = {
  model: "seedance-2.0",
  scene: "short_drama",
  prompt:
    "A vertical short drama shot. A young founder stands in a rainy alley, holding a cracked phone, cinematic lighting.",
  duration: 5,
  resolution: "720P",
  aspect_ratio: "9:16",
  watermark: true
};

const response = await fetch(`${baseUrl}/v1/videos/generations`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify(body)
});

if (!response.ok) {
  throw new Error(`Create video failed with ${response.status}: ${await response.text()}`);
}

const videoJob = await response.json();
console.log(JSON.stringify(videoJob, null, 2));

await safeEmit(
  createVideoJobSubmittedEvent({
    actor_id: "local_demo",
    scene_pack: "short-drama-workshop",
    model: body.model,
    metadata: {
      video_job_id: videoJob.id,
      duration: body.duration,
      resolution: body.resolution,
      aspect_ratio: body.aspect_ratio
    }
  })
);
