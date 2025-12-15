import { ApiError } from "./errors.ts";

const requests = new Map<string, { count: number; start: number }>();
const limit = 100; // 100 requests per window
const windowMs = 15 * 60 * 1000; // 15 minutes

// Refactored to a standard Hono middleware function, removing the need for createMiddleware.
export const rateLimiter = async (c, next) => {
  const ip = c.req.header('x-forwarded-for') || 'unknown';
  const now = Date.now();

  const record = requests.get(ip);

  if (record && now - record.start < windowMs) {
    record.count++;
    if (record.count > limit) {
      // Use a custom error that our errorHandler can catch
      throw new ApiError("Too many requests, please try again later.", 429);
    }
  } else {
    requests.set(ip, { count: 1, start: now });
  }

  // Cleanup old records periodically
  if (Math.random() < 0.1) {
      for (const [key, rec] of requests.entries()) {
          if (now - rec.start > windowMs) {
              requests.delete(key);
          }
      }
  }

  await next();
};
