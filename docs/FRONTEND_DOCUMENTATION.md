# Frontend Design and Implementation Documentation

AMU FCSE Alumni Management System. Frontend Developer: Metsinanat Tilahun.

## 1. Frontend Overview

### 1.1 Purpose

The AMU FCSE Alumni Management System helps the Faculty of Computing and Software Engineering of Arba Minch University keep in touch with its graduates. Graduates keep their own profile up to date, find classmates, read faculty announcements and register for events. The faculty manages records, approves registrations and views simple reports.

### 1.2 Scope

This document covers the frontend only. There is no backend, server or database yet. Data is kept in the web browser, so the system is a working demonstration of the screens and their behaviour, not a production system.

### 1.3 Technologies used

| Technology | Used for |
|---|---|
| HTML5 | Page structure and forms |
| CSS3 (flexbox, grid, media queries) | Design and responsive layout |
| JavaScript (no framework) | Validation, search, filtering, drawing lists and charts |
| localStorage / sessionStorage | Saving data and the signed-in user |
| Google Fonts | Source Sans 3 and Source Serif 4 |
| Git and GitHub | Version control and teamwork |

### 1.4 Frontend responsibilities

- Design and build all public, alumni and administrator pages.
- Make every page usable on desktop, tablet and mobile screens.
- Check form input and show messages.
- Protect pages by role on the screen (real protection needs the backend).
- Prepare the structure so a backend can be connected later.

## 2. Frontend Architecture

![Figure 1. Frontend architecture diagram](screenshots/d_arch.png)

*Figure 1. Frontend architecture diagram*

### 2.1 Folder organization

```text
index.html  login.html  register.html  forgot.html
alumni/     dashboard  profile  directory  announcements  events
admin/      dashboard  alumni  approvals  announcements  events  reports
css/        style.css  forms.css  dashboard.css
js/         main.js  auth.js  alumni.js  admin.js
images/     amu-logo.png  illustrations (svg)  photos
README.md
```

### 2.2 Components and their files

| File | Responsibility |
|---|---|
| js/main.js | Sample data, getData() and saveData(), validation, pagination, CSV export, icons, shared cards, mobile menu |
| js/auth.js | Login, registration, forgot password screen, logout, role check |
| js/alumni.js | Sidebar and every alumni page |
| js/admin.js | Sidebar and every administrator and faculty page |
| css/style.css | Colours, typography, buttons, cards, header and home page |
| css/forms.css | Inputs, login and registration layout |
| css/dashboard.css | Sidebar, tables, dashboards, phone layout |

### 2.3 Communication with the backend

The implemented frontend does not communicate with any backend. All reading and writing goes through two functions, getData() and saveData(), in js/main.js. This keeps data access in one place, so it can later be replaced by calls to a server (see section 7).

## 3. UI/UX Design

### 3.1 Design principles

- One brand colour, taken from the university logo, with neutral greys.
- The same buttons, cards, forms and badges on every page.
- Clear feedback: highlighted fields, short pop-up messages and a loading state on buttons.
- Private information is hidden unless the owner allows it.
- Keyboard focus is visible on links and buttons.

### 3.2 Color palette

| Name | Value | Use |
|---|---|---|
| Brand | #16267A | Buttons, links, active items |
| Brand dark | #0E1A58 | Headings, sidebar |
| Brand tint | #EEF0F8 | Badges and soft backgrounds |
| Background | #F7F7F8 | Signed-in pages |
| Card | #FFFFFF | Cards and forms |
| Text | #24262E | Body text |
| Muted | #62656F | Secondary text |
| Line | #E1E2E7 | Borders |
| Danger | #A32626 | Errors and delete only |

### 3.3 Typography

Source Sans 3 is used for body text (16.5 px) and Source Serif 4 for headings. If there is no internet connection, the computer's own fonts are used.

### 3.4 Navigation and layout

Public pages use a top navigation bar. Signed-in pages use a sidebar with one item for each task, a top bar with the page title and user, and an introduction banner. On narrow screens the sidebar is hidden and a bottom menu appears.

![Figure 2. Page layout wireframes](screenshots/d_wire.png)

*Figure 2. Page layout wireframes*

## 4. Page Documentation

### 4.1 Home page (index.html)

Purpose: introduce the system to visitors.

Components: header, hero with classmate finder, statistics, how it works, photo gallery, events, announcements, footer.

Functionality: the finder counts graduates by department and year without showing names.

![4.1 Home page (index.html)](screenshots/home.png)

*4.1 Home page (index.html)*

### 4.2 Login (login.html)

Purpose: sign in as alumni, administrator or faculty representative.

