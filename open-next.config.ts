import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * No remote cache (no R2/KV needed): every page is rendered on request from Neon, so content is
 * always fresh. To enable ISR caching later, enable R2 on the account and switch to:
 *   import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
 *   export default defineCloudflareConfig({ incrementalCache: r2IncrementalCache });
 * and add the NEXT_INC_CACHE_R2_BUCKET binding back to wrangler.jsonc (see DEPLOY.md).
 */
export default defineCloudflareConfig({});
