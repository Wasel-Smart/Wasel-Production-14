import { assert, assertEquals, assertRejects } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { sinon } from "https://deno.land/x/sinon@v2.0.0-beta.7/mod.ts";
import { AuthService } from "./authService.ts";
import { supabaseAdmin } from "../_shared/supabase.ts";
import { BadRequestError } from "../_shared/errors.ts";

Deno.test("AuthService - signUp", async (t) => {

    await t.step("should create a user and profile successfully", async () => {
        // Arrange: Mock the database calls
        const createUserStub = sinon.stub(supabaseAdmin.auth.admin, "createUser").resolves({ data: { user: { id: '123' } }, error: null });
        const insertStub = sinon.stub(supabaseAdmin.from('profiles'), "insert").returns({ select: () => ({ single: () => ({ data: { id: '123', full_name: 'Test User' }, error: null }) }) } as any);
        const notificationStub = sinon.stub(supabaseAdmin.from('notifications'), "insert").resolves({} as any);

        const authService = new AuthService();

        // Act
        const user = await authService.signUp("test@test.com", "password123", "Test User");

        // Assert
        assert(createUserStub.calledOnce, "createUser should be called");
        assert(insertStub.calledOnce, "profile insert should be called");
        assert(notificationStub.calledOnce, "notification should be created");
        assertEquals(user.id, '123');

        // Cleanup
        createUserStub.restore();
        insertStub.restore();
        notificationStub.restore();
    });

    await t.step("should throw BadRequestError if user already exists", async () => {
        // Arrange
        const createUserStub = sinon.stub(supabaseAdmin.auth.admin, "createUser").resolves({ data: {}, error: { message: "already registered" } });
        const authService = new AuthService();

        // Act & Assert
        await assertRejects(
            () => authService.signUp("test@test.com", "password123", "Test User"),
            BadRequestError,
            "هذا الإيميل مسجل عندنا."
        );

        // Cleanup
        createUserStub.restore();
    });
});
