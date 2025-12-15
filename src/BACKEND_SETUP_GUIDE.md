# Wasel Backend Setup Guide 🚀

## Production-Ready Backend Implementation (Supabase)

This guide walks you from **zero to a secure, scalable, production-grade backend** using **Supabase**, following best practices for **Wasel (واصل)**.

> ⏱️ Estimated setup time: **20–30 minutes** (excluding schema review)

---

## 📋 Prerequisites

* **Supabase Account** (Free or Pro)
* **Node.js 18+**
* **Git**
* Basic familiarity with SQL and environment variables

---

## ⚡ Quick Start

### Step 1: Create a Supabase Project

1. Visit **supabase.com** and click **New Project**
2. Choose your organization
3. Configure the project:

   * **Name:** `Wasel`
   * **Database Password:** Generate & store securely
   * **Region:** Closest to your users (UAE → Frankfurt recommended)
4. Click **Create Project** and wait for provisioning

---

### Step 2: Retrieve API Credentials

Navigate to **Settings → API** and copy:

* **Project URL** → `https://xxxx.supabase.co`
* **Anon (public) key** → starts with `eyJ...`

⚠️ **Never expose the service_role key to client-side code**

---

### Step 3: Environment Variables

Create and configure your environment file:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
```

**Security Notes**

* Never commit `.env` files
* Use separate projects for dev / staging / production
* Service role keys are **server-only**

---

### Step 4: Run Database Schema

1. Open **Supabase Dashboard → SQL Editor**
2. Click **New Query**
3. Paste the full contents of:

   ```
   /supabase/schema.sql
   ```
4. Click **Run**

✅ This creates tables, triggers, RLS policies, indexes, and functions

---

## 🗄️ Database Architecture

### Core Tables

* `profiles`
* `vehicles`
* `trips`
* `trip_stops`
* `bookings`
* `recurring_trips`
* `reviews`
* `messages`
* `notifications`
* `verifications`
* `emergency_contacts`
* `transactions`
* `analytics_events`
* `safety_incidents`

### Key Capabilities

* PostGIS geo queries
* Full RLS enforcement
* Auto timestamps via triggers
* Wallet & rating aggregation
* Geo-points derived from lat/lng

---

## 🔐 Authentication Setup

### Email Authentication

1. Go to **Authentication → Providers**
2. Enable **Email**
3. Configure:

   * Email confirmation ✅
   * Redirect URL: `https://your-domain.com/auth/callback`

### Email Templates

Customize:

* Account confirmation
* Password reset
* Magic link

### Optional OAuth

Enable Google / Apple / Facebook as needed

---

## 📦 Storage Configuration

### Buckets

```sql
INSERT INTO storage.buckets (id, name, public) VALUES
('avatars', 'avatars', true),
('vehicles', 'vehicles', true),
('verifications', 'verifications', false);
```

### Policies (RLS)

* Public read for avatars & vehicles
* Owner-only access for verification documents

> Folder structure must follow: `user_id/file.ext`

---

## 🔄 Realtime Enablement

Enable realtime for:

* `trips`
* `bookings`
* `messages`
* `notifications`

```sql
ALTER PUBLICATION supabase_realtime ADD TABLE trips, bookings, messages, notifications;
```

---

## ⚙️ Edge Functions (Server Logic)

Used for:

* Payments
* Webhooks
* Secure admin tasks

```bash
npm install -g supabase
supabase login
supabase link --project-ref <ref>
supabase functions new payment-webhook
supabase functions deploy payment-webhook
```

---

## 🧪 Backend Validation Tests

### Auth Test

```ts
await supabase.auth.signUp({
  email: 'test@wasel.app',
  password: 'SecurePass123!'
});
```

### Insert Trip

```ts
await supabase.from('trips').insert({
  driver_id: userId,
  trip_type: 'wasel',
  from_location: 'Dubai Marina',
  from_lat: 25.0805,
  from_lng: 55.1396,
  to_location: 'Downtown Dubai',
  to_lat: 25.1972,
  to_lng: 55.2744,
  departure_date: '2025-10-15',
  departure_time: '14:00',
  available_seats: 3,
  price_per_seat: 35
});
```

---

## 🔒 Security Checklist (MANDATORY)

* ✅ RLS enabled on all tables
* ✅ No service keys in frontend
* ✅ Email verification enforced
* ✅ Rate limiting enabled
* ✅ CORS restricted to domains
* ✅ Storage policies reviewed
* ✅ Backups enabled
* ✅ CAPTCHA on public forms

---

## 📊 Monitoring & Alerts

Enable alerts for:

* CPU / Memory > 80%
* API error spikes
* Auth failures
* Storage thresholds

Use:

* Database Health
* API Logs
* Auth logs

---

## 💳 Payments (Example: Telr)

⚠️ **Payments must run in Edge Functions only**

* Never expose gateway keys
* Always verify webhooks
* Store transactions atomically

---

## 🚀 Production Deployment Checklist

* Migrations complete
* Policies tested
* Email templates set
* Env vars verified
* Realtime enabled
* Core flows tested
* Load test executed

---

## 📈 Scaling Notes

* Enable connection pooling
* Add indexes early
* Use Edge Functions for heavy logic
* Cache read-heavy queries

---

## 🐛 Troubleshooting

| Issue         | Fix                    |
| ------------- | ---------------------- |
| RLS denied    | Check policy + auth    |
| JWT expired   | Refresh session        |
| Missing table | Run schema.sql         |
| CORS error    | Update allowed origins |

---

## 🎉 Final Status

✅ Secure by default
✅ Realtime enabled
✅ Scalable architecture
✅ Production ready

**Wasel backend is ready for launch.** 🏆