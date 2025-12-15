import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import { Hono } from "https://deno.land/x/hono@v3.12.8/mod.ts";
import { cors } from "https://deno.land/x/hono@v3.12.8/middleware/cors/index.ts";

// Shared Middleware
import { errorHandler } from "./_shared/middleware.ts";
import { rateLimiter } from "./_shared/rateLimiter.ts";
import { logger } from "./_shared/logger.ts";

// Modular Routes
import { authRoutes } from "./routes/auth.ts";
import { tripRoutes } from "./routes/trips.ts";
import { messageRoutes } from "./routes/messages.ts";
import { mapRoutes } from "./routes/maps.ts";
import { matchmakingRoutes } from "./routes/matchmaking.ts"; // Import the new co-pilot module

const app = new Hono();

// --- Global Middleware ---
app.use("*", rateLimiter);
app.use("*", cors({ origin: ["http://localhost:5173", "https://your-production-app-url.com"] }));
app.use("*", errorHandler);

// --- Health Check Endpoint ---
app.get("/health", (c) => c.json({ status: "ok", message: "Wassel server is healthy" }));

// --- API Routes ---
const api = new Hono();
api.route("/", authRoutes);
api.route("/", tripRoutes);
api.route("/", messageRoutes);
api.route("/", mapRoutes);
api.route("/", matchmakingRoutes); // Mount the new co-pilot module

app.route("/api", api);

// --- Server ---
logger.info("Wassel Intelligent Co-Pilot... Server is live.");
serve(app.fetch);
