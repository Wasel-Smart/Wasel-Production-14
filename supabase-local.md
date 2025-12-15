# Supabase Local Setup

Since you already have Supabase running locally with the configuration:

```
API URL: http://127.0.0.1:54321
Database URL: postgresql://postgres:postgres@127.0.0.1:54322/postgres
Studio URL: http://127.0.0.1:54323
```

## Quick Start Commands

1. **Check if Supabase is running:**
   ```bash
   curl http://127.0.0.1:54321/health
   ```

2. **Access Supabase Studio:**
   Open: http://127.0.0.1:54323

3. **Test the app:**
   ```bash
   npm run dev
   ```

## Your Environment is Ready!

The .env file is already configured with your local Supabase instance. All the futuristic map features and social login will work with your local setup.