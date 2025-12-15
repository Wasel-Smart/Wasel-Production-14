import { Hono } from "https://deno.land/x/hono@v3.12.8/mod.ts";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";
import { zValidator } from "https://esm.sh/@hono/zod-validator@0.1.11";
import { MatchmakingService } from "../services/matchmakingService.ts";
import { authenticate } from "../_shared/middleware.ts";

const matchmakingRoutes = new Hono();
const matchmakingService = new MatchmakingService();

const tripWishSchema = z.object({
    from: z.string().min(2),
    to: z.string().min(2),
    desiredDate: z.string().datetime(),
});

// Endpoint for a passenger to create a "Trip Wish"
matchmakingRoutes.post("/trip-wishes", authenticate, zValidator('json', tripWishSchema), async (c) => {
    const user = c.get('user');
    const { from, to, desiredDate } = c.req.valid("json");

    await matchmakingService.createTripWish(user.id, from, to, desiredDate);

    return c.json({ success: true, message: "رغبتك في السفر تم تسجيلها! سنقوم بإعلامك عند توفر رحلة مناسبة." });
});

export { matchmakingRoutes };

