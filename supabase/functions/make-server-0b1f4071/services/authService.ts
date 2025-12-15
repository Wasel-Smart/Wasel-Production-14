import { supabaseAdmin } from "../_shared/supabase.ts";
import { createNotification } from "../_shared/utils.ts";
import { BadRequestError } from "../_shared/errors.ts";

export class AuthService {
    async signUp(email: string, password: string, fullName: string) {
        const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
            email,
            password,
            email_confirm: true,
            user_metadata: { full_name: fullName },
        });

        if (authError) {
            if (authError.message.includes("already registered")) {
                throw new BadRequestError("هذا الإيميل مسجل عندنا.");
            }
            throw authError;
        }

        const { data: userRecord, error: profileError } = await supabaseAdmin
            .from("profiles")
            .insert({ id: authData.user.id, full_name: fullName })
            .select().single();

        if (profileError) {
            await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
            throw profileError;
        }

        // ASYNC: Do not wait for the notification to be created.
        // This makes the signup process faster for the user.
        createNotification(userRecord.id, `يا هلا فيك في واصل، ${fullName.split(' ')[0]}!`, { type: 'welcome', link: '/profile', icon: 'user-plus' });

        return userRecord;
    }
}
