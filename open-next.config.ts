import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Workers Free friendly: every catalogue page is prerendered at build time and served from static
 * assets (no R2/KV needed, ~0 CPU). Dynamic data — Workshop skills, reviews, stats, accounts —
 * comes from small API routes backed by Neon.
 *
 * With R2 enabled on the account you can switch to r2IncrementalCache for ISR (see DEPLOY.md).
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
