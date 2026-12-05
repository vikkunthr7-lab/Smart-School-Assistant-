# Update (5 Dec 2026, newest of all): OD for students, and the teacher Attendance label

- **🎖️ OD (On Duty) is now on the teacher's 📋 Class Attendance page.** Every student row has **Present**, **Absent** and **🎖️ OD** buttons. Pressing OD opens a reason box: the OD is saved only after a reason is written and **Save OD** is pressed (Enter also saves, Esc or Cancel drops it). The reason shows under the student's status badge, and pressing OD again lets the teacher edit it.
- **OD counts as present.** It is added to the Present count and to the attendance percentage, as in Admin → 📅 Attendance (OD column, OD today card) and the Calendar (blue). The summary line above the table now also counts OD. **Mark All Present** leaves students who are on OD as OD; choosing Present or Absent for that student clears the OD and its reason.
- **Students can now see their OD.** The student 📅 Attendance page shows the OD badge for today, an **🎖️ OD Days** count and a **🌗 Half Days** count (Present Days now says "includes OD"), and the history table has a **Reason / Note** column with the OD reason.
- **"Awaiting teacher" no longer shows on a teacher's own Attendance page.** Teachers now see **Not marked yet** and a line that points to 📋 Class Attendance. Students still see "Awaiting teacher" until their teacher marks the day.
- Small fix: removed the empty extra "Today's Status" column heading on the Class Attendance table.
- The login screen label now reads **Version 19**. Changed: app.html, CHANGES.md only (data/ is untouched).

---

# Update (20 Nov 2026, newest of all): AI Assistant chat

- New **🤖 AI Assistant** page in the menu (students and teachers, just above Settings). It is a real chat: type a question, press Enter, and the AI replies with explanations, examples and practice questions.
- **Works on your API key.** It uses the same key you already saved in Settings → AI Assistant (Claude, OpenAI or Gemini), so there is nothing extra to set up. With no key, the page shows a notice with an **Open Settings** button.
- Students get a study helper that explains step by step and guides rather than just giving homework answers. Teachers get a helper for lesson ideas, activities and questions. It replies in the language you write in.
- Remembers the conversation while you chat, shows a typing indicator, formats lists, bold and code, and has a **Copy** button on each answer and a **New chat** button. Suggestion chips help you start.
- Chats are saved only on that device, for that account. They are not synced to the school server and not included in backups.
- The key is still stored only in this browser and sent only to the company that owns it.
- The login screen label now reads **Version 18**. Changed: app.html only.

---

# Update (20 Nov 2026, newest of all): nicer look, same layout

Visual polish only. Nothing was moved, removed or renamed, and no logic changed, so every page, button and feature is where it was.

- **Smoother, softer look:** layered soft shadows on cards, gentle lift on hover, rounded gradient buttons (primary, green, red, orange), clearer focus rings on every input, and tidier scrollbars.
- **Sidebar:** active menu item now has a soft highlight, hover slide, and a glowing logo icon.
- **Dashboard and cards:** richer hero banner with a light glow, stat icons with a subtle tint, KPI tiles that lift on hover, nicer progress bars and bar charts.
- **Tables and calendar:** cleaner headings, row hover highlight, today's date ringed in the calendar, softer attendance colours.
- **Login screen:** deeper gradient background, softer card with an entrance animation, nicer role buttons, saved-account tiles with a gentle hover, and clearer password-box focus.
- **Popups:** blurred backdrop, pop-in animation for notifications, Forgot password and Read Aloud boxes; the toast looks sharper.
- **Dark mode** got matching shadows and highlights.
- Pages fade in when you switch between them. Animations switch off automatically for people who have "reduce motion" turned on, and on phones the hover lifts are disabled.
- The login screen label now reads **Version 17**. Changed: app.html (a new `polishStyles` block at the very end), site.css.

---

# Update (17 Nov 2026, newest of all): 10 example accounts

- **shared-accounts.js** now lists 5 example students (**STU001 to STU005**, password **Student@123**) and 5 example teachers (**TCH001 to TCH005**, password **Teacher@123**), with full bio data. They are added the first time the app starts, with their class and contact details filled in.
- Delete or change them before real use. An account removed in the app comes back at the next start while it is still listed in shared-accounts.js, so also remove it from that file (or replace the file with one made in Admin > Backup).
- Changed: app.html, shared-accounts.js.

---

