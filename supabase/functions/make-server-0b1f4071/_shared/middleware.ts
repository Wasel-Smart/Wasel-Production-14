import { supabaseAdmin } from "./supabase.ts";
import { ApiError } from "./errors.ts";
import { logger } from "./logger.ts";

// This is now a standard Hono middleware function, removing the need for createMiddleware.
export const authenticate = async (c, next) => {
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
};

// This is also refactored to a standard function.
export const errorHandler = async (c, next) => {
  try {
    await next();
  } catch (err) {
    if (err instanceof ApiError) {
      return c.json({ error: err.message }, err.statusCode);
    }
    
    logger.error("Unexpected server error", { 
        error: err.message,
        path: c.req.path,
    });

    return c.json({ error: "حدث خطأ غير متوقع في الخادم" }, 500);
  }
};
