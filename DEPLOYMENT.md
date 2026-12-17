# Setup & Deployment Guide

This guide takes Data Analytics Zim from source code to a live website. Plan for about 1–2 hours the first time. You need: a GitHub account, a Supabase account, a Vercel account (or another Node.js host), and access to your domain's DNS settings.

> Prices and plan limits below were checked in December 2026 and change over time. Confirm on each provider's pricing page before committing.

---

## 1. Hosting choices and costs

| Service | Used for | Free tier | For a live business |
|---|---|---|---|
| **Supabase** | Database, logins, file storage | Free plan: 500 MB database, 1 GB file storage, 50 MB max file upload. **Projects pause after 1 week of inactivity.** | **Pro plan, from $25/month.** No pausing, more storage and daily backups. Recommended once real students are enrolled. |
| **Vercel** | Hosting the website | Hobby plan is for **personal, non-commercial use only** | **Pro plan** is required for a commercial site. Any Node.js 20+ host works as an alternative (e.g. Netlify, Render, a VPS). |
| **Resend** (or any SMTP provider) | Sign-up/password emails and admin notifications | Has a free tier | Upgrade only if you send high volumes |
| Google Analytics 4 / Search Console | Analytics and search visibility | Free | Free |
| Domain (e.g. `.co.zw`) | Your web address | — | Annual registrar fee |

Why not WordPress + Tutor LMS? It was the brief's suggested route, but the brief also asked for one coherent architecture. A custom Next.js + Supabase build gives you role-based security enforced in the database, server-graded quizzes, protected file downloads and an admin built around your exact registration workflow, with no plugin licences or plugin updates to manage. The trade-off is that changes to page layouts need a developer, while all day-to-day content (courses, lessons, prices, intakes, contact details, testimonials, team, projects) is editable in the admin dashboard.

---

## 2. Create the Supabase project

1. Go to <https://supabase.com>, sign in, and click **New project**.
2. Name it `data-analytics-zim`, set a strong database password (store it in a password manager), and choose the region closest to Zimbabwe (e.g. a European or South African region if offered).
3. Wait for the project to finish provisioning.

## 3. Create the database

1. In Supabase, open **SQL Editor → New query**.
2. Paste the entire contents of `supabase/migrations/0001_schema.sql` and click **Run**. You should see "Success. No rows returned".
3. Open a new query, paste `supabase/seed.sql`, and click **Run**. This adds the six sample courses, sample lessons and a sample quiz, demo portfolio projects and the default website text.
4. Check **Storage**: a private bucket named `course-materials` should now exist.

## 4. Configure authentication

In Supabase → **Authentication**:

1. **URL Configuration**
   - *Site URL*: `https://www.yourdomain.co.zw`
   - *Redirect URLs*: add
     - `https://www.yourdomain.co.zw/auth/callback`
     - `https://www.yourdomain.co.zw/auth/confirm`
     - `http://localhost:3000/auth/callback` (for local development)
2. **Sign In / Providers → Email**: keep *Confirm email* **on** (recommended). Students must confirm their email before they can log in, which is what lets the system safely match approved registrations to accounts by email.
3. **SMTP Settings (required for production)**: Supabase's built-in mailer is for testing only. It sends only to addresses in your Supabase team and has a very low hourly limit. Turn on **Custom SMTP** and enter your provider's details. With Resend:
   - Host `smtp.resend.com`, Port `465`, Username `resend`, Password = your Resend API key
   - Sender email: e.g. `no-reply@yourdomain.co.zw` (domain must be verified in Resend)
   - Then under **Rate Limits**, raise the emails-per-hour limit to suit your intake sizes.
4. **Email Templates (recommended)**: so confirmation and reset links work even if a student opens them on a different device, edit two templates:
   - *Confirm signup* → set the link to
     `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/portal`
   - *Reset password* → set the link to
     `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/update-password`

   (The default templates also work through `/auth/callback`, but only in the same browser the request was made from.)

### Create the first administrator

1. Deploy (step 6) or run locally, then **sign up** on the website with the administrator's email and confirm it.
2. In Supabase → SQL Editor, run (with your email):
   ```sql
   update public.profiles set role = 'admin' where email = 'you@yourdomain.co.zw';
   ```
3. Sign out and back in. You'll be taken to `/admin`. Further admins can be promoted from **Admin → Students → Manage → Role**.

## 5. Environment variables

Copy `.env.example` to `.env.local` for local work, and add the same variables in Vercel (**Project → Settings → Environment Variables**).