# Update (16 Nov 2026, newest of all): school-network server with shared accounts

- New **server.js** (Node.js only, no installs) serves the app and keeps every account, saved-account tile and record in `data/store.json`. Run it with **start-server.bat** (Windows) or **start-server.sh**. See **HOW-TO-RUN-ON-SCHOOL-NETWORK.txt**.
- Laptops open `http://<server address>:3000/app.html`. Accounts and saved-account tiles are the same on every laptop, and changes show up on other laptops within a few seconds (an open login screen refreshes its tiles).
- New **server-sync.js** makes the app read and write through the server. The first laptop to open it moves its existing data up when the server is empty. The login session, dark mode and AI keys stay on each laptop.
- Opened as a plain file (not through the server) the app works as before with its own local data. `shared-accounts.js` still works for carrying accounts by file.
- The login screen label now reads **Version 16**. Changed: app.html. New: server.js, server-sync.js, start-server.bat, start-server.sh, HOW-TO-RUN-ON-SCHOOL-NETWORK.txt.

---

# Update (16 Nov 2026, newest): accounts that travel to another computer

- New file **shared-accounts.js** next to app.html. When app.html opens, every student/teacher account in it that the browser does not have yet is added, and the saved-account tiles on the login screen appear too. Accounts already on that computer are never overwritten or deleted.
- **Admin → 💾 Backup → 🔗 Accounts for another computer → Download shared-accounts.js** makes the file from the current browser. Copy it over the one in the app folder on the other laptop.
- This is a file you carry over, not live syncing: an account saved later on one laptop shows on the other after you download and copy a fresh shared-accounts.js. Keep the file private (it holds password hashes).
- The login screen label now reads **Version 15**. Changed: app.html, new shared-accounts.js.

---

# Update (14 Nov 2026, newest): Quick Class Attendance, Report Card and ID Card PDFs, removed Study Hub / Achievement Center / streaks

Only `app.html` changed.

## Quick Class Attendance (teachers)
- New **📋 Class Attendance** page in the teacher menu: a one-screen table of every student, with **Morning** and **Evening** session buttons next to each name so the teacher can mark or override attendance for the whole class without opening individual records.
- **Mark All Present / Mark All Absent** buttons act on the filtered list (use the class drop-down and search box to narrow it).
- The summary line shows how many students are present, absent, and not yet marked.
- Marks are saved directly to each student's attendance data and the student can still see their own updated status.

## Printable Report Card and ID Card PDFs
- **📄 Report Card PDF** button on the Student Details page opens a print-ready report card in a new window. It pulls the **school name**, **academic year**, **principal name**, and **pass mark percentage** from Admin → ⚙️ School Settings. The card shows each subject's marks, percentage, grade, and Pass/Fail.
- **🪪 ID Card PDF** button opens a styled printable ID card using the student's or teacher's saved bio data and the school name from School Settings.
- Both buttons appear only for the logged-in user's own account (student or teacher) and are not shown to Admin.

## Study Hub and Achievement Center removed
- The **🚀 Study Hub** and **🏆 Achievement Center** pages are removed for all users (students and teachers).
- The **🔥 Streak** counter is removed from the topbar, dashboard, and sidebar for both students and teachers.
- Student-only study tools (Marks Calculator, Calculator, Flashcards, Quiz Zone, Study Timer, Study Resources) are **hidden from the teacher menu** — teachers already have dedicated tools (Maintain Student Marks, Question Paper Generator, Lesson Plan, etc.).
- The login screen label now reads **Version 14**.

---

# Update (14 Nov 2026, newest of all): OD (On Duty) in attendance

- **🎖️ OD button** next to Present and Absent for both the Morning and the Evening session on the student Attendance page.
- **The reason is required.** Pressing OD opens a reason box; the OD is saved only after a reason is written and **Save OD** is pressed (Cancel drops it). The reason can be edited later while the day still has an OD session.
- **OD counts as present.** Both sessions attended (Present or OD) with at least one OD = an **OD day**, which is added to the Present Days count and to the attendance percentage. One session attended = Half Day, as before.
- **New OD columns:** an **🎖️ OD Days** line in the Attendance Summary (Present Days now says "includes OD"), an **🎖️ OD** column in Attendance History (the Note column is now **Reason / Note**), and in **Admin → 📅 Attendance** an **OD** column, an **OD today** card and a Present today count that includes OD. Export CSV has **Present (incl. OD)**, **OD** and **Reason (half day / OD)** columns.
- Calendar shows OD days in blue with the sessions and the reason in the tooltip.
- The login screen label now reads **Version 13**.
- Only `app.html` changed.

