# ELEV8 VA — Website Platform

> Let Digital Rendering and Virtual Assistance Elevate Your Success

A full-featured real estate virtual assistance platform built with Next.js 14, TypeScript, TailwindCSS, ShadCN UI, Framer Motion, and Supabase.

---

## 🚀 Features

### Marketing Website
- **Home Page** — Hero, Features, How It Works, Testimonials, CTA
- **Services Page** — Image to Video Rendering + VA Services with pricing
- **About Page** — Company story, mission, vision, values, timeline
- **Testimonials Page** — Client reviews with card layout
- **Contact Page** — Form with validation + booking link

### Authentication
- Email + Password signup/login
- Google OAuth (Continue with Google)
- Supabase Auth with session management

### Client Dashboard
- **Overview** — Stats, recent requests, quick actions
- **Service Requests** — Submit image-to-video or VA requests
- **Files** — Download completed deliverables
- **Notifications** — Team updates and alerts
- **Settings** — Profile, password, notification preferences

### Database (Supabase)
- Users, Service Requests, Files, Notifications
- Row Level Security (RLS) policies
- Admin role support

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | TailwindCSS |
| UI Components | ShadCN UI + Radix UI |
| Animations | Framer Motion |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Fonts | Playfair Display + DM Sans |

---

## 📦 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/your-repo/elev8va.git
cd elev8va
npm install
```

### 2. Environment Setup

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase-schema.sql`
3. Copy your **Project URL** and **Anon Key** from Settings → API

### 4. Google OAuth Setup

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable **Google+ API**
4. Create OAuth 2.0 credentials (Web Application)
5. Add authorized redirect URI:
   ```
   https://your-project.supabase.co/auth/v1/callback
   ```
6. In Supabase Dashboard → Authentication → Providers → Google
7. Add your Google Client ID and Client Secret

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
elev8va/
├── app/
│   ├── page.tsx                  # Home page
│   ├── layout.tsx                # Root layout
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── testimonials/page.tsx
│   ├── contact/page.tsx
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── auth/callback/route.ts    # OAuth callback
│   └── dashboard/
│       ├── layout.tsx            # Dashboard layout with sidebar
│       ├── page.tsx              # Dashboard overview
│       ├── requests/page.tsx     # Submit requests
│       ├── files/page.tsx        # Download files
│       ├── notifications/page.tsx
│       └── settings/page.tsx
├── components/
│   └── shared/
│       ├── Navbar.tsx
│       └── Footer.tsx
├── lib/
│   ├── supabase.ts               # Supabase client + helpers
│   └── utils.ts                  # Utility functions
├── types/
│   └── index.ts                  # TypeScript types
├── styles/
│   └── globals.css               # Global styles + design tokens
├── supabase-schema.sql           # Database schema
├── tailwind.config.ts
└── .env.example
```

---

## 🎨 Brand Guidelines

| Color | Hex |
|-------|-----|
| Primary Blue | `#1A6BF0` |
| Dark Blue | `#1252C4` |
| Light Blue | `#4D8FF5` |
| Pale Blue | `#EBF1FE` |
| Navy | `#0A1628` |

**Fonts:**
- Display: Playfair Display (headings)
- Body: DM Sans (paragraphs)
- Mono: DM Mono (code/labels)

---

## 🚀 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Add environment variables in Vercel Dashboard → Settings → Environment Variables.

### Build for Production

```bash
npm run build
npm run start
```

---

## 📧 Contact

- Email: happy@elev8va.com
- Phone: +63 962 338 8904
- Book a Call: https://calendar.app.google/Moq8UgtJgGroc5eq5

---

## 🗺 Future Roadmap

- [ ] Admin dashboard (view/manage all requests)
- [ ] Subscription/billing (Stripe integration)
- [ ] Real estate AI video generator
- [ ] CRM integration
- [ ] Lead generation tools
- [ ] Client portal mobile app
