# Requirements Gathering and Scope Definition

Project: AMU-FCSE Alumni Management System (G3SE C - Groups 1 & 2)
Prepared by: Yonas Abera (NSR/1861/17)
Source: Printed Questionnaire - Faculty Rep / Staff (Arba Minch University, FCSE)

## 1. Questionnaire Summary

I handed out our questionnaire to a Faculty Rep / Staff member to understand how alumni records are handled right now and what the system actually needs.

* Role: Faculty Rep / Staff
* How records are kept now: Paper files only
* Main problem they mentioned: "Searching the document takes time, miss the file."
* Required alumni profile fields: Full Name, Student ID, Email and Phone, Department/Program, Graduation Year, Employment Status/Job Title, Company/Organization, and City/Country
* Account approval: Yes, an admin needs to verify and approve new alumni accounts before they get access
* Contact privacy: Admins and Faculty Reps should see phone and email, and each alumnus should also be able to choose if other alumni can see their contact details
* Useful search filters: Name, Graduation Year, and Department
* Announcements and events: News/announcements and online event registration (RSVP)
* Useful faculty reports: Total alumni count, alumni grouped by graduation year, and employed vs. unemployed summary

## 2. Project Scope

In Scope (Version 1):

* Login and registration for Alumni, Faculty Reps, and Admins, with admin approval for new alumni accounts
* Alumni profile pages containing all 8 required fields from the staff response
* A searchable directory that filters by Name, Graduation Year, and Department
* Privacy settings so alumni can hide or show their email and phone to other alumni
* News and announcements posted by admins, plus online event registration (RSVP)
* Basic reports showing total alumni, count by graduation year, and employment status summary

Out of Scope (Version 1):

* Native Android or iOS mobile apps
* Integrations with external job boards or recruitment sites
* Video conferencing or built-in chat
* Event attendance tracking (not requested in the questionnaire)

## 3. Functional Requirements

* FR-01: The system should let graduates register with their Full Name, Student ID, Email, Phone, Department, Graduation Year, Employment Status/Job Title, Company/Organization, City/Country, and a password.
* FR-02: New alumni accounts must be set to Pending until an Admin checks and approves them.
* FR-03: Pending or rejected accounts cannot log in to the system and should see a clear message explaining their status.
* FR-04: Approved alumni can log in, log out, and edit their own profile details.
* FR-05: Each alumnus can choose whether their email and phone number are visible to other alumni in the directory.
* FR-06: Admins and Faculty Reps can always view alumni contact details for official work, even if an alumnus hides them from other alumni.
* FR-07: Authorized users can search and filter the alumni directory by Name, Graduation Year, and Department.
* FR-08: Admins can create, edit, and delete news and announcements for users to read.
* FR-09: Admins can post alumni events, and approved alumni can register (RSVP) online.
* FR-10: The system should stop the same alumnus from registering twice for the same event.
* FR-11: Admins and Faculty Reps can view summary reports for total alumni count, alumni by graduation year, and employed vs. unemployed counts.
* FR-12: All alumni records will be saved in a MySQL database (normalized to at least 3NF) so files do not get lost and searching is fast.

## 4. Non-Functional Requirements

* NFR-01 (Passwords): Passwords must be hashed using Django's built-in hashing, never saved as plain text.
* NFR-02 (Access Control): Role-based access must keep Alumni, Faculty Reps, and Admins inside their allowed pages and actions.
* NFR-03 (Input Security): All forms should be validated on the server side to protect against SQL injection and XSS.
* NFR-04 (Search Speed): Searching the directory by Name, Graduation Year, or Department should load results quickly so staff do not waste time looking through files.
* NFR-05 (Data Integrity): Use proper keys and unique rules (like unique Email and Student ID) so records cannot be misplaced or duplicated.
* NFR-06 (Responsive Design): The pages (HTML, CSS, JavaScript) should work cleanly on both laptop and phone screens.