Components: email and password fields, show password button, demo buttons.

Functionality: validates input and shows messages for wrong, pending, rejected or deactivated accounts.

![4.2 Login (login.html)](screenshots/login.png)

*4.2 Login (login.html)*

### 4.3 Registration (register.html)

Purpose: let a graduate ask for an account.

Components: personal and academic fields, password strength meter, privacy notice.

Functionality: checks all fields and saves the account as pending.

![4.3 Registration (register.html)](screenshots/register.png)

*4.3 Registration (register.html)*

Forgot password (forgot.html): a screen design only. It shows a confirmation message but sends no email.

### 4.4 Alumni dashboard

Purpose: give a graduate a summary.

Components: welcome panel, number cards, charts, latest news, my events.

Functionality: shows profile completion and missing details.

![4.4 Alumni dashboard](screenshots/alumni-dashboard.png)

*4.4 Alumni dashboard*

### 4.5 My profile and account

Purpose: let a graduate keep their details current.

Components: photo, personal, academic, professional and privacy sections; password form in My Account.

Functionality: save or cancel changes, add or remove a photo, choose whether contacts are visible, change password.

![4.5 My profile and account](screenshots/alumni-profile.png)

*4.5 My profile and account*

### 4.6 Alumni directory

Purpose: find classmates.

Components: search box, filters, card and table views, page buttons, profile pop-up.

Functionality: search by name, student ID, company or job; filter by year, department, employment and company.

![4.6 Alumni directory](screenshots/alumni-directory.png)

*4.6 Alumni directory*

Announcements (alumni): pinned and recent notices with search, category filter and a Read more pop-up.

### 4.7 Events and Coming soon

Purpose: show faculty events and let alumni register.

Components: Upcoming, Past and Calendar tabs, event cards, details pop-up and the Coming soon card.

Functionality: register and cancel, with closed and full states. The Coming soon card only informs the user; its three features are not built.

| Coming soon feature | Planned behaviour | Status |
|---|---|---|
| SMS alerts | Text message when a new event is posted | Not built |
| Email reminders | Email one day before a joined event | Not built |
| Approval notice | Email when an account is approved | Not built |

![Events page with the Coming soon card](screenshots/events-coming-soon.png)

*Events page with the Coming soon card*

### 4.8 Administrator dashboard

Purpose: show the current situation.

Components: number cards, charts, latest news, recent activity, pending alert.

Functionality: number cards open the matching list.

![4.8 Administrator dashboard](screenshots/admin-dashboard.png)

*4.8 Administrator dashboard*

### 4.9 Alumni records

Purpose: manage graduate records.

Components: search, filters, table, add and edit window.

Functionality: view, add, edit, archive, restore and delete. The faculty representative can only view.

![4.9 Alumni records](screenshots/admin-records.png)

*4.9 Alumni records*

### 4.10 Approvals

Purpose: check new registrations.

Components: Pending, Approved and Rejected tabs.

Functionality: approve, or reject with a reason.

![4.10 Approvals](screenshots/admin-approvals.png)

*4.10 Approvals*

Announcements (admin): create, preview, save as draft, publish, pin, add an image, edit and delete.

Events (admin): create, edit and delete events, set capacity and registration deadline, view participants and export them as CSV.

### 4.11 Reports

Purpose: summarise the data.

Components: date filters, number cards, charts, event registration summary.

Functionality: filter by date, print or save as PDF, export CSV.

![4.11 Reports](screenshots/admin-reports.png)

*4.11 Reports*

## 5. Component Documentation

| Component | Where it is used | Description |
|---|---|---|
| Navigation bar | Public pages | Logo, section links, Login and Register; becomes a menu button on small screens |
| Sidebar | Signed-in pages | Built by buildLayout(); marks the current page; different items per role |
| Bottom menu | Phones and tablets | Built by mobileTabs() from the first four sidebar links plus More |
| Buttons | All pages | .btn (primary), .btn-light (secondary), .btn-red (delete or reject) |
| Forms | Login, register, profile, admin | Labels above fields; validateForm() marks wrong fields |
| Tables | Directory, records, approvals | Turn into cards on phones; long lists are paginated |
| Cards | Announcements and events | Made by announcementCard() and eventCard() |
| Pop-up window | Profiles, details, editing | The HTML dialog element |
| Badges and pop-up messages | All pages | statusBadge() and toast() |
| Charts | Dashboards and reports | Simple bars made with HTML and CSS: yearChart(), progressRow() |
| Coming soon card | Alumni Events page | Card with a dashed border and a list of planned features |

