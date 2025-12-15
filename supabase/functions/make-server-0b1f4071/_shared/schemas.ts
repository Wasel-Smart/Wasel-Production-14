import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

export const paginationSchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
});
