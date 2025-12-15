# Wasel (واصل) - The Intelligent Mobility Platform

**واصل وما بعده (Wasel and Beyond)**

---

##  visionary

Wasel is a world-class, scalable, and secure platform architected to redefine regional mobility. It is not just a ride-sharing application, but a comprehensive logistics and community network designed for the Middle East and ready for global scale. Our mission is to connect people and packages through a smart, safe, and sustainable ecosystem.

## ✨ Key Features

- **Intelligent Co-Pilot:** Proactively matches passenger trip "wishes" with driver routes.
- **Multi-Modal Logistics:** Seamlessly integrates passenger ride-sharing with package delivery.
- **Wassel Green:** A dedicated feature set for Electric Vehicle (EV) drivers, including on-route charging station discovery.
- **Driver's Journey:** A gamified achievement and statistics system to increase driver engagement and retention.
- **Live Trip "Cockpit":** An immersive, real-time map view for passengers during a live trip.
- **Production-Grade Security:** Features API rate limiting, strict RLS policies, and a modular, hardened backend.
- **World-Class Architecture:** Built on a clean, 3-layer backend and a SMART (State-Managed, Modular, API-driven, Robust, Type-safe) frontend.

## 🛠️ Tech Stack

- **Frontend:** React, Vite, TypeScript, Tailwind CSS, TanStack Query, Framer Motion, Leaflet
- **Backend:** Supabase (PostgreSQL, Auth), Deno, Hono
- **External APIs:** Open Charge Map
- **Testing:** Deno Test

---

## 🚀 Getting Started: Full Local Setup

Follow these steps to get the entire Wasel platform running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18 or higher)
- [Supabase CLI](https://supabase.com/docs/guides/cli)

### 1. Install Frontend Dependencies

This command installs all the necessary libraries for the user interface.

```sh
npm install
```

### 2. Configure Environment Variables (Critical Step)

Your application needs secret keys to run. You must configure two separate `.env` files.

**A. Frontend `.env` File:**

- In the main project root, open the `.env` file.
- Replace the placeholder with your **Supabase Project ID**.

```env
REACT_APP_API_URL=https://YOUR_PROJECT_ID.supabase.co/functions/v1/make-server-0b1f4071/api
```

**B. Backend `.env` File:**

- Navigate to `supabase/functions/make-server-0b1f4071/`.
- Open the `.env` file there.
- Fill in all three keys from your Supabase and Open Charge Map dashboards.

```env
SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SECRET_SERVICE_ROLE_KEY
OCM_API_KEY=YOUR_OPEN_CHARGE_MAP_API_KEY
```

### 3. The Final Launch Sequence

Run these commands from the **main project root directory** in order.

**1. Start the Supabase local environment:**

```sh
supabase start
```

**2. Deploy the backend function locally:**

```sh
supabase functions deploy make-server-0b1f4071 --no-verify-jwt
```

**3. Start the frontend development server:**

```sh
npm run dev
```

Your application is now running! Open your browser to the local URL provided in the terminal (usually `http://localhost:5173`).

---

## ✅ Testing

To run the backend unit and integration tests, navigate to the function's directory and run the Deno test task:

```sh
cd supabase/functions/make-server-0b1f4071
deno task test
```
