# Administrator Guide

This guide is for Data Analytics Zim staff who run the website day to day. No technical knowledge is needed.

**Signing in:** go to `/login` on the website and sign in with your administrator account. You'll land on the **Admin dashboard**. The menu on the left has everything you need. On a phone, tap ☰ to open it.

---

## The daily routine

1. Open **Overview**. It shows pending registrations, new enquiries, total students and published courses.
2. Review **Registrations** (the green number in the menu shows how many are waiting).
3. Reply to **Enquiries**.

If email notifications are set up, you'll also receive an email for every new registration and enquiry.

---

## 1. Course registrations

**Admin → Registrations** lists applications in tabs: *Pending*, *Approved*, *Rejected*, *All*. Use the search box to find someone by name, email or course.

Each application shows the person's contact details, chosen course, learning method, intake, experience and any campaign they came from.

**To approve:**
1. Optionally type a note in the box (e.g. "Deposit received. Classes start 3 Feb."). If *Email the applicant* is ticked, this note is included in their email.
2. Click **Approve**.
3. The confirmation message tells you what happened:
   - *student enrolled*: they already had an account, so the course is in their portal now.
   - *will be enrolled when they sign up with this email*: they need to create an account at `/signup` **using the same email address**. The course unlocks automatically when they first sign in.

**To reject:** add a short reason (optional) and click **Reject**.

**Changed your mind?** Open the *Approved* or *Rejected* tab and click **Move back to pending**, or approve/reject again.

> Payment is handled outside the website. A typical flow: applicant registers → you contact them with payment details → once paid, you approve.

---

## 2. Students

**Admin → Students** lists everyone with an account, with their number of courses and average progress. Click **Manage** to open a student.

On a student's page you can:

- **See progress** per course and all **quiz results**.
- **Enrol in another course** (choose from the list → *Enrol*). Useful for scholarships or corporate groups.
- **Change enrolment status:**
  - *Mark completed*: they keep access to the material.
  - *Suspend access*: they can no longer open that course (e.g. unpaid balance).
  - *Remove*: takes the course out of their portal entirely.
- **Edit name and phone**, change **Role** (Student or Administrator), or untick **Account active** to block sign-in to everything.
- **Delete account** permanently. This only works if your developer has configured the service key; otherwise suspend the account instead.

Students change their own passwords via *Forgot password?* on the login page.

---

## 3. Courses & learning content

**Admin → Courses & content** shows every course with its fee, number of lessons, number of students and status. Click **Edit** to manage a course, or **New course** to add one.

### Course details
Fill in the title, level, summary (shown on cards), full description, duration, delivery method, fee, objectives, modules, prerequisites and tools. Lists use **one item per line**.

- **Published**: untick to hide the course from the website (existing students keep access).
- **Featured**: shows the course on the homepage (pick 3).
- **Sample content**: the six starter courses are marked as samples, which shows a yellow badge on the website. **Untick this once the details are final.**
- **URL slug**: the web address, e.g. `/courses/sql-for-data-analysis`. Avoid changing it after you've shared links.

### Lessons
In the **Lessons** panel, click **+ Add a lesson**:
- **Order**: 1, 2, 3… controls the sequence.
- **Video lesson URL**: paste a YouTube (unlisted) or Vimeo link and it will play inside the lesson.
- **Lesson notes**: text shown under the video. Leave a blank line between paragraphs.
- Untick **Published** to prepare a lesson before students can see it.

Click a lesson's title to edit or delete it. Students tick **Mark as complete** on each lesson, which drives their progress bar.

### Materials (downloads)
In **Course materials**, give the file a title, optionally attach it to a lesson, choose the file and click **Upload material**. PDFs, Excel workbooks, datasets and slides all work (max 50 MB per file on Supabase's free plan). Only enrolled students can download them, through short-lived secure links.

### Quizzes
1. In **Quizzes & assessments**, type a title and click **Create quiz**.
2. On the quiz page, add questions: write the question, put each answer option on its own line, and enter the **number of the correct option** (1 = first line).
3. Set the **pass mark** and tick **Published** when ready.

Students can retake quizzes; every attempt is recorded. Answers are checked on the server, so the correct answers are never visible in the student's browser.

### Deleting a course
At the bottom of the course page. This removes all its lessons, materials, quizzes and enrolments. Past registrations are kept. To hide a course temporarily, untick *Published* instead.

---

## 4. Enquiries

**Admin → Enquiries** collects messages from the **Contact** and **Consultancy** forms. Consultancy enquiries are tagged and include organisation and service of interest.

- Click the email address to reply from your email program.
- Set the status (*New → In progress → Closed*) and keep internal notes, then click **Update**.

---

## 5. Announcements

**Admin → Announcements** posts messages to students' dashboards (class times, holidays, new materials).
- **Audience**: all students, or only students on one course.
- Untick **Publish now** to save a draft. Use *Publish/Unpublish* and *Delete* on existing announcements.

---

## 6. Projects (portfolio)

**Admin → Projects** manages the Projects page and the homepage portfolio section.
- Keep **Demonstration project** ticked for sample work built on synthetic data. Untick it **only** for genuine client work you have the client's permission to show.
- Choose a category (Power BI, Excel, SQL, Python) and a preview graphic. Add a link (e.g. a published Power BI report) if you have one.

---

## 7. Website content

**Admin → Website content** edits text used across the public site. Click **Save & publish changes** and updates appear immediately.

| Section | What it controls |
|---|---|
| Contact details | Email, phone, WhatsApp button, location and hours (footer and Contact page) |
| Social media links | Icons in the footer and Contact page. Leave blank to hide |
| Homepage hero | The main headline and supporting text |
| About us | Introduction, mission and vision |
| Team members | One per line: `Name | Role | Short bio` |
| Testimonials | One per line: `Quote | Name | Role or course`. Only publish genuine feedback with permission |
| Registration options | The intakes and learning methods offered in the registration form |

Things that need a developer: page layouts, new pages, colours/logo, and the list of consultancy services.

---

## Good practice

- Keep at least **two** administrator accounts so you're never locked out.
- Never share login details. Create a separate account for each staff member.
- Remove the sample quiz and sample lessons from *Data Analytics Fundamentals* once your real content is in place.
- Review the *Sample content* badge on each course before marketing campaigns.
