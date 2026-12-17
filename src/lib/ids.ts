import { randomBytes, createHash } from "node:crypto";

export function newId(prefix = "") {
  return prefix + randomBytes(12).toString("base64url");
}

export function sha256(s: string) {
  return createHash("sha256").update(s).digest("hex");
}