---

# Update (14 Nov 2026, newest of all): teachers added by Admin only, and Morning / Evening attendance

**Teachers**
- **Teacher portal login no longer has "Create a new account".** The note says teacher logins are created by the school Admin. Nobody can self-register now, students or teachers.
- **Admin → 👨‍🏫 Teachers → ➕ Add Teacher** opens the full bio-data form (personal, contact and professional details, plus username and password). **✏️ Edit** on each teacher row (and in 📋 Details) changes it later. A new optional **Department** field was added, and Admin's bio data fills the teacher's Department, Subject and Employee ID.
- Teachers can only view their bio data: the Teacher Details fields and the name box in Settings are locked, and a **📋 My Bio Data** card shows everything the Admin entered.

**Attendance**
- Present is now split into two sessions. Students mark **🌅 Morning session** and **🌇 Evening session** separately, each as Present or Absent.
- **Both sessions Present = a full day (Present). Only one session Present = a Half Day (counts as half a day). No session Present = Absent.** A session that is not marked yet counts as not attended, so marking only the morning shows a Half Day until the evening is marked.
- When a day becomes a half day, the reason box appears (optional, **Save reason**). The old separate Half Day button is gone, because a half day now comes from the sessions.
- Attendance History has **🌅 Morning** and **🌇 Evening** columns, and Calendar tooltips show both sessions. Days saved before this update are shown as both sessions present or both absent.
- **Admin → 📅 Attendance** shows today's sessions under each student's status, and Export CSV adds **Morning session today** and **Evening session today** columns.
- The login screen label now reads **Version 12**.
- Only `app.html` changed.

---

# Update (14 Nov 2026, newest): only Admin creates students and enters their bio data

- **Student portal login no longer has "Create a new account".** The note under the form now says student logins are created by the school Admin. Teachers can still create their own account.
- **Admin → 👨‍🎓 Students → ➕ Add Student** opens the full bio-data form (personal, contact, school and parent/guardian details, plus username and password) and creates the account. The Admin dashboard's "Add Student Account" button opens the same form.
- **✏️ Edit** on each student row (and in the 📋 Details window) lets Admin change the bio data at any time. Everything that shows the student's name, class, section or roll number (ID card, classes, leaderboard, reports) updates with it.
- **Students can only view their bio data.** On the Student Details page the fields are locked, the Save and Clear buttons are gone, and a new **📋 My Bio Data** card lists everything the Admin entered. The name box in Settings is locked too.
- Admin sees the same bio data in 📋 Details, now with an Edit button. Existing students keep their saved bio data. A student who has none yet sees "ask your Admin", and the Admin can fill it in with Edit.
- The login screen label now reads **Version 11**.
- Only `app.html` changed.

---

# Update (14 Nov 2026, later): easier date picking, phone layout fix, version label

- **Date boxes open the calendar when tapped** anywhere on the box, not only on the small icon. The calendar icon is now visible in dark mode.
- **Quick date buttons:** **Today** and **Yesterday** under the test date (Teachers → Maintain Student Marks), and **This week** and **Last week** next to the week pickers on the Progress pages (students and teachers).
- **Phone layout fix:** on small screens the Maintain Student Marks and Progress pages were wider than the screen, which pushed fields off to the side. They now fit the screen, and wide tables scroll inside their own card.
- **Version label** at the bottom of the login screen ("Version 10"), so it is easy to check which copy of the app is running.
- Only `app.html` changed.

---

# Update (14 Nov 2026): test dates, and progress by exam and week

- **Teachers → 📊 Maintain Student Marks** now asks for the **📅 Date of the test** (today by default, future dates are not allowed). The same student, subject, exam and topic can be saved on different dates, for example one Topic Test every week. Saving the same one twice for the same date is blocked. Edit shows and changes the date, and the records table has a Date column.
- **Students → 📈 Progress** has a new **Choose exam and date** card: pick an exam (All exams, PA 1, PA 2, Topic Test and so on) and pick any date to see that whole week (Monday to Sunday). **All dates** clears it. The Subject Performance chart follows the selection.
- New **📋 Marks by exam** table on the Progress page: one row per subject and a **separate column for each exam type** (Topic Test, PA 1, PA 2 and so on). Each test is on its own line with its date and topic name, plus an Overall % per subject.
- **Teachers → Progress** has the same exam and week filters. The class average, top scorer, leaderboard and each student's details change with the selection, and each student's details open with the same per-exam columns.
- Teacher **Export CSV** now has one row per test (Exam, Date, Topic, Subject, Marks, Max, Percent, Grade) and follows the class, exam and week filters.
- **My Marks Record** and **Admin → Marks & Results** show the test date. Marks saved before this update have no test date, so the day they were saved is used.
- Only `app.html` changed.

