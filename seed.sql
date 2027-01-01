USE amu_fcse_alumni;

-- Roles
INSERT IGNORE INTO roles (role_id, role_name, description) VALUES
    (1, 'alumni', 'Graduate user who manages profile, searches directory, views announcements/events, and registers for events'),
    (2, 'admin', 'System administrator who verifies accounts, manages records, announcements, events, and generates reports'),
    (3, 'faculty_rep', 'Authorized faculty representative who views alumni statistics and summary reports');

-- FCSE Departments (3NF lookup)
INSERT IGNORE INTO departments (department_id, department_code, department_name) VALUES
    (1, 'SE', 'Software Engineering'),
    (2, 'CS', 'Computer Science'),
    (3, 'IT', 'Information Technology'),
    (4, 'IS', 'Information Systems');

-- Sample Users (placeholder hashes for DB testing only; Django auth handles real hashes)
INSERT IGNORE INTO users (user_id, role_id, email, password_hash, account_status) VALUES
    (1, 2, 'admin.fcse@amu.edu.et', 'demo_hash_admin', 'approved'),
    (2, 3, 'rep.fcse@amu.edu.et', 'demo_hash_rep', 'approved'),
    (3, 1, 'samuel.mengistu@amu.edu.et', 'demo_hash_samuel', 'approved'),
    (4, 1, 'liya.getachew@amu.edu.et', 'demo_hash_liya', 'approved'),
    (5, 1, 'pending.alumni@amu.edu.et', 'demo_hash_pending', 'pending');

-- Alumni Profiles (1-to-1 with users)
INSERT IGNORE INTO alumni_profiles (profile_id, user_id, full_name, phone_number, gender, address) VALUES
    (1, 3, 'Samuel Mengistu', '+251911000001', 'male', 'Arba Minch, Ethiopia'),
    (2, 4, 'Liya Getachew', '+251911000002', 'female', 'Addis Ababa, Ethiopia'),
    (3, 5, 'Metsinanat Tilahun', '+251911000003', 'female', 'Hawassa, Ethiopia');

-- Academic Records
INSERT IGNORE INTO academic_records (academic_id, profile_id, department_id, degree, graduation_year) VALUES
    (1, 1, 1, 'BSc in Software Engineering', 2026),
    (2, 2, 1, 'BSc in Software Engineering', 2026),
    (3, 3, 2, 'BSc in Computer Science', 2026);

-- Employment Records
INSERT IGNORE INTO employment_records (employment_id, profile_id, organization, job_title, employment_type, start_date, end_date) VALUES
    (1, 1, 'AMU FCSE Lab', 'Junior Backend Developer', 'full_time', '2026-09-01', NULL),
    (2, 2, 'Ethio Tech Hub', 'Software Engineer', 'full_time', '2026-10-01', NULL);

-- Announcements
INSERT IGNORE INTO announcements (announcement_id, created_by, title, content, published_at, status) VALUES
    (1, 1, 'FCSE Alumni Portal Launch', 'Welcome to the AMU-FCSE Alumni Management System.', NOW(), 'published'),
    (2, 1, 'Draft Call for Speakers', 'Internal draft before publishing.', NULL, 'draft');

-- Events
INSERT IGNORE INTO events (event_id, created_by, event_title, description, event_date, location, status) VALUES
    (1, 1, 'FCSE Homecoming 2027', 'Annual alumni meetup and networking session.', '2027-05-15 09:00:00', 'AMU Main Campus Hall', 'published');

-- Event Registrations
INSERT IGNORE INTO event_registrations (event_id, profile_id, attendance_status) VALUES
    (1, 1, 'registered'),
    (1, 2, 'attended');