import { Hono } from "https://deno.land/x/hono@v3.12.8/mod.ts";
import { zValidator } from "https://esm.sh/@hono/zod-validator@0.1.11";
import { authenticate } from "../_shared/middleware.ts";
import { paginationSchema } from "../_shared/schemas.ts";
import { TripService } from "../services/tripService.ts";

const tripRoutes = new Hono();
const tripService = new TripService();

// --- Trips ---
tripRoutes.post("/trips", authenticate, async (c) => {
    const user = c.get('user');
    const tripData = await c.req.json();
    const newTrip = await tripService.createTrip(user.id, tripData);
    return c.json({ success: true, trip: newTrip }, 201);
});

// --- Bookings ---
tripRoutes.post("/trips/:tripId/bookings", authenticate, async (c) => {
    const user = c.get('user');
    const tripId = c.req.param('tripId');
    await tripService.createBooking(user.id, user.user_metadata.full_name, tripId);
    return c.json({ success: true, message: "تم إرسال طلب الحجز!" });
});

// --- Trip Completion ---
tripRoutes.post("/trips/:tripId/complete", authenticate, async (c) => {
    const user = c.get('user');
    const tripId = c.req.param('tripId');
    await tripService.completeTrip(tripId, user.id);
    return c.json({ success: true, message: "اكتملت الرحلة بنجاح!" });
});

export { tripRoutes };