---

# Update (13 Nov 2026, later): marks are saved by teachers only

- **Students can no longer enter or change marks.** The **Marks Calculator** and **My Marks Record** pages are now read-only views of the marks their teachers saved. The Add Subject, Save, Clear, Add Mark and Delete buttons are gone. The Marks Calculator has an exam filter (All exams, Term 1, Term 2, PA 2, Topic Test and so on).
- **Teachers → 📊 Maintain Student Marks** now picks the student from the account list (filter by class first) instead of typing a name. The exam list is Topic Test, Chapter Test, PA 1–4, Term 1, Term 2, Annual Exam, Assignment and Other, and there is an optional topic or test name (for example "Fractions") so a student can have several Topic Tests in one subject.
- A student sees a mark only after the teacher saves it. **✏️ Edit** changes a mark, and **Delete** removes it from the student's view. A teacher can edit or delete only marks they saved themselves. Saving the same student, subject, exam and topic twice is blocked, and the teacher is told to use Edit.
- Older teacher records that were saved with a typed student name are linked to the matching student account automatically when the name matches exactly one student. The rest stay in the list marked "not linked" so they can be re-entered.
- Averages, the Home page subject chart, the teacher's Student Progress page, the leaderboard and the Admin Marks & Results page now use only teacher-saved marks. Marks that students typed in themselves earlier are no longer used anywhere.
- Marks are kept in a shared list in this browser (`ssa_official_marks`) that is included in backups.
- Only `app.html` changed.

---

# Update (13 Nov 2026): Half Day attendance

- The student **📅 Attendance** page has a new **🌗 Half Day** button next to Present and Absent. Clicking it opens a text box for the reason or the time the student will leave (optional, up to 200 characters), with **Save Half Day** and **Cancel**.
- A half day counts as **half a day present** in the attendance percentage everywhere: the student summary, the Home page, the Calendar, the competition snapshot, and the Admin Attendance, Reports and Leaderboard pages. Present is 1, Half Day is 0.5 and Absent is 0.
- The attendance summary shows a new **Half Days** count. The history table has a **Note** column, and the Calendar marks half days in amber with the reason as a tooltip.
- Changing today's mark to Present or Absent removes the half day reason. Clicking Half Day again shows the saved reason so it can be edited.
- **Admin → 📅 Attendance** has a **Half days** column, a **Half day today** count, and today's reason under the student's status. **Export CSV** adds the **Half days** and **Half day reason** columns.
- Older saved attendance works as before. Only `app.html` changed.

---

# Update (11 Nov 2026, newest): Gemini keys work too

- **Settings → ✨ AI Assistant** now accepts a **Gemini** key from Google AI Studio (usually starts with `AIza`) as well as Claude (`sk-ant-`) and OpenAI (`sk-`) keys. The app works out which one it is from the key.
- Gemini keys use the model `gemini-3.8-flash` by default. The optional model box now works for OpenAI and Gemini keys (Claude keeps its fixed model). A model name from the wrong company is ignored.
- Flashcards and Lesson Plans (including photo uploads) work with all three. **🧪 Test key** and the error messages cover Gemini too: rejected key, usage limit, model not available, key not allowed, and blocked requests.
- Only one key is saved at a time. Gemini keys go to `generativelanguage.googleapis.com` and stay in this browser only.
- Only `app.html` changed.

---

# Update (11 Nov 2026, fix): AI key test button and clearer AI errors

- **🧪 Test key** button in Settings → ✨ AI Assistant. It sends a tiny request and shows whether the key works or exactly why not.
- Clearer messages for a rejected key, no OpenAI credit or billing, a model your account can't use (change it in the model box), and a blocked connection. Any other error now shows the provider's own message and the HTTP code.
- Only `app.html` changed.

---

# Update (11 Nov 2026, latest): OpenAI keys work too

