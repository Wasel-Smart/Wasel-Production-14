# Supabase Setup Guide

## Current Status

Your project already has:
- ✅ Supabase migrations folder: `supabase/migrations/`
- ✅ Initial schema migration: `001_initial_schema.sql`
- ✅ Edge functions folder: `supabase/functions/`
- ✅ Backend API function: `make-server-0b1f4071`

## Issue with Current Environment

The Supabase CLI is not accessible in the current PowerShell session due to PATH configuration issues. Here are alternative ways to complete the setup:

## Option 1: Use Windows Terminal or CMD (Recommended)

1. **Open a new Windows Terminal or Command Prompt** (not PowerShell in VS Code)

2. **Navigate to your project:**
   ```cmd
   cd "C:\Users\user\OneDrive\Desktop\Wassel Ride Sharing  Prod"
   ```

3. **Install Supabase CLI globally** (if not already installed):
   ```cmd
   npm install -g supabase
   ```

4. **Link your project:**
   ```cmd
   supabase link --project-ref hmbsoybwsompdecpdtxw
   ```
   - You'll be prompted to enter your Supabase access token
   - Get it from: https://supabase.com/dashboard/account/tokens

5. **Create a new migration:**
   ```cmd
   supabase migration new new-migration
   ```

6. **Push migrations to Supabase:**
   ```cmd
   supabase db push
   ```

## Option 2: Use Supabase Dashboard (Web UI)

1. **Go to Supabase Dashboard:**
   - Visit: https://supabase.com/dashboard/project/hmbsoybwsompdecpdtxw

2. **Navigate to SQL Editor:**
   - Click on "SQL Editor" in the left sidebar

3. **Run the existing migration:**
   - Copy the contents of `supabase/migrations/001_initial_schema.sql`
   - Paste into the SQL Editor
   - Click "Run"

4. **Verify tables were created:**
   - Go to "Table Editor"
   - You should see: users, trips, bookings, packages, package_photos, notifications

## Option 3: Use npx (No Installation Required)

In a regular Command Prompt or PowerShell (not VS Code terminal):

```cmd
npx supabase link --project-ref hmbsoybwsompdecpdtxw
npx supabase migration new new-migration
npx supabase db push
```

## What the Migration Does

The `001_initial_schema.sql` migration creates:

### Tables:
1. **users** - User profiles (extends Supabase auth.users)
2. **trips** - Ride sharing trips (wasel/raje3)
3. **bookings** - Trip bookings by passengers
4. **packages** - Package delivery requests
5. **package_photos** - Photos for package tracking
6. **notifications** - User notifications

### Features:
- Row Level Security (RLS) policies
- Indexes for performance
- Triggers for updated_at timestamps
- Foreign key relationships
- Check constraints for data validation

## Verify Your Setup

After running migrations, verify in Supabase Dashboard:

1. **Database → Tables:**
   - Check all 6 tables exist
   - Verify table structures

2. **Database → Policies:**
   - Confirm RLS policies are active

3. **Authentication → Settings:**
   - Verify auth is enabled
   - Check redirect URLs

## Update Your .env File

After successful setup, update your `.env` with the real anon key:

```env
VITE_SUPABASE_URL=https://hmbsoybwsompdecpdtxw.supabase.co
VITE_SUPABASE_ANON_KEY=<your-real-anon-key-here>
REACT_APP_API_URL=https://hmbsoybwsompdecpdtxw.supabase.co/functions/v1/make-server-0b1f4071/api
```

Get the real anon key from:
- Supabase Dashboard → Settings → API → Project API keys → `anon` `public`

## Test the Connection

After setup, run the connectivity test:

```bash
npm run dev
```

Then visit: http://localhost:5173 and import the ConnectivityTest component to verify all connections.

## Troubleshooting

### "supabase: command not found"
- Make sure npm global bin is in your PATH
- Try using `npx supabase` instead
- Or use the Supabase Dashboard

### "Invalid project ref"
- Verify project ref: `hmbsoybwsompdecpdtxw`
- Check project exists in Supabase Dashboard

### "Authentication failed"
- Get new access token from Supabase Dashboard
- Make sure you're logged in to the correct account

### "Migration already exists"
- Check `supabase/migrations/` folder
- Migrations are timestamped, each should be unique

## Next Steps After Setup

1. ✅ Verify all tables are created
2. ✅ Update `.env` with real credentials
3. ✅ Test connectivity using the ConnectivityTest component
4. ✅ Test authentication flow
5. ✅ Deploy Edge Functions if needed
6. ✅ Configure social login providers

---

**Note:** Your database schema is already defined in `supabase/migrations/001_initial_schema.sql`. You just need to apply it to your Supabase project using one of the methods above.