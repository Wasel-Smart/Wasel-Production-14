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

// --- Pricing Engine ---
tripRoutes.post("/trips/calculate-price", authenticate, async (c) => {
    try {
        const { type, weight, distance, declaredValue } = await c.req.json();

        let price = 0;
        const basePrice = 15; // Starting price

        // Weight calculation (approx 2 AED per kg)
        price += (weight || 1) * 2;

        // Distance calculation (approx 0.5 AED per km)
        price += (distance || 10) * 0.5;

        // Base fee
        price += basePrice;

        // Insurance (2% of declared value)
        if (declaredValue) {
            price += Math.ceil(parseFloat(declaredValue) * 0.02);
        }

        // Round to nearest 5
        price = Math.ceil(price / 5) * 5;

        return c.json({
            success: true,
            price,
            breakdown: { base: basePrice, distance: (distance || 0) * 0.5, weight: (weight || 0) * 2 }
        });
    } catch (err) {
        return c.json({ success: false, message: "Failed to calculate price" }, 400);
    }
});

export { tripRoutes };