- **Settings → ✨ AI Assistant** now accepts either a **Claude** key (starts with `sk-ant-`) or an **OpenAI** key (starts with `sk-`). The app works out which one it is from the start of the key.
- OpenAI keys use the model `gpt-5.6-terra` by default. There is an optional "OpenAI model" box if you want a different one, for example `gpt-5.6-sol`. Leave it empty and press Save Key to go back to the default.
- Flashcards and Lesson Plans (including photo uploads) work with both. Only one key is saved at a time, so saving a new key replaces the old one.
- The key still stays in this browser only and is left out of backups. Claude keys go to `api.anthropic.com` and OpenAI keys go to `api.openai.com`.
- Only `app.html` changed.

---

# Update (11 Nov 2026, later): show/hide password and Forgot password

- **👁️ Show/hide password:** every password box (login, sign-up, Admin Security, AI key) has an eye button. It switches back to hidden after you log in.
- **Forgot password?** appears on the Student and Teacher login screens. The person enters their username and an optional message, and a request is sent to Admin.
- **Admin sees the request** in 🔔 Notifications and in a new "Password reset requests" card under 🔐 Security. **Reset** picks that person in the reset form, and **Dismiss** removes the request. Resetting a password clears the request.
- Accounts are stored on the device, so there is no email reset. The Admin resets the password in the same browser and tells the person the new one.
- Only `app.html` changed.

---

# Update (11 Nov 2026): saved accounts log in directly

- Tapping a saved account on the login screen now signs in straight away. It no longer asks for a password.
- Only `app.html` changed. The hint under the account list now reads "Tap an account to log in."
- Only accounts that had "Remember me on this device" ticked are listed. The ✕ button removes one, and Admin is never listed.
- On a shared phone or computer, anyone can open a saved account with one tap, so remove it with ✕ (or use Admin → 🔐 Security → Clear saved accounts on this device) before handing the device over.

---

# Smart School Assistant: changes (29 Oct 2026)

Only `app.html` was changed. The public pages (index, features, portals, how-it-works, author), `site.css`, `site.js` and `translations.js` are the same as before.

## Bugs fixed
1. **Exam countdown was one day off.** An exam today showed "1 day remaining" and tomorrow's showed "2 days". It now counts whole calendar days.
2. **The dashboard showed past exams** as "-300 days left". It now lists only upcoming exams ("Today!", "Tomorrow", "5 days left").
3. **Quick Actions and Study Hub tiles highlighted the wrong menu item.** For example, "Add Marks" lit up Announcements and "Change Profile Details" lit up Question Paper Generator. The correct item is now highlighted every time.
4. **The Admin Details menu item never opened.** It always jumped back to the Admin Dashboard. It works now.
5. **The daily study goal never reset.** "Minutes studied today" was really the all-time total. Today's minutes and the all-time total are now kept separately. The "Focus Master" badge ("60 minutes in a day") uses your best single day.
6. **In-app Read Aloud read every hidden page** of the app at once, sometimes with a Tamil, Telugu or Hindi voice reading English text. It now reads only the page on screen, in an English (India) voice.
7. **After registering, Student/Teacher Details and the ID card showed the username** instead of the person's name and class. They are now filled from the registration form.
8. **Deleting an account left its data behind.** A new account with the same username inherited the old marks and homework. Deleting now removes the data too.
9. **"Full System Backup" only saved usernames and passwords.** It now saves everything: every workspace, announcements and school data. Restore also accepts the old backup files.
10. **Importing a bad backup file could break the app.** It is now checked, and you are asked before your data is replaced.
11. **Enable/Disable/Delete jumped to the User Accounts page** from the Students or Teachers page. You now stay where you were.
12. **Dark mode:** "Present" days in the calendar had no colour, because of a typo in the CSS.
13. **Misleading text:** "accounts are saved on the server" and "data is encrypted" were not true for this version, so they now say what really happens (data is saved on this device, and passwords are stored as hashes).
14. **The greeting always said "Good morning"**, even at night. It now changes with the time of day.
15. Study resource links must start with http(s), and user-typed timetable and quiz text is now escaped.

## Security
- **Saved accounts on the login screen:** an earlier change made them ask for the password. This was reversed on 11 Nov 2026 (see below), so they log in with one tap again.
- **Admin password:** Admin can change it in 🔐 Security. Until then, the default password written in the code still works.
  - If the new admin password is forgotten, open the browser console on `app.html` and run `localStorage.removeItem("ssa_admin_pw")`. This brings back the password in the code.

