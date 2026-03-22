import { redis } from "@/lib/redis";

interface RateLimitRule {
    /** Max number of requests allowed in the window */
    limit: number;
    /** Window duration in seconds */
    windowSeconds: number;
}

interface RateLimitResult {
    allowed: boolean;
    /** Which rule was violated, if any */
    rule?: string;
    /** Seconds until the violated limit resets */
    retryAfter?: number;
}

/**
 * Multi-rule sliding window rate limiter backed by Redis.
 *
 * Each rule gets its own Redis key. All rules must pass for the
 * request to be allowed, so the strictest applicable rule wins.
 *
 * @param identifier  Unique key for the entity being limited (e.g. userId, IP)
 * @param rules       Named rules to apply (e.g. { burst: { limit: 1, windowSeconds: 6 } })
 */
export async function rateLimit(
    identifier: string,
    rules: Record<string, RateLimitRule>
): Promise<RateLimitResult> {
    const now = Date.now();

    for (const [name, rule] of Object.entries(rules)) {
        const key = `rl:${identifier}:${name}`;
        const windowMs = rule.windowSeconds * 1000;
        const windowStart = now - windowMs;

        // Atomic pipeline: remove expired entries, count current, add new, set expiry
        const pipeline = redis.pipeline();
        pipeline.zremrangebyscore(key, 0, windowStart);
        pipeline.zcard(key);
        pipeline.zadd(key, now, `${now}-${Math.random()}`);
        pipeline.pexpire(key, windowMs);

        const results = await pipeline.exec();

        // results[1] = [err, count] from zcard
        const count = (results?.[1]?.[1] as number) ?? 0;

        if (count >= rule.limit) {
            // Find the oldest entry in the window to compute retry-after
            const oldest = await redis.zrange(key, 0, 0, "WITHSCORES");
            const oldestTimestamp = oldest.length >= 2 ? Number(oldest[1]) : now;
            const retryAfter = Math.ceil(
                (oldestTimestamp + windowMs - now) / 1000
            );

            return {
                allowed: false,
                rule: name,
                retryAfter: Math.max(retryAfter, 1),
            };
        }
    }

    return { allowed: true };
}
