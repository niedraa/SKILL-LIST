import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import doShardedTagCache from "@opennextjs/cloudflare/overrides/tag-cache/do-sharded-tag-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

export default defineCloudflareConfig({
  // Prerendered pages and unstable_cache entries live in R2.
  incrementalCache: r2IncrementalCache,
  // On-demand revalidation (revalidateTag when a Workshop skill is approved, a sale updates stats…).
  tagCache: doShardedTagCache({ baseShardSize: 4 }),
  // Background ISR regeneration within the serving isolate.
  queue: memoryQueue,
});