| Variable | Required | Where to find it |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase → Project Settings → API → `anon` / publishable key |
| `NEXT_PUBLIC_SITE_URL` | Yes | Your live URL, e.g. `https://www.yourdomain.co.zw` (no trailing slash) |
| `RESEND_API_KEY` | Optional | Resend → API Keys. Enables admin alerts + applicant emails |
| `NOTIFY_FROM_EMAIL` | With Resend | e.g. `Data Analytics Zim <notifications@yourdomain.co.zw>` |
| `ADMIN_NOTIFICATION_EMAIL` | With Resend | Inbox that receives new registrations/enquiries |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Supabase → API → `service_role`. **Secret: server only, never prefix with `NEXT_PUBLIC_`.** Only needed to permanently delete student logins |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional | GA4 → Admin → Data streams → Measurement ID (`G-XXXXXXX`) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional | Search Console → HTML tag method → the `content` value |

The anon key is safe in the browser: all data access is governed by the database's row-level security rules.

## 6. Deploy to Vercel

1. Push this project to a private GitHub repository.
2. In Vercel: **Add New → Project**, import the repository. Framework preset: *Next.js*. No build settings need changing.
3. Add the environment variables from step 5 and click **Deploy**.
4. **Domains**: in the Vercel project → Settings → Domains, add `www.yourdomain.co.zw` (and the apex domain redirecting to it), then create the DNS records Vercel shows at your domain registrar.
5. After the domain works, make sure `NEXT_PUBLIC_SITE_URL` and the Supabase Site URL/redirect URLs use the final domain, then redeploy.

## 7. Analytics, search and campaigns

- **Google Analytics 4**: create a property and web data stream, set `NEXT_PUBLIC_GA_MEASUREMENT_ID`, redeploy. The site sends page views plus these events:
  - `generate_lead` with `form: course_registration | business_enquiry | contact`, fired only after a successful save
  - `sign_up` after a student account is created

  In GA4 → Admin → Events, mark `generate_lead` (and optionally `sign_up`) as **key events** to track conversions.
- **Google Search Console**: add your domain, verify with the HTML-tag method (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`), then submit `https://www.yourdomain.co.zw/sitemap.xml`. Every published course gets its own SEO-friendly URL (`/courses/power-bi-business-intelligence`) with Course structured data.
- **Campaign tracking**: add UTM parameters to links in ads, social posts and WhatsApp broadcasts, e.g.
  `https://www.yourdomain.co.zw/courses/power-bi-business-intelligence?utm_source=facebook&utm_medium=paid&utm_campaign=feb_intake`
  The first campaign a visitor arrives from is stored for 30 days and saved with their registration or enquiry. The admin overview shows registrations by source.

## 8. WhatsApp

In **Admin → Website content → WhatsApp number**, enter the WhatsApp Business number in international format (e.g. `2637XXXXXXXX`). A floating chat button and a Contact-page card appear automatically, opening WhatsApp with a pre-filled message. This uses WhatsApp's free click-to-chat links. Automated WhatsApp messaging (the WhatsApp Business Platform/API) is not included and would be a paid add-on.

## 9. Go-live checklist

- [ ] Schema and seed run without errors; `course-materials` bucket exists
- [ ] Custom SMTP configured; a test sign-up receives the confirmation email
- [ ] First admin promoted and can open `/admin`
- [ ] Contact email, phone, WhatsApp and social links set in *Admin → Website content*
- [ ] Each course reviewed: real fee, duration, modules; *Sample content* unticked
- [ ] Intakes updated in *Admin → Website content*
- [ ] Test registration submitted → appears in *Admin → Registrations* → admin email received
- [ ] Approve it → applicant signs up with the same email → course appears in their portal
- [ ] Upload a PDF to a course → enrolled student can download it; a non-enrolled student cannot open the course
- [ ] Quiz: publish one, take it as a student, check the score in *Admin → Students*
- [ ] Contact and consultancy forms → appear in *Admin → Enquiries*
- [ ] GA4 real-time report shows visits; Search Console sitemap submitted
- [ ] Remove or replace the sample quiz and sample lessons
- [ ] Supabase plan upgraded (or someone signs in weekly) so the free project isn't paused
- [ ] Privacy notice reviewed by the business (the registration form asks for consent to store and use contact details)

## 10. Maintenance

- **Backups**: Supabase Pro includes daily backups. On the free plan, export data regularly (Supabase → Database → Backups or `pg_dump`).
- **Updates**: `npm outdated` / `npm update` every few months, test with `npm run build` and `npm run test:db`, then redeploy.
- **Database changes**: add new SQL files under `supabase/migrations/` (e.g. `0002_….sql`) and run them in the SQL editor; re-run `npm run test:db` to confirm the security rules still hold.
- **Spam**: the public forms use server-side validation and a hidden honeypot field. If spam becomes a problem, add Cloudflare Turnstile or hCaptcha to the registration and contact forms.
- **Large videos**: Supabase free-plan uploads are capped at 50 MB per file. Host lesson videos on Vimeo (with domain-level privacy, a paid Vimeo feature) or as *unlisted* YouTube videos, and paste the link into the lesson. Note that unlisted YouTube links can be viewed by anyone who has the link; Vimeo's domain privacy is the stronger option for paid content.
