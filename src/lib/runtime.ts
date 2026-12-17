/** True when running inside Cloudflare Workers (OpenNext). */
export const isWorkers = typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";
