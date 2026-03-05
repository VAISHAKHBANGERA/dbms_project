-- ============================================================
-- PlacementPortal Database Schema
-- Based on: Student, Company, EligibilityCriteria, Application, PlacementResult
-- ============================================================

-- Drop existing tables in reverse dependency order
DROP TABLE IF EXISTS eligible_branches CASCADE;
DROP TABLE IF EXISTS placement_results CASCADE;
DROP TABLE IF EXISTS applications CASCADE;
DROP TABLE IF EXISTS eligibility_criteria CASCADE;
DROP TABLE IF EXISTS students CASCADE;
DROP TABLE IF EXISTS companies CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS salary_trends CASCADE;
DROP TABLE IF EXISTS branch_stats CASCADE;

-- ── USERS (Auth) ────────────────────────────────────────────
CREATE TABLE users (
  user_id     SERIAL PRIMARY KEY,
  email       VARCHAR(255) UNIQUE NOT NULL,
  password    VARCHAR(255) NOT NULL,
  role        VARCHAR(20) CHECK (role IN ('student', 'recruiter', 'admin')) NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── STUDENTS ────────────────────────────────────────────────
CREATE TABLE students (
  student_id  SERIAL PRIMARY KEY,
  user_id     INT REFERENCES users(user_id) ON DELETE CASCADE,
  usn         VARCHAR(20) UNIQUE NOT NULL,
  name        VARCHAR(100) NOT NULL,
  branch      VARCHAR(100) NOT NULL,
  backlogs    INT DEFAULT 0,
  sem1        FLOAT, sem2 FLOAT, sem3 FLOAT, sem4 FLOAT,
  sem5        FLOAT, sem6 FLOAT, sem7 FLOAT, sem8 FLOAT,
  -- cgpa is DERIVED from semester marks (computed column via trigger or view)
  resume_url  TEXT,
  phone       VARCHAR(15),
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Derived CGPA view
CREATE OR REPLACE VIEW student_cgpa AS
SELECT
  student_id, usn, name, branch, backlogs, resume_url, phone, user_id,
  ROUND(
    COALESCE(
      (COALESCE(sem1,0) + COALESCE(sem2,0) + COALESCE(sem3,0) + COALESCE(sem4,0) +
       COALESCE(sem5,0) + COALESCE(sem6,0) + COALESCE(sem7,0) + COALESCE(sem8,0))
      / NULLIF(
          (CASE WHEN sem1 IS NOT NULL THEN 1 ELSE 0 END +
           CASE WHEN sem2 IS NOT NULL THEN 1 ELSE 0 END +
           CASE WHEN sem3 IS NOT NULL THEN 1 ELSE 0 END +
           CASE WHEN sem4 IS NOT NULL THEN 1 ELSE 0 END +
           CASE WHEN sem5 IS NOT NULL THEN 1 ELSE 0 END +
           CASE WHEN sem6 IS NOT NULL THEN 1 ELSE 0 END +
           CASE WHEN sem7 IS NOT NULL THEN 1 ELSE 0 END +
           CASE WHEN sem8 IS NOT NULL THEN 1 ELSE 0 END), 0),
    2
  ) AS cgpa
FROM students;

-- ── COMPANIES ───────────────────────────────────────────────
CREATE TABLE companies (
  company_id    SERIAL PRIMARY KEY,
  user_id       INT REFERENCES users(user_id) ON DELETE SET NULL,
  company_name  VARCHAR(200) NOT NULL,
  job_role      VARCHAR(200),
  sector        VARCHAR(100),  -- IT, Core, Finance, Japanese, Healthcare, etc.
  -- package is DERIVED: stored as CTC offered during drive
  location      VARCHAR(100),
  is_approved   BOOLEAN DEFAULT FALSE,
  website       TEXT,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── ELIGIBILITY CRITERIA (1:1 with Company) ─────────────────
CREATE TABLE eligibility_criteria (
  criteria_id   SERIAL PRIMARY KEY,
  company_id    INT UNIQUE REFERENCES companies(company_id) ON DELETE CASCADE,
  min_cgpa      FLOAT NOT NULL DEFAULT 6.0,
  max_backlogs  INT NOT NULL DEFAULT 0,
  job_role      VARCHAR(200),
  ctc_offered   FLOAT,  -- Derived package field in LPA
  drive_date    DATE,
  registration_deadline DATE
);

-- Multivalued attribute: eligible_branch (1 criteria → many branches)
CREATE TABLE eligible_branches (
  id          SERIAL PRIMARY KEY,
  criteria_id INT REFERENCES eligibility_criteria(criteria_id) ON DELETE CASCADE,
  branch      VARCHAR(100) NOT NULL
);

-- ── APPLICATIONS (resolves N:M Student ↔ Company) ───────────
CREATE TABLE applications (
  application_id  SERIAL PRIMARY KEY,
  student_id      INT REFERENCES students(student_id) ON DELETE CASCADE,
  company_id      INT REFERENCES companies(company_id) ON DELETE CASCADE,
  application_date DATE DEFAULT CURRENT_DATE,
  status          VARCHAR(50) DEFAULT 'Applied'
                  CHECK (status IN ('Applied','Shortlisted','Test Scheduled','Interview Scheduled','Selected','Rejected','On Hold')),
  applied_role    VARCHAR(200),
  UNIQUE(student_id, company_id)
);

-- ── PLACEMENT RESULTS (1:1 with Application) ─────────────────
CREATE TABLE placement_results (
  result_id        SERIAL PRIMARY KEY,
  application_id   INT UNIQUE REFERENCES applications(application_id) ON DELETE CASCADE,
  student_id       INT REFERENCES students(student_id) ON DELETE CASCADE,
  company_id       INT REFERENCES companies(company_id) ON DELETE CASCADE,
  selection_status VARCHAR(50) CHECK (selection_status IN ('Selected','Not Selected')),
  ctc_offered      FLOAT,
  -- offer_date is DERIVED (calculated when status updated to Selected)
  offer_date       DATE GENERATED ALWAYS AS (CURRENT_DATE) STORED
);

-- ── SALARY TRENDS (Historical Data) ──────────────────────────
CREATE TABLE salary_trends (
  id          SERIAL PRIMARY KEY,
  year        VARCHAR(10) NOT NULL,
  highest_lpa FLOAT NOT NULL
);

-- ── BRANCH STATS (2024-25 Actual Data) ───────────────────────
CREATE TABLE branch_stats (
  id          SERIAL PRIMARY KEY,
  branch      VARCHAR(100) NOT NULL,
  year        VARCHAR(10) DEFAULT '2024-25',
  total_placed INT NOT NULL
);

-- ============================================================
-- SEED DATA
-- ============================================================

-- Admin user
INSERT INTO users (email, password, role) VALUES
  ('admin@placement.edu', '$2b$10$placeholder_hash', 'admin');

-- Salary Trends (real data from user)
INSERT INTO salary_trends (year, highest_lpa) VALUES
  ('2019-20', 30),
  ('2020-21', 24.78),
  ('2021-22', 52.63),
  ('2022-23', 46.54),
  ('2024',    52),
  ('2025',    59);

-- Branch-wise Placement Stats 2024-25 (real data from user)
INSERT INTO branch_stats (branch, year, total_placed) VALUES
  ('Civil Engineering', '2024-25', 23),
  ('Mechanical Engineering', '2024-25', 50),
  ('Electrical & Electronics Engg.', '2024-25', 73),
  ('Electronics & Communication Engg.', '2024-25', 24),
  ('Computer Science & Engineering', '2024-25', 221),
  ('Information Science & Engineering', '2024-25', 192),
  ('Biotechnology Engineering', '2024-25', 6),
  ('Computer & Communication', '2024-25', 63),
  ('AI & Machine Learning', '2024-25', 54),
  ('Robotics & Artificial Intelligence', '2024-25', 32),
  ('Master of Computer Applications', '2024-25', 81),
  ('M.Tech - Machine Design', '2024-25', 1),
  ('M.Tech - VLSI', '2024-25', 1),
  ('M.Tech - Computer Science', '2024-25', 3),
  ('M.Tech - Cyber Security', '2024-25', 25);