## 6. Frontend Functionality

### 6.1 Features

- Registration, login, logout and role based page access.
- Profile editing with photo and privacy setting.
- Directory search, filters and pagination.
- Announcements with categories, pinning, drafts, preview and images.
- Events with calendar, registration, capacity and deadline.
- Record management, approvals, reports, CSV export and printing.

### 6.2 Form validation rules

| Field | Rule |
|---|---|
| Required fields | Cannot be empty or only spaces |
| Email | Must look like an email address |
| Phone | 09 or 07 followed by 8 digits, or +251 instead of the first 0 |
| Password | At least 8 characters; both entries must match |
| Email and student ID | Must not already be registered |
| Graduation year | 1990 up to next year |
| Event times and deadline | End after start; deadline not after the event date |

### 6.3 Important workflows

![Figure 3. Activity diagram: registration and approval](screenshots/d_act_register.png)

*Figure 3. Activity diagram: registration and approval*

![Figure 4. Activity diagram: event registration](screenshots/d_act_event.png)

*Figure 4. Activity diagram: event registration*

![Figure 5. Sequence diagram of the current login](screenshots/d_seq_now.png)

*Figure 5. Sequence diagram of the current login*

## 7. Frontend-Backend Integration

IMPORTANT: no backend or API is implemented. Everything in this section is a proposal for the next stage (the planned technology is Django with MySQL). None of these endpoints exist today.

### 7.1 Proposed API endpoints

| Method | Endpoint (proposed) | Purpose |
|---|---|---|
| POST | /api/auth/register | Create a pending account |
| POST | /api/auth/login | Sign in |
| POST | /api/auth/logout | Sign out |
| GET | /api/alumni | List and search alumni |
| GET / PUT | /api/alumni/{id} | Read or update a profile |
| PATCH | /api/alumni/{id}/approval | Approve or reject |
| DELETE | /api/alumni/{id} | Delete a record |
| GET / POST | /api/announcements | List or publish announcements |
| GET / POST | /api/events | List or create events |
| POST / DELETE | /api/events/{id}/registration | Register or cancel |
| GET | /api/reports/summary | Report figures |

### 7.2 Proposed request and response handling

Requests and responses would use JSON. Example login request and response:

```text
POST /api/auth/login
{ "email": "name@example.com", "password": "..." }

200 OK
{ "token": "...", "role": "alumni", "name": "..." }

401 Unauthorized
{ "error": "Wrong email or password." }
```

### 7.3 Proposed authentication and error handling

- The server checks passwords and stores only password hashes.
- The server checks the role on every request, using a session cookie or token.
- 400 invalid input, 401 not signed in, 403 not allowed, 404 not found, 409 already exists, 500 server error.
- The frontend would show the message next to the form and keep what the user typed.

![Figure 6. Proposed frontend-backend sequence diagram (not implemented)](screenshots/d_seq_plan.png)

*Figure 6. Proposed frontend-backend sequence diagram (not implemented)*

## 8. Responsive Design

| Screen width | What changes |
|---|---|
| Above 960 px | Full header and multi-column home page |
| 960 px and below | Header links move into a menu button |
| 860 px and below | Sidebar is hidden and a bottom menu appears |
| 640 px and below | Tables become cards and columns stack |
| 600 px and below | Smaller headings and spacing |

![Figure 7. Responsive design illustration](screenshots/d_resp.png)

*Figure 7. Responsive design illustration*

The desktop views are shown in section 4. The pictures below show tablet (768 px) and mobile (375 px) widths.

![Home page on tablet and mobile](screenshots/r_home.png)

*Home page on tablet and mobile*

![Events page on tablet and mobile](screenshots/r_events.png)

*Events page on tablet and mobile*

![Alumni records on tablet and mobile](screenshots/r_records.png)

*Alumni records on tablet and mobile*

## 9. Testing and Validation

The test cases below were run automatically in a desktop browser against the implemented pages, using sample data. Result: 26 of 26 passed. The actual results are the ones recorded by the test run.

#### Registration

| ID | Test case | Expected result | Actual result | Result |
|---|---|---|---|---|
| TC01 | Submit the empty form | Required fields are marked and nothing is saved | 8 fields marked; records stayed 8 | Pass |
| TC02 | Wrong phone number | The phone field is rejected | Phone field marked; message: Please fill the highlighted fields correctly. | Pass |
| TC03 | Passwords do not match | An error is shown and nothing is saved | Message: The two passwords do not match. | Pass |
| TC04 | Password strength | Strength text changes with the password | Password strength: weak / Password strength: strong | Pass |
| TC05 | Valid registration | A pending account is created | Test Graduate saved with state "pending" | Pass |
| TC06 | Duplicate email or student ID | Registration is refused | Message: This email or student ID is already registered. | Pass |