## Admin sections: 13 placeholders are now working pages
| Section | What it does |
|---|---|
| 📚 Academics | Classes and sections with average marks and attendance; teaching staff list |
| 📊 Marks & Results | Every student's total, %, grade, weakest subject and pass/needs-support status; teacher-recorded test marks; export to CSV; print |
| 📅 Attendance | Present/absent/% for each student, today's status, lowest attendance first; export to CSV |
| 📝 Homework | Every assignment teachers sent, with who has finished it; remove an assignment from students; pending and overdue counts per student |
| 🗓️ Calendar | Add holidays, school events, parent-teacher meetings and exams. These appear in students' and teachers' Calendar and 🔔 notifications |
| 🎯 Exams | Schedule school exams for the whole school, a class ("7") or a section ("7 - A"). They appear in each student's Exam Countdown, Dashboard and Calendar, tagged 🏫 School exam |
| 📚 Study Resources | Share links with the whole school, a class or a section. They appear on students' Study Resources page, tagged 🏫 Shared by school |
| 🧠 Quiz Management | Add your own questions to the Quiz Zone and Daily Challenge; see each student's quiz activity |
| 🔔 Notifications | Alerts: attendance under the minimum, marks under the pass mark, overdue homework, exams and holidays this week, new registrations, students without a class, disabled accounts |
| 🏆 Leaderboard | Students ranked by XP, with level, streak, marks and attendance; filter by class; export |
| 📈 Reports & Analytics | School averages, subject-average and grade-distribution charts, class-wise summary; export; print |
| 🔐 Security | Change the admin password, reset a student's or teacher's password, re-enable disabled accounts, clear saved accounts on this device, full activity log |
| ⚙️ School Settings | School name, academic year, principal, contact details, pass mark % and minimum attendance %. The school name is filled in on the Question Paper Generator and ID cards |

Every table has a class filter and a search box. The new pages use the app's existing cards, tables and colours, and work in dark mode and on phones.

## Timetable: inline editing
- **Edit Timetable** now turns the table cells (and period times) into text boxes on the same page, instead of a chain of pop-up prompts.
- **Save** stores the changes; **Cancel** discards them. Empty subject boxes keep their old value. Times must look like `8:00 - 8:45`.

## Timetable: Add Period
- **➕ Add Period** adds Period 7, 8, 9… to the table. The new period's time starts when the last one ends (45 minutes long); change it as needed. While editing, ✕ removes a period. Nothing is stored until you press **Save**.
- Afternoon times such as `1:00 - 1:45` are now read as PM, so the "current period" card works for them.

## Flashcards: generate from a topic (students)
- New **✨ Generate Flashcards from a Topic** card: type a topic or chapter, pick 5-20 cards, and they're added to your deck.

## Lesson Plan (teachers)
- New **🧑‍🏫 Lesson Plan** page in the teacher menu. Enter a topic and/or upload up to 3 photos of the lesson, then get: summary and key points, learning objectives, step-by-step teaching plan with timings, a speech to explain it in class, activities, quick-check questions with answers, and homework. Tick which parts you want. Copy, print, or save plans to reopen later.

## AI key (needed for the two features above)
- Both features call Claude directly from the browser. Open **Settings → ✨ AI Assistant** and paste a Claude, OpenAI or Gemini API key once per device. The key is kept only in this browser, is left out of Export Data and the Full System Backup, and is sent only to api.anthropic.com.
- Because the key lives in the browser, anyone who can use that browser can use it. Use a key with a small spend limit.


## Attendance update
- Removed student attendance entry controls; students have read-only attendance history.
- Added teacher attendance register with date and class filters.
- Students default to Present for a date when the teacher opens that date; teachers can change a student to Absent or mark the selected date as Holiday.
- Holiday days are excluded from the attendance percentage calculation.

## Teacher attendance: self-marking
- **Teachers now mark their own attendance.** On the teacher's 📅 My Attendance page there is a new "Mark my attendance for today" box with Morning and Evening sessions (Present, OD or Absent).
  - Both sessions attended = Present, one = Half Day, none = Absent. OD (On Duty) needs a reason and counts as present.
  - The percentage, counts and history below the box update automatically.
  - Students still cannot mark attendance; the box is shown to teachers only.
