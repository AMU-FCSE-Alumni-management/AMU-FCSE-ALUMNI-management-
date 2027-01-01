-- AMU-FCSE Alumni Management System Database Schema
-- DBMS: MySQL 8.0+ / MariaDB (XAMPP)
-- Normalization: 3NF (Third Normal Form)

CREATE DATABASE IF NOT EXISTS amu_fcse_alumni
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE amu_fcse_alumni;

-- 1. ROLES: User roles (alumni, admin, faculty_rep)
CREATE TABLE IF NOT EXISTS roles (
    role_id INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255)
) ENGINE=InnoDB;

-- 2. USERS: Authentication and account status
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    role_id INT NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    account_status ENUM('pending', 'approved', 'rejected', 'inactive') NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_users_role
        FOREIGN KEY (role_id) REFERENCES roles(role_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 3. DEPARTMENTS: Lookup table for 3NF normalization
CREATE TABLE IF NOT EXISTS departments (
    department_id INT AUTO_INCREMENT PRIMARY KEY,
    department_code VARCHAR(20) NOT NULL UNIQUE,
    department_name VARCHAR(150) NOT NULL UNIQUE
) ENGINE=InnoDB;

-- 4. ALUMNI_PROFILES: Personal details (1-to-1 with users)
CREATE TABLE IF NOT EXISTS alumni_profiles (
    profile_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    phone_number VARCHAR(30),
    gender ENUM('male', 'female', 'other') NULL,
    address VARCHAR(255),
    CONSTRAINT fk_profiles_user
        FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. ACADEMIC_RECORDS: Education history (1-to-Many with alumni_profiles)
CREATE TABLE IF NOT EXISTS academic_records (
    academic_id INT AUTO_INCREMENT PRIMARY KEY,
    profile_id INT NOT NULL,
    department_id INT NOT NULL,
    degree VARCHAR(100) NOT NULL,
    graduation_year YEAR NOT NULL,
    CONSTRAINT fk_academic_profile
        FOREIGN KEY (profile_id) REFERENCES alumni_profiles(profile_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT fk_academic_department
        FOREIGN KEY (department_id) REFERENCES departments(department_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    INDEX idx_academic_grad_year (graduation_year),
    INDEX idx_academic_department (department_id)
) ENGINE=InnoDB;

-- 6. EMPLOYMENT_RECORDS: Work history (1-to-Many with alumni_profiles)
CREATE TABLE IF NOT EXISTS employment_records (
    employment_id INT AUTO_INCREMENT PRIMARY KEY,
    profile_id INT NOT NULL,
    organization VARCHAR(150) NOT NULL,
    job_title VARCHAR(120) NOT NULL,
    employment_type ENUM('full_time', 'part_time', 'contract', 'self_employed', 'internship') NOT NULL DEFAULT 'full_time',
    start_date DATE NOT NULL,
    end_date DATE NULL,
    CONSTRAINT fk_employment_profile
        FOREIGN KEY (profile_id) REFERENCES alumni_profiles(profile_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
) ENGINE=InnoDB;

-- 7. ANNOUNCEMENTS: News and updates published by admins
CREATE TABLE IF NOT EXISTS announcements (
    announcement_id INT AUTO_INCREMENT PRIMARY KEY,
    created_by INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    published_at TIMESTAMP NULL,
    status ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'draft',
    CONSTRAINT fk_announcements_creator
        FOREIGN KEY (created_by) REFERENCES users(user_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    INDEX idx_announcements_status (status)
) ENGINE=InnoDB;

-- 8. EVENTS: Alumni events managed by admins
CREATE TABLE IF NOT EXISTS events (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    created_by INT NOT NULL,
    event_title VARCHAR(200) NOT NULL,
    description TEXT,
    event_date DATETIME NOT NULL,
    location VARCHAR(200) NOT NULL,
    status ENUM('draft', 'published', 'cancelled', 'completed') NOT NULL DEFAULT 'draft',
    CONSTRAINT fk_events_creator
        FOREIGN KEY (created_by) REFERENCES users(user_id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,
    INDEX idx_events_status_date (status, event_date)
) ENGINE=InnoDB;

-- 9. EVENT_REGISTRATIONS: Alumni registering for events (M-to-N bridge)
CREATE TABLE IF NOT EXISTS event_registrations (
    registration_id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT NOT NULL,
    profile_id INT NOT NULL,
    registration_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    attendance_status ENUM('registered', 'attended', 'cancelled', 'absent') NOT NULL DEFAULT 'registered',
    CONSTRAINT fk_reg_event
        FOREIGN KEY (event_id) REFERENCES events(event_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT fk_reg_profile
        FOREIGN KEY (profile_id) REFERENCES alumni_profiles(profile_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT uq_event_profile UNIQUE (event_id, profile_id)
) ENGINE=InnoDB;

-- Seed initial roles (safe if re-run)
INSERT IGNORE INTO roles (role_id, role_name, description) VALUES
    (1, 'alumni', 'Graduate user who manages profile, searches directory, views announcements/events, and registers for events'),
    (2, 'admin', 'System administrator who verifies accounts, manages records, announcements, events, and generates reports'),
    (3, 'faculty_rep', 'Authorized faculty representative who views alumni statistics and summary reports');