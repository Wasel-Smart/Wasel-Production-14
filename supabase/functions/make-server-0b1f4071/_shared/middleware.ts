import { createMiddleware } from "https://deno.land/x/hono@v3.12.8/factory.ts";
import { supabaseAdmin } from "./supabase.ts";
import { ApiError } from "./errors.ts";
import { logger } from "./logger.ts";

export const authenticate = createMiddleware(async (c, next) => {
  const authHeader = c.req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({ error: 'غير مصرح لك' }, 401);
  }
  const token = authHeader.split(' ')[1];
  const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !user) {
    return c.json({ error: 'رمز الدخول غير صالح' }, 401);
  }
  c.set('user', user);
  await next();
});

export const errorHandler = createMiddleware(async (c, next) => {
  try {
    await next();
  } catch (err) {
    if (err instanceof ApiError) {
      return c.json({ error: err.message }, err.statusCode);
    }
    
    // Use the structured logger for unexpected errors
    logger.error("Unexpected server error", { 
        error: err.message,
        stack: err.stack,
        path: c.req.path,
    });

    return c.json({ error: "حدث خطأ غير متوقع في الخادم" }, 500);
  }
});
