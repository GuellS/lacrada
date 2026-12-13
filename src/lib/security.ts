import { createHash, randomBytes } from "crypto";

export function generateSlug(bytes = 18): string {
  // 18 bytes => 24 chars base64url, URL-safe and hard to guess
  return randomBytes(bytes).toString("base64url");
}

export function generateEditToken(bytes = 32): string {
  return randomBytes(bytes).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  // simple constant-ish compare for hex strings
  let out = 0;
  for (let i = 0; i < a.length; i++) {
    out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return out === 0;
}
