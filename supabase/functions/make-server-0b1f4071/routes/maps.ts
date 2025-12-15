import { Hono } from "https://deno.land/x/hono@v3.12.8/mod.ts";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";
import { zValidator } from "https://esm.sh/@hono/zod-validator@0.1.11";
import { MapsService } from "../services/mapsService.ts";
import { authenticate } from "../_shared/middleware.ts";

const mapRoutes = new Hono();
const mapsService = new MapsService();

const chargingStationsSchema = z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
    distance: z.number().int().positive().max(100), // Max search radius of 100km
});

mapRoutes.post("/maps/charging-stations", authenticate, zValidator('json', chargingStationsSchema), async (c) => {
    const { lat, lng, distance } = c.req.valid("json");

    const stations = await mapsService.findChargingStations(lat, lng, distance);

    return c.json({ stations });
});

export { mapRoutes };
