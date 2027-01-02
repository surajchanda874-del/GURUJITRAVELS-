# GURUJI TRAVELS

**Tagline:** `YOUR JOURNEY, OUR RESPONSIBILITY.`  
**Focus:** `DARJEELING | SIKKIM | NEPAL | BHUTAN`  
**Location:** NJP Station Road, Siliguri, West Bengal, India  
**Phone:** `+91 9382914589`, `+91 9932055203`  
**WhatsApp:** `+91 9382914589`  
**Email:** `rajchanda537@gmail.com`

A complete, multi-page, responsive travel agency web application built with **Next.js (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Supabase** (PostgreSQL, Auth, Row Level Security, and Storage).

---

## Features Implemented

### Public Website Pages
- `/` — Home Page (hero banner, quick enquiry/search bar, company intro, featured destinations, popular tour packages, why choose us, verified customer reviews section, gallery preview, contact CTA)
- `/destinations` — Destinations overview
- `/destinations/[slug]` — Detailed guides for **Darjeeling**, **Sikkim**, **Nepal**, and **Bhutan** (plus any destinations added via Admin)
- `/packages` — Filterable Tour Packages catalog (by destination, duration, and search keyword)
- `/packages/[slug]` — Full package detail page (interactive image gallery, highlights, day-by-day itinerary, inclusions, exclusions, price or `Price on Request`, Book Now & WhatsApp buttons)
- `/enquiry` — Full Booking / Enquiry system with Zod client & server validation, Supabase persistence, real acknowledgement reference code, and WhatsApp enquiry integration
- `/about` — Company profile, mission, travel services, and NJP/Siliguri location
- `/gallery` — Category-filtered gallery (`Darjeeling`, `Sikkim`, `Nepal`, `Bhutan`, `Experiences`) with full-screen keyboard-accessible lightbox
- `/contact` — Direct Phone/WhatsApp/Email cards, validated contact form, and Google Maps embed for NJP Station Road, Siliguri
- Floating WhatsApp button on every public page
- SEO metadata, OpenGraph tags, JSON-LD `TravelAgency` structured data, `/sitemap.xml`, and `/robots.txt`

### Secure Admin Dashboard (`/admin` & `/admin/login`)
- Real Supabase Auth login + server-side & middleware route protection
- Authorization enforced via `public.admin_users` table + `public.is_admin()` PostgreSQL RLS helper
- **Overview** — Live counts & recent enquiries
- **Tour Packages** — Add, edit, delete packages; set real INR prices or leave blank for `Price on Request`; edit itineraries, highlights, inclusions, exclusions
- **Destinations** — Add, edit, delete destination pages
- **Enquiries & Messages** — View enquiries, filter & update status (`new`, `contacted`, `quoted`, `confirmed`, `closed`), reply directly on WhatsApp, mark contact messages resolved
- **Gallery & Media** — Upload images directly to Supabase Storage (`guruji-media` bucket), copy public URLs, delete photos
- **Testimonials** — Add & verify genuine customer reviews before publishing publicly
- **Site Content** — Edit hero text, intro, mission, contact details, and desk hours

### Honesty & Security Guardrails
- No fabricated booking confirmations (if Supabase is not connected yet, API routes return HTTP `503` and the UI clearly informs the visitor while offering direct WhatsApp/Email contact)
- No fake customer reviews (public site shows an honest empty state until an admin verifies and publishes real reviews)
- No hardcoded imaginary package prices (all 12 seeded packages default to `NULL` -> `Price on Request`)
- No invented company statistics, licenses, or office hours
- No hardcoded admin passwords or committed API keys

---

## Included Tour Packages (16 Seeded)

**Darjeeling:** 2 Nights / 3 Days, 3 Nights / 4 Days, 4 Nights / 5 Days  
**Sikkim:** Gangtok City & Culture Tour, Gangtok + Tsomgo Lake Tour, North Sikkim Tour (Lachung & Yumthang), Pelling West Sikkim Tour, Custom Sikkim Tour  
**Nepal:** Kathmandu Heritage Tour, Pokhara Lake & Himalaya Tour, Kathmandu + Pokhara Combo Tour, Custom Nepal Tour  
**Bhutan:** Thimphu & Paro Essentials (4N/5D), Classic Bhutan (Thimphu, Punakha & Paro — 5N/6D), Bhutan Valley & Monastery Escape (6N/7D), Custom Bhutan Tour

---

## 1. Prerequisites

- **Node.js 20 LTS or 22 LTS** and **npm**
- A **Supabase** account and project (https://supabase.com)

---

## 2. Local Development Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy the environment template
cp .env.example .env.local   # On Windows PowerShell: Copy-Item .env.example .env.local

# 3. Run the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

> **Note:** Even before connecting Supabase, all public pages, destination guides, the 12 package pages, and the gallery render cleanly using the structured catalog defaults in `src/lib/catalog-defaults.ts`. Database writes (enquiries, contact form, and `/admin`) become active once `.env.local` is populated and the SQL scripts are run.

---

## 3. Supabase Database, Storage & Admin Setup

1. Create a new project in **Supabase Dashboard**.
2. Open **Project Settings → API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon / publishable key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Paste those values into `.env.local` (never commit `.env.local`).
4. Open **SQL Editor → New Query**, paste and run `supabase/schema.sql`.
   - This creates all tables (`admin_users`, `destinations`, `packages`, `enquiries`, `contact_messages`, `gallery_images`, `testimonials`, `site_content`), Row Level Security (RLS) policies, and the public `guruji-media` Storage bucket.
5. Open a new SQL query and run `supabase/seed.sql` to populate the 3 destinations, 12 packages (all `Price on Request`), local gallery metadata, and default site content.
6. Create your Admin Login:
   - Go to **Authentication → Users → Add user → Create new user** with your admin email and a strong password.
   - Copy the newly created user's **UUID**.
   - Run this in **SQL Editor**:
     ```sql
     insert into public.admin_users (user_id, email, role)
     values ('PASTE-USER-UUID-HERE', 'your-admin-email@example.com', 'admin');
     ```
7. Visit `http://localhost:3000/admin/login` and sign in!

---

## 4. Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes (production) | Canonical domain URL for `sitemap.xml`, `robots.txt`, and OpenGraph tags |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes (for DB/Admin) | Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes (for DB/Admin) | Supabase public anon/publishable key (safe with RLS enabled) |

---

## 5. Build & Deployment (Vercel Recommended)

1. Push this project to a GitHub/GitLab/Bitbucket repository (verify `.env.local` is ignored by `.gitignore`).
2. Import the repository into **Vercel** (https://vercel.com).
3. Add the environment variables from `.env.example` in **Vercel → Project Settings → Environment Variables**.
4. Set `NEXT_PUBLIC_SITE_URL` to your live production domain (e.g., `https://gurujitravels.in`).
5. Click **Deploy**.
6. In **Supabase → Authentication → URL Configuration**, set your Site URL and Redirect URLs to match your deployed domain.

### Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```
