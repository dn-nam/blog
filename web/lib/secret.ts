import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

const digest = (value: string) => createHash("sha256").update(value).digest();

export function secretMatches(given: string | null, expected: string | undefined) {
  if (!given || !expected) return false;
  return timingSafeEqual(digest(given), digest(expected));
}