#### Login

| ID | Test case | Expected result | Actual result | Result |
|---|---|---|---|---|
| TC07 | Wrong password | Error message, user stays on login page | Message: Wrong email or password. | Pass |
| TC08 | Pending account | Login is blocked with a pending message | Message: Pending: your account is still waiting for admin approval. | Pass |
| TC09 | Approved alumni | Alumni dashboard opens | Opened /alumni/dashboard.html | Pass |

#### Access control

| ID | Test case | Expected result | Actual result | Result |
|---|---|---|---|---|
| TC10 | Open an admin page without signing in | Redirected to login | Opened /login.html | Pass |
| TC11 | Faculty opens Approvals | Redirected to the dashboard | Opened /admin/dashboard.html | Pass |
| TC12 | Faculty views alumni records | No Edit or Delete buttons | 0 edit/delete buttons; 6 view buttons | Pass |

#### Approvals

| ID | Test case | Expected result | Actual result | Result |
|---|---|---|---|---|
| TC13 | Approve a pending registration | State changes to approved | State is "approved" | Pass |
| TC14 | Reject with a reason | State changes to rejected and the reason is stored | Liya Solomon: Student ID not found | Pass |

#### Records

| ID | Test case | Expected result | Actual result | Result |
|---|---|---|---|---|
| TC15 | Add a record | Record appears in the list | Last record: New Graduate | Pass |
| TC16 | Search by name | Only matching records are listed | 1 records | Pass |
| TC17 | Filter and clear filters | Filter narrows the list; clearing restores it | 8 records â†’ 3 records â†’ 8 records | Pass |
| TC18 | Archive and delete | Record is archived, then removed | Archived: true; records 10 â†’ 9 | Pass |

#### Announcements

| ID | Test case | Expected result | Actual result | Result |
|---|---|---|---|---|
| TC19 | Publish and save a draft | Both are stored with the right status | Statuses: Published, Draft | Pass |

#### Events

| ID | Test case | Expected result | Actual result | Result |
|---|---|---|---|---|
| TC20 | End time before start time | Event is refused | Message: The end time must be after the start time. | Pass |
| TC21 | Alumni registers for an event | Registration is saved | Registrations 4 â†’ 5 | Pass |
| TC22 | Coming soon card | The card lists three planned features | 3 features listed | Pass |

#### Directory

| ID | Test case | Expected result | Actual result | Result |
|---|---|---|---|---|
| TC23 | Private contact details | No other person's email appears in the list | No email shown | Pass |

#### Profile

| ID | Test case | Expected result | Actual result | Result |
|---|---|---|---|---|
| TC24 | Save a change | New value is stored | City: Jinka | Pass |

#### Reports

| ID | Test case | Expected result | Actual result | Result |
|---|---|---|---|---|
| TC25 | Filter by date | Figures change with the period | Alumni 7 â†’ 3 | Pass |

#### Responsive

| ID | Test case | Expected result | Actual result | Result |
|---|---|---|---|---|
| TC26 | No sideways scrolling on 16 pages | Page width fits 360, 768 and 1280 px | All pages fit at all three widths | Pass |

Not tested: real mobile devices, other browsers such as Firefox and Safari, screen readers, and heavy use with large amounts of data.

## 10. Diagrams and Visual Documentation

| Required diagram | Where to find it |
|---|---|
| Frontend architecture diagram | Figure 1 |
| UI wireframes / page layouts | Figure 2 |
| User activity diagrams | Figures 3 and 4 |
| Frontend-backend sequence diagram | Figure 6 (proposed); Figure 5 shows the current system |
| Responsive design illustrations | Figure 7 and the screenshots in section 8 |

## 11. Conclusion and Limitations

### 11.1 Completed work

All public, alumni and administrator pages are implemented with a consistent, responsive design. Registration, approval, profiles, directory, announcements, events and reports work in the browser with sample data, and a Coming soon card presents planned features.

### 11.2 Limitations

- No backend or database: each browser has its own copy of the data.
- Login is a demonstration; passwords are stored in the browser and are not secure.
- No email or SMS is sent.
- The faculty representative can see alumni contact details in the records; the team should decide whether this is wanted.
- Names, figures and footer contact details are sample data.

### 11.3 Possible improvements

- Build the backend and database and connect the proposed API.
- Add real authentication and password reset.
- Build the SMS and email notifications.
- Test on real devices and more browsers, and improve accessibility.
