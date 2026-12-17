# Database Structure & Security Model

All tables live in Supabase's PostgreSQL database (`public` schema) and are created by `supabase/migrations/0001_schema.sql`. Every table has **row-level security (RLS)** switched on, so the rules below are enforced by the database itself, not just by the website code.

## Tables

| Table | Purpose | Key columns |
|---|---|---|
| `profiles` | One row per login (created automatically on sign-up) | `email`, `full_name`, `phone`, `role` (`student`/`admin`), `is_active` |
| `courses` | Course catalogue | `slug`, `title`, `summary`, `description`, `level`, `duration`, `delivery_method`, `fee`, `currency`, `objectives[]`, `modules[]`, `prerequisites[]`, `tools[]`, `is_published`, `is_featured`, `is_sample`, `sort_order` |
| `registrations` | Public course applications | applicant details, `course_id` + `course_title` snapshot, `learning_method`, `preferred_intake`, `experience_level`, `experience_details`, `status` (`pending`/`approved`/`rejected`), `admin_notes`, `utm_*` |
| `enrollments` | Grants a student access to a course | `user_id`, `course_id`, `registration_id`, `status` (`active`/`completed`/`suspended`) |
| `lessons` | Course lessons | `course_id`, `title`, `summary`, `content`, `video_url`, `position`, `is_published` |
| `materials` | Downloadable files (stored in the private `course-materials` bucket) | `course_id`, `lesson_id`, `title`, `file_path`, `file_name`, `file_size` |
| `lesson_progress` | Lessons a student has completed | `user_id`, `lesson_id`, `course_id`, `completed_at` |
| `quizzes` | Quizzes per course | `course_id`, `title`, `description`, `pass_mark`, `is_published` |
| `quiz_questions` | Questions and answer options | `quiz_id`, `question`, `options[]`, `position` |
| `quiz_answer_keys` | Correct option per question (**admin-only**) | `question_id`, `correct_index` |
| `quiz_attempts` | Every submitted attempt | `quiz_id`, `user_id`, `score`, `total`, `percentage`, `passed`, `answers` |
| `announcements` | Portal announcements (all students or one course) | `title`, `body`, `course_id`, `is_published` |
| `enquiries` | Contact and consultancy form messages | `kind`, contact details, `organisation`, `service`, `subject`, `message`, `status`, `admin_notes`, `utm_*` |
| `projects` | Portfolio entries | `title`, `category`, `summary`, `tools[]`, `highlights[]`, `chart_style`, `link_url`, `is_demo`, `is_published` |
| `site_settings` | Editable public text (key → JSON) | `contact`, `social`, `hero`, `about`, `team`, `testimonials`, `intakes`, `learning_methods` |

## Who can do what

| Data | Visitor (not signed in) | Student | Admin |
|---|---|---|---|
| Published courses, projects, site text | Read | Read | Full control |
| Registrations | **Insert only** (status forced to `pending`) | Read their own (matched by email) | Full control |
| Enquiries | **Insert only** | Insert only | Full control |
| Lessons, materials, published quizzes/questions | — | Read **only for courses they're actively enrolled in** | Full control |
| Quiz answer keys | — | **Never** | Full control |
| Quiz attempts | — | Created only via `submit_quiz()`; read own | Read/delete |
| Lesson progress | — | Mark/unmark own, only on enrolled courses | Read all |
| Profiles | — | Read/edit own name & phone; cannot change role, email or active status | Full control |
| Course files (Storage) | — | Download only from enrolled courses' folders | Upload/delete |

Suspending an enrolment, or unticking *Account active* on a profile, immediately removes access to that content.

## Database functions

- `is_admin()` / `is_enrolled(course_id)`: helpers used by the security policies.
- `submit_quiz(quiz_id, answers)`: grades a quiz on the server using the hidden answer keys and records the attempt.
- `sync_my_enrollments()`: called when a student opens their dashboard; turns any **approved** registration with the same (confirmed) email into an enrolment.
- `handle_new_user()` trigger: creates a `profiles` row on sign-up.
- `protect_profile_fields()` trigger: blocks non-admins from changing roles, emails or account status.

## Registration → enrolment flow

```
Visitor submits /register  ──►  registrations (pending)  ──►  admin notified
                                          │
                         Admin approves in /admin/registrations
                                          │
        ┌─────────────────────────────────┴───────────────────────────────┐
  Account with that email exists                               No account yet
        │                                                                  │
  enrollment created immediately                 Applicant signs up with the same email,
                                                 confirms it, opens /portal
                                                                           │
                                                  sync_my_enrollments() creates the enrollment
```

## Verifying the rules

`npm run test:db` loads the schema and seed into an in-memory PostgreSQL and checks the rules above as a visitor, a student and an admin. Run it after any change to the SQL.
