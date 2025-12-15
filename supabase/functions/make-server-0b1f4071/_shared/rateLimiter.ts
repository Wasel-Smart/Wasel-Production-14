import { createMiddleware } from "https://deno.land/x/hono@v3.12.8/factory.ts";
import { ApiError } from "./errors.ts";

const requests = new Map<string, { count: number; start: number }>();
const limit = 100; // 100 requests
const windowMs = 15 * 60 * 1000; // 15 minutes

export const rateLimiter = createMiddleware(async (c, next) => {
  const ip = c.req.header('x-forwarded-for') || 'unknown';
  const now = Date.now();

  const record = requests.get(ip);

  if (record && now - record.start < windowMs) {
    if (record.count + 1 > limit) {
      throw new ApiError("Too many requests, please try again later.", 429);
    }
    record.count++;
  } else {
    requests.set(ip, { count: 1, start: now });
  }

  // Periodically clean up old records
  if (Math.random() < 0.1) { // 10% chance to run cleanup
      for (const [key, rec] of requests.entries()) {
          if (now - rec.start > windowMs) {
              requests.delete(key);
          }
      }
  }

  await next();
});
