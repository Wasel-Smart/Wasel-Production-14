import { assert, assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { Hono } from "https://deno.land/x/hono@v3.12.8/mod.ts";
import { authRoutes } from "./auth.ts";
import { errorHandler } from "../_shared/middleware.ts";
import { sinon } from "https://deno.land/x/sinon@v2.0.0-beta.7/mod.ts";
import { supabaseAdmin } from "../_shared/supabase.ts";

Deno.test("Integration Test: POST /api/auth/signup", async () => {
    // Arrange
    const app = new Hono();
    app.use("*", errorHandler);
    app.route("/api", authRoutes);

    const createUserStub = sinon.stub(supabaseAdmin.auth.admin, "createUser").resolves({ data: { user: { id: '123' } }, error: null });
    const insertStub = sinon.stub(supabaseAdmin.from('profiles'), "insert").returns({ select: () => ({ single: () => ({ data: { id: '123', full_name: 'Test User' }, error: null }) }) } as any);
    const notificationStub = sinon.stub(supabaseAdmin.from('notifications'), "insert").resolves({} as any);

    const signupData = {
        email: "integration@test.com",
        password: "password12345",
        fullName: "Integration User",
    };

    const request = new Request("http://localhost/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
    });

    // Act
    const response = await app.request(request);
    const body = await response.json();

    // Assert
    assertEquals(response.status, 201);
    assertEquals(body.success, true);
    assert(createUserStub.calledOnce, "Database user creation should be called");
    assert(insertStub.calledOnce, "Database profile insertion should be called");

    // Cleanup
    createUserStub.restore();
    insertStub.restore();
    notificationStub.restore();
});
