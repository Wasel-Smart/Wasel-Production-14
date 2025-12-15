import { Hono } from "https://deno.land/x/hono@v3.12.8/mod.ts";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";
import { zValidator } from "https://esm.sh/@hono/zod-validator@0.1.11";
import { createNotification } from "../_shared/utils.ts";
import { supabaseAdmin } from "../_shared/supabase.ts";
import { authenticate } from "../_shared/middleware.ts";

const messageRoutes = new Hono();

messageRoutes.post("/messages", authenticate, async (c) => {
    const user = c.get('user');
    const { recipient_id, content } = await c.req.json();
    
    // Add message to DB
    await supabaseAdmin.from('messages').insert({ sender_id: user.id, recipient_id, content });

    // Send notification
    await createNotification(recipient_id, `رسالة جديدة من ${user.user_metadata.full_name}.`, { type: 'new_message', link: `/messages?chat_with=${user.id}`, icon: 'message-circle' });

    return c.json({ success: true, message: "تم إرسال الرسالة" });
});

export { messageRoutes };
