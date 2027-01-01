# AMU-FCSE Alumni Management System — Database

## Decisions Included
- **DBMS:** MySQL / MariaDB (via XAMPP `localhost:8080/phpMyAdmin` in local dev)[cite: 3, 17].
- **Normalization:** 3NF (`departments` separated as a lookup table; `academic_records` and `employment_records` linked to `alumni_profiles`)[cite: 3, 10].
- **Event Registration:** Included in v1 via `event_registrations` with `UNIQUE (event_id, profile_id)`[cite: 3, 10].
- **Security Note:** Do not store real secrets or plain-text passwords in Git; Django authentication handles password hashing[cite: 4, 5].

## Files
- `schema.sql` — Creates `amu_fcse_alumni` database, 9 tables, foreign keys, indexes, and initial roles[cite: 3, 10, 19].
- `seed.sql` — Inserts sample departments, users, profiles, academic/employment records, announcements, events, and registrations[cite: 3, 10, 19].

## How to Run (XAMPP + phpMyAdmin)
1. Open **XAMPP Control Panel** and start **MySQL**.
2. Open **phpMyAdmin** and go to the **SQL** tab.
3. Paste and run `schema.sql` (or run it inside `amu_fcse_alumni`)[cite: 3, 17].
4. Paste and run `seed.sql`.
5. Verify with `SHOW TABLES;` (expect 9 tables)[cite: 19].