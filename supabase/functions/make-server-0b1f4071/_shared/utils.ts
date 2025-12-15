import { supabaseAdmin } from "./supabase.ts";

export const createNotification = async (userId: string, content: string, options: any = {}) => {
  const { type = 'general', link = '/notifications', icon = 'bell' } = options;
  await supabaseAdmin.from('notifications').insert({ 
      user_id: userId, 
      content, 
      type, 
      link, 
      icon 
    });
};
