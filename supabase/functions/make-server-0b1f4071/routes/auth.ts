import { Hono } from "https://deno.land/x/hono@v3.12.8/mod.ts";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";
import { zValidator } from "https://esm.sh/@hono/zod-validator@0.1.11";
import { authenticate } from "../_shared/middleware.ts";
import { AuthService } from "../services/authService.ts";

const authRoutes = new Hono();
const authService = new AuthService();

const signupSchema = z.object({
    email: z.string().email("تأكد من كتابة الإيميل بشكل صحيح"),
    password: z.string().min(8, "كلمة المرور لازم تكون 8 حروف أو أكثر"),
    fullName: z.string().min(2, "الاسم الكامل مطلوب"),
});

authRoutes.post("/auth/signup", zValidator('json', signupSchema), async (c) => {
    const { email, password, fullName } = c.req.valid("json");
    
    // The route handler's only job is to call the service
    await authService.signUp(email, password, fullName);
    
    return c.json({ success: true, message: "تم إنشاء حسابك بنجاح!" }, 201);
});

// The profile routes remain simple, as they contain little business logic.
authRoutes.get("/profile/:userId", authenticate, async (c) => { /* ... */ });
authRoutes.get("/profile/:userId/stats", authenticate, async (c) => { /* ... */ });

export { authRoutes };
