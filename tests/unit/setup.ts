import { vi } from "vitest";

vi.mock("next/cache", () => ({
  cacheTag: () => {},
  cacheLife: () => {},
  revalidateTag: () => {},
  updateTag: () => {},
  refresh: () => {},
  // Passthrough: tests exercise the real query, not the cache layer.
  unstable_cache: <T extends (...args: never[]) => unknown>(fn: T) => fn,
}));
