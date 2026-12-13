type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

function now() {
  return Date.now();
}

export function getClientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}

export function rateLimit(options: {
  key: string;
  limit: number;
  windowMs: number;
}): { ok: boolean; remaining: number; resetAt: number } {
  const t = now();
  const existing = buckets.get(options.key);
  if (!existing || existing.resetAt <= t) {
    const bucket = { count: 1, resetAt: t + options.windowMs };
    buckets.set(options.key, bucket);
    // Opportunistic cleanup to avoid unbounded growth.
    if (buckets.size > 5000) {
      for (const [k, v] of buckets) {
        if (v.resetAt <= t) buckets.delete(k);
      }
    }
    return { ok: true, remaining: options.limit - 1, resetAt: bucket.resetAt };
  }
  if (existing.count >= options.limit) {
    return { ok: false, remaining: 0, resetAt: existing.resetAt };
  }
  existing.count += 1;
  return { ok: true, remaining: options.limit - existing.count, resetAt: existing.resetAt };
}

export function rateLimitResponse(resetAt: number) {
  const retryAfter = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
  return new Response(JSON.stringify({ error: "Demasiados intentos. Espera un momento y vuelve a intentar." }), {
    status: 429,
    headers: {
      "Content-Type": "application/json",
      "Retry-After": String(retryAfter),
    },
  });
}
