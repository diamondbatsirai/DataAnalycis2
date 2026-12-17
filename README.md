# Data Analytics Zim — Website, Learning Portal & Admin Dashboard

A full-stack website for **Data Analytics Zim**, a Zimbabwe-based data analytics training, business intelligence and consultancy firm.

It covers:

- **Public website**: Home, About, Courses (catalogue and one page per course), Course Registration, Consultancy, Projects/Portfolio and Contact.
- **Course registration**: validated form, stored in the database, admin email notification, confirmation email to the applicant and campaign (UTM) tracking.
- **Student learning portal**: sign-up/login, enrolled courses, progress tracking, lessons with video, downloadable materials, quizzes graded on the server, announcements and a profile page.
- **Administrator dashboard**: review/approve/reject registrations; manage courses, lessons, materials, quizzes, students, enquiries, announcements, portfolio projects and website text.

---

## Technology choice

The brief offered two routes: WordPress + Tutor LMS, or a custom build. This project uses **one coherent custom stack**:

| Layer | Technology | Why |
|---|---|---|
| Web framework | **Next.js 15 (App Router) + React 19 + TypeScript** | Server-rendered pages for SEO, server actions for forms, one codebase for site, portal and admin |
| Styling | **Tailwind CSS 3** | Consistent brand system, responsive by default |
| Database, auth, file storage | **Supabase** (PostgreSQL, Supabase Auth, Supabase Storage) | Managed Postgres with **row-level security** enforcing who can see what, at the database level |
| Email (optional) | **Resend** | Admin notifications and applicant emails. Also usable as Supabase's SMTP provider |
| Analytics (optional) | **Google Analytics 4**, Google Search Console | Page views, `generate_lead` and `sign_up` conversion events |

No WordPress is involved. See `docs/DEPLOYMENT.md` for why and what each service costs.

---

## Project structure

```
src/
  app/
    (site)/            Public pages: home, about, courses, register, consultancy, projects, contact
    (auth)/            Login, sign-up, forgot/update password
    auth/              Email-link handlers (callback, confirm) and sign-out
    portal/            Student portal (protected)
    admin/             Admin dashboard (protected, admins only)
    sitemap.ts         Auto-generated sitemap incl. every course page
    robots.ts
  components/          UI building blocks (navbar, footer, forms, cards, dashboard shell…)
  lib/
    supabase/          Supabase clients (server, browser, public, service, middleware)
    auth.ts            requireUser / requireAdmin helpers
    data.ts            Cached public data (courses, settings, projects)
    notify.ts          Email sending (Resend) — no-ops safely if not configured
    validation.ts      Zod schemas for all public forms
  middleware.ts        Session refresh + redirects for /portal and /admin
supabase/
  migrations/0001_schema.sql   Tables, security policies, functions, storage bucket
  seed.sql                     Sample courses, demo projects, website text
tests/
  db-security.test.mjs         Automated checks of the database security rules
docs/
  DEPLOYMENT.md        Step-by-step setup & go-live guide
  ADMIN_GUIDE.md       How staff manage courses, students and content
  DATABASE.md          Data model and security model
```

---

## Quick start (local development)

Prerequisites: Node.js 20+ and a free Supabase project.

```bash
npm install
cp .env.example .env.local      # then fill in your Supabase URL and anon key
npm run dev                      # http://localhost:3000
```

Before the first run, set up the database (Supabase dashboard → SQL Editor):

1. Run `supabase/migrations/0001_schema.sql`
2. Run `supabase/seed.sql`
3. Sign up on the website, then make yourself an administrator (see `docs/DEPLOYMENT.md`, step 4).

Useful scripts:

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run typecheck` | TypeScript check |
| `npm run test:db` | Runs the database security tests in an in-memory Postgres (no Supabase needed) |

---

## What is real, what is sample, what needs configuring

**Fully functional once Supabase is connected:** every form, login, registration review, enrolment, lesson progress, quizzes, materials download, announcements, content editing and portfolio management. Nothing shows a success message unless the data was actually saved.

**Sample content, clearly marked:**
- The six courses are flagged *Sample content* (badge on the site) until an admin edits them and unticks the flag. Fees, durations and intakes are placeholders.
- Portfolio projects are labelled *Demonstration project* (synthetic data, not client work).
- Contact email/phone are placeholders (`info@yourdomain.co.zw`, `+263 XX XXX XXXX`). Set real ones in *Admin → Website content*.
- No team members or testimonials are invented. Those sections show "coming soon" placeholders until real entries are added.
- No accreditation or certification claims are made anywhere.

**Requires external services or configuration** (details in `docs/DEPLOYMENT.md`):

| Feature | Needs | Without it |
|---|---|---|
| Everything dynamic | Supabase project (free tier works for testing) | Site shows default text; forms say the database isn't connected |
| Sign-up confirmation & password-reset emails to real users | **Custom SMTP** in Supabase (e.g. Resend) | Supabase's built-in mailer only sends to your own team's addresses, at a very low hourly limit |
| Admin email alerts & applicant emails | `RESEND_API_KEY` (Resend account + verified domain) | Records are still saved and shown in the admin dashboard, and the admin sees "email NOT sent" |
| Deleting a student's login permanently | `SUPABASE_SERVICE_ROLE_KEY` (server-only) | Admins can still suspend accounts |
| WhatsApp button | A WhatsApp number in *Admin → Website content* | Button is hidden |
| Google Analytics / Search Console | `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | No tracking |
| Video lessons | YouTube (unlisted) or Vimeo links | Lessons work as text + downloads |
| Online payments | Not included | Fees are collected offline after approval (as described on the registration page) |

---

## Testing performed

- **Database security** (`npm run test:db`, also run against PostgreSQL 16): anonymous visitors can submit registrations/enquiries but cannot read them; students cannot promote themselves, approve their own registrations, edit courses, see quiz answer keys, or open lessons/materials for courses they are not enrolled in; quiz scoring happens on the server.
- **Production build** (`next build`) and TypeScript strict mode pass.
- **End-to-end browser run (25 checks, all passing)** against a local PostgreSQL 16 database with the real schema and security rules, reached through a minimal local stand-in for Supabase's REST and Auth APIs: form validation, registration, consultancy enquiry, sign-up, login (including wrong password), locked content before approval, admin approval with auto-enrolment, adding a lesson, editing a course, publishing an announcement, editing website content, student progress tracking, server-graded quiz (3/4 → 75%), manual enrolment, sign-out and route protection, plus desktop and mobile layout checks.
- Not exercised locally: the hosted Supabase service itself, file upload/download through Supabase Storage, and real email delivery. Both follow Supabase/Resend documented APIs; test them on your Supabase project during go-live (checklist in `docs/DEPLOYMENT.md`).
