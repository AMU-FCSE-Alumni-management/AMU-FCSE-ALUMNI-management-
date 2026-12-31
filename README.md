# AMU FCSE Alumni Management System (Frontend)

Arba Minch University, Faculty of Computing & Software Engineering.
Built with HTML, CSS and JavaScript only. No framework, no installation.

**Frontend developed by Metsinanat Tilahun.**

## How to run

1. Unzip the folder.
2. Double-click `index.html` (or copy the folder into XAMPP `htdocs` and open it through Apache).
3. On the Login page, click **Alumni**, **Administrator** or **Faculty rep** to sign in with a demo account.
4. Before a presentation, click **Reset sample data** on the Login page.

## Pages

| Area | Pages |
|---|---|
| Public | Home (about, announcements, upcoming events, contact), Login, Register, Forgot Password (screen only) |
| Alumni | Dashboard, My Profile, My Account, Directory, Announcements, Events (RSVP) |
| Administrator | Dashboard, Alumni Records, Approvals, Announcements, Events, Reports |
| Faculty representative | Dashboard, Alumni Records (view only), Reports |

## Features

- Private email and phone stay hidden in the directory unless the graduate allows them.
- Account states: pending, approved, rejected (with reason), archived.
- Profile picture, biography, links, profile completion.
- Events: upcoming, past, calendar, details, RSVP, capacity and deadline.
- Announcements: categories, pinned, images, draft or published.
- Admin: search, filters, pages, archive, CSV export, report date filters, print / save as PDF.

Replace the sample faculty email and phone in the footer of `index.html` with the real ones.

## Code

| File | What it does |
|---|---|
| `js/main.js` | Sample data, saving, shared helpers, charts, home page |
| `js/auth.js` | Login, registration, logout, page protection |
| `js/alumni.js` | Alumni pages |
| `js/admin.js` | Administrator and faculty pages |
| `css/style.css` | Colors, buttons, cards, home page |
| `css/forms.css` | Forms, login and register pages |
| `css/dashboard.css` | Sidebar, tables, dashboards, phone layout |

## Limits (frontend only)

- Data is saved in the browser (`localStorage`); each computer has its own copy.
- Login and passwords are a demonstration. Real security needs a backend (planned: Django + MySQL).
- Names and figures are sample data.
- Fonts load from Google Fonts; without internet the computer's own fonts are used.

## Future features (coming soon)

Not built yet. They need a backend and are planned for the advanced version.

- SMS alerts when a new event is posted
- Email reminders before an event
- Email notice when an account is approved

## Photo credits (Wikimedia Commons, cropped on screen)

| File | Author | License |
|---|---|---|
| `lake.jpg` | Rod Waddington | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) · [source](https://commons.wikimedia.org/wiki/File:Arba_Minch,_Ethiopia_(13891831063).jpg) |
| `river.jpg` | Rod Waddington | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) · [source](https://commons.wikimedia.org/wiki/File:Arba_Minch,_Ethiopia_(12563180364).jpg) |
| `zebras.jpg` | Petr Meissner | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) · [source](https://commons.wikimedia.org/wiki/File:Nechisar_(6900384603).jpg) |
| `mountain.jpg` | Bernard Gagnon | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) · [source](https://commons.wikimedia.org/wiki/File:Nechisar_National_Park_01.jpg) |

The university logo belongs to Arba Minch University.
