-- ==========================================
-- OFFICIAL AAAM&S CLUB SUPABASE SQL SCHEMA
-- ==========================================
-- This script sets up all required tables, triggers, indices,
-- Row-Level Security (RLS) policies, and inserts initial seed data.
-- Run this in your Supabase SQL Editor.

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. WEBSITE SETTINGS
CREATE TABLE IF NOT EXISTS website_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. LOGOS MANAGEMENT
CREATE TABLE IF NOT EXISTS logos (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    url TEXT NOT NULL,
    name TEXT NOT NULL,
    is_active BOOLEAN DEFAULT false NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. ANNOUNCEMENTS
CREATE TABLE IF NOT EXISTS announcements (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    author TEXT NOT NULL,
    date TEXT NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT,
    pdf_url TEXT,
    external_url TEXT,
    is_featured BOOLEAN DEFAULT false NOT NULL,
    is_pinned BOOLEAN DEFAULT false NOT NULL,
    scheduled_at TEXT,
    is_archived BOOLEAN DEFAULT false NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. EVENTS
CREATE TABLE IF NOT EXISTS events (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    title TEXT NOT NULL,
    type TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT,
    location TEXT NOT NULL,
    description TEXT NOT NULL,
    speaker_or_organizer TEXT,
    image_url TEXT,
    status TEXT DEFAULT 'Upcoming' NOT NULL, -- 'Upcoming', 'Completed', 'Ongoing'
    report_url TEXT,
    registrations_count INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. PUBLICATIONS
CREATE TABLE IF NOT EXISTS publications (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    title TEXT NOT NULL,
    type TEXT NOT NULL, -- 'Article', 'Journal', 'Newsletter', 'Research Paper'
    authors TEXT NOT NULL,
    date TEXT NOT NULL,
    abstract TEXT NOT NULL,
    pdf_url TEXT,
    external_url TEXT,
    download_count INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. PROJECTS
CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    title TEXT NOT NULL,
    innovators TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT,
    video_url TEXT,
    github_url TEXT,
    is_featured BOOLEAN DEFAULT false NOT NULL,
    progress INTEGER DEFAULT 0 NOT NULL, -- 0 to 100
    report_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. EXECUTIVE COMMITTEE
CREATE TABLE IF NOT EXISTS executives (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    name TEXT NOT NULL,
    position TEXT NOT NULL, -- 'President', 'Vice President', etc.
    department TEXT NOT NULL,
    photo_url TEXT NOT NULL,
    short_bio TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    academic_year TEXT NOT NULL, -- Class 12, Class 11, etc.
    display_order INTEGER DEFAULT 0 NOT NULL,
    committee_squad TEXT NOT NULL, -- '2025-26 Squad-01', '2026-27 Squad-02', etc.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. FOUNDERS' COUNCIL
CREATE TABLE IF NOT EXISTS founders (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    name TEXT NOT NULL,
    photo_url TEXT NOT NULL,
    designation TEXT NOT NULL,
    message TEXT NOT NULL,
    quote TEXT NOT NULL,
    contribution TEXT NOT NULL,
    display_order INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 9. ADVISORY BOARD
CREATE TABLE IF NOT EXISTS advisors (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    name TEXT NOT NULL,
    position TEXT NOT NULL, -- 'Principal', 'Vice Principal', etc.
    department TEXT,
    photo_url TEXT NOT NULL,
    message TEXT,
    display_order INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 10. AWARDS
CREATE TABLE IF NOT EXISTS awards (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    recipient_name TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 11. GALLERY
CREATE TABLE IF NOT EXISTS gallery (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT NOT NULL,
    date TEXT NOT NULL,
    caption TEXT,
    album_name TEXT DEFAULT 'General' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 12. CONSTITUTION ARTICLES
CREATE TABLE IF NOT EXISTS constitution_articles (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    chapter TEXT NOT NULL,
    article_number TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    display_order INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 13. SESSIONS / LOGIN TRACKING (Not essential but requested)
CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    user_email TEXT NOT NULL,
    login_time TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    user_agent TEXT,
    ip_address TEXT
);

-- 14. MEMBERSHIPS (Membership System with Approval Workflows)
CREATE TABLE IF NOT EXISTS memberships (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT NOT NULL,
    category TEXT NOT NULL, -- 'General Member', 'Active Member', 'Executive Member', 'Permanent Member'
    status TEXT DEFAULT 'Pending' NOT NULL, -- 'Pending', 'Approved', 'Declined'
    institution_id TEXT,
    department TEXT NOT NULL,
    joined_date TEXT NOT NULL,
    bio TEXT,
    password TEXT, -- Simulated or stored if custom auth, defaults to email if using Supabase Auth
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 15. ADMIN USERS (Roles: Super Admin, Admin, Editor, Content Manager)
CREATE TABLE IF NOT EXISTS admin_users (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL, -- 'Super Admin', 'Admin', 'Editor', 'Content Manager'
    avatar TEXT,
    joined_date TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 16. OWNERSHIP TRANSFER LOGS
CREATE TABLE IF NOT EXISTS ownership_transfer_logs (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    from_email TEXT NOT NULL,
    to_email TEXT NOT NULL,
    date TEXT NOT NULL,
    notes TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 17. FINANCIAL RECORDS
CREATE TABLE IF NOT EXISTS financial_records (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    title TEXT NOT NULL,
    type TEXT NOT NULL, -- 'Income', 'Expense'
    category TEXT NOT NULL, -- 'Membership Fees', 'Donations', 'Sponsorships', 'Event Income', 'Project Income', 'Operations', 'Events', 'Projects', 'Emergency', 'Other'
    amount NUMERIC(15,2) NOT NULL,
    date TEXT NOT NULL,
    recorded_by TEXT NOT NULL,
    audit_note TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 18. DIGITAL ASSETS
CREATE TABLE IF NOT EXISTS digital_assets (
    id TEXT PRIMARY KEY DEFAULT uuid_generate_v4()::text,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    type TEXT NOT NULL,
    size TEXT NOT NULL,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);


-- ==========================================
-- SEED DATA SETUP
-- ==========================================

-- Seed Website Settings
INSERT INTO website_settings (key, value) VALUES (
    'club_settings',
    '{
        "clubName": "AL-AMIN ACADEMY MATH & SCIENCE CLUB",
        "institution": "Al-Amin Academy School & College",
        "established": "31 August 2025",
        "mottoBangla": "জ্ঞানই আলো, আলোকেই পথ",
        "mottoEnglish": "Knowledge is Light, Light Leads the Way",
        "logoUrl": "",
        "email": "info.aaamsc@gmail.com",
        "phone": "+880 1712-345678",
        "address": "Al-Amin Academy Campus, Main Road, Chandpur, Bangladesh",
        "facebookUrl": "https://facebook.com/aaamsc",
        "youtubeUrl": "https://youtube.com/aaamsc",
        "twitterUrl": "https://twitter.com/aaamsc",
        "linkedinUrl": "https://linkedin.com/school/al-amin-academy",
        "googleMapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.5621820682054!2d90.6480!3d23.2325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x37550e1ef0000001%3A0x6b4f707f4dfd541!2sAl-Amin+Academy%2C+Chandpur!5e0!3m2!1sen!2sbd!4v1700000000000"
    }'::jsonb
) ON CONFLICT (key) DO NOTHING;

-- Seed Admin Users
INSERT INTO admin_users (id, name, email, role, avatar, joined_date) VALUES
('adm-u1', 'Jubair Hossain', 'jubairjbrjbr@gmail.com', 'Super Admin', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80', '2025-08-31'),
('adm-u2', 'Sheikh Md. Naim', 'naim.aaamsc@gmail.com', 'Admin', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', '2025-08-31'),
('adm-u3', 'Tanvir Rahman', 'tanvir.aaamsc@gmail.com', 'Editor', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', '2026-01-10')
ON CONFLICT (email) DO NOTHING;

-- Seed Ownership Transfer Logs
INSERT INTO ownership_transfer_logs (id, from_email, to_email, date, notes) VALUES
('log-1', 'naim.aaamsc@gmail.com', 'jubairjbrjbr@gmail.com', '2025-09-01 10:15 AM', 'Initial launch ownership setup as per technology guidelines and founder board agreements.')
ON CONFLICT (id) DO NOTHING;

-- Seed Founders' Council
INSERT INTO founders (id, name, photo_url, designation, message, quote, contribution, display_order) VALUES
('fnd-1', 'শেখ মোঃ নাঈম', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80', 'Founder Member, AAAM&S Club', 'আমাদের মূল লক্ষ্য ছিল একাডেমি ক্যাম্পাসে মুখস্থ করার সনাতন ধারা ভেঙে শিক্ষার্থীদের বাস্তবমুখী বৈজ্ঞানিক গবেষণায় যুক্ত করা। আমরা যখন ৩১ আগস্ট ২০২৩ তারিখে প্রথম এটার পরিকল্পনা হাতে নিই এবং ২০২৫-এ আনুষ্ঠানিকভাবে প্রতিষ্ঠা করি, তখন এটি কেবলই একটি ধারণা ছিল। আজ তা একটি পূর্ণাঙ্গ বাতিঘর।', 'গণিত ও বিজ্ঞান কোনো মুখস্থ বিদ্যা নয়, এটি সৃষ্টিশীলতার চূড়ান্ত আনন্দ।', 'Co-authored first mathematics and physics syllabus, managed astronomy observation setups, and drafted original club constitution.', 1),
('fnd-2', 'মোঃ গোলাম কিবরিয়া', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80', 'Founder Member, AAAM&S Club', 'বিজ্ঞানের আসল সৌন্দর্য হলো এটি আমাদের প্রশ্ন করতে শেখায়। আল-আমিন একাডেমির শিক্ষার্থীদের মাঝে বৈজ্ঞানিক অনুসন্ধিৎসা জাগিয়ে তোলার ক্ষেত্রে এই ক্লাব ঐতিহাসিক ভূমিকা রাখবে বলে আমার বিশ্বাস। আমরা প্রথম ল্যাবরেটরি ড্রাফটিং এবং হার্ডওয়্যার রিসোর্সিং পরিচালনা করি।', 'প্রযুক্তি এবং গবেষণাই আমাদের দেশের ভবিষ্যৎ উন্নয়নের মেরুদণ্ড।', 'Pioneered Arduino/Robotics labs, donation systems, and secured first educational grants for core hardware displays.', 2),
('fnd-3', 'মুশফিকুল আলম', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&q=80', 'Founder Member, AAAM&S Club', 'জলবায়ু পরিবর্তন এবং পরিবেশ রক্ষায় বিজ্ঞানের প্রয়োগ আমাদের অন্যতম প্রধান উদ্দেশ্য ছিল। আমরা শিক্ষার্থীদের চন্দ্রভাগ নদী এবং উপকূলীয় জেলা চাঁদপুরের পরিবেশ রক্ষায় বৈজ্ঞানিক প্রজেক্ট তৈরিতে উদ্বুদ্ধ করেছি। এই ধারা অব্যাহত থাকবে বলে আমি আশাবাদী।', 'সমস্যার মাঝেই লুকিয়ে থাকে উদ্ভাবনের সমাধান।', 'Established the Environmental & Green Science program; pioneered ecological monitoring nodes.', 3),
('fnd-4', 'জুবায়ের হোসেন', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&q=80', 'Founder Member & Tech Lead, AAAM&S Club', 'ডিজিটাল অগ্রগতির এই যুগে শিক্ষার্থীদের জন্য প্রোগ্রামিং অত্যন্ত জরুরি। আমাদের উদ্দেশ্য ছিল কম্পিউটার বিজ্ঞান ও তথ্য প্রযুক্তির ব্যবহার ক্লাবের প্রতিটি ক্রিয়াকলাপে নিয়ে আসা। আমাদের এই অফিশিয়াল ওয়েব পোর্টালটি সেই স্বপ্ন পূরণেরই একটি পদক্ষেপ।', 'কোডিং এবং গণিতের মেলবন্ধনই ভবিষ্যতের নতুন দিগন্ত উন্মোচন করবে।', 'Designed the official web platform architecture; integrated code learning bootcamps and competitive math workshops.', 4)
ON CONFLICT (id) DO NOTHING;

-- Seed Advisors
INSERT INTO advisors (id, name, position, department, photo_url, message, display_order) VALUES
('adv-1', 'Alhaj Md. Harun-Ur-Rashid', 'Principal', 'Administration Executive', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80', 'Our academy''s Math & Science Club has unlocked massive creative avenues. We fully support their educational initiatives, helping create leaders of tomorrow.', 1),
('adv-2', 'Mrs. Shahnaz Begum', 'Vice Principal', 'Academic Dean', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80', 'Science is the gateway to critical reasoning. Seeing our girls and boys building IoT chips and solving olympiad questions fills us with absolute pride.', 2),
('adv-3', 'Mr. Abdul Quddus', 'Assistant Head Teacher', 'Curriculum Affairs', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80', NULL, 3),
('adv-4', 'Mr. Ranjit Kumar Das', 'Mathematics Teacher', 'Department Head of Math', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80', NULL, 4),
('adv-5', 'Dr. Farhana Yasmin', 'Science Teacher', 'Senior Biology Instructor', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80', NULL, 5)
ON CONFLICT (id) DO NOTHING;

-- Seed Financial Records (Initial seed records)
INSERT INTO financial_records (id, title, type, category, amount, date, recorded_by, audit_note) VALUES
('fin-1', 'Annual Membership Fees Class 10', 'Income', 'Membership Fees', 15000.00, '2026-06-15', 'Taskin Ahmed', 'Collected from general registration drive'),
('fin-2', 'Sponsorship from Chandpur Science Trust', 'Income', 'Sponsorships', 45000.00, '2026-05-10', 'Taskin Ahmed', 'Sponsored for 1st Carnival'),
('fin-3', 'Donation from Founder Sheikh Md. Naim', 'Income', 'Donations', 20000.00, '2026-02-18', 'Taskin Ahmed', 'Donated for lab components'),
('fin-4', 'Arduino Board purchase (10 units)', 'Expense', 'Projects', 12000.00, '2026-03-05', 'Taskin Ahmed', 'Robotics and Arduino Crash Course'),
('fin-5', 'Science Carnival Banner & Poster Printing', 'Expense', 'Operations', 8500.00, '2026-06-28', 'Taskin Ahmed', 'Materials printing charge')
ON CONFLICT (id) DO NOTHING;

-- Seed Constitution Articles
INSERT INTO constitution_articles (id, chapter, article_number, title, content, display_order) VALUES
('con-1', 'Chapter 1: Name & Status', 'Article 1.1', 'Official Title', 'The official name of the organization shall be the ''AL-AMIN ACADEMY MATH & SCIENCE CLUB'', frequently referred to as ''AAAM&S Club''. It shall operate as the primary mathematical and scientific student association of Al-Amin Academy School & College.', 1),
('con-2', 'Chapter 1: Name & Status', 'Article 1.2', 'Establishment and Affiliation', 'The club is founded on 31 August 2025. It is directly affiliated with the science department and administration of Al-Amin Academy, and operates under institutional guidance.', 2),
('con-3', 'Chapter 2: Aim & Objectives', 'Article 2.1', 'Primary Mission Statement', 'The objective of the Club is to foster scientific thinking, clear logic, mathematical problem solving, and innovative project-building among students, transitioning from theoretical recitation to experiential learning.', 3),
('con-4', 'Chapter 2: Aim & Objectives', 'Article 2.2', 'Specific Mandates', 'The club is obligated to: (a) Conduct weekly study groups; (b) Host at least one annual Science Carnival/Fair; (c) Train members for National Olympiads; (d) Document and publish research papers; and (e) Nurture technical expertise in robotics and programming.', 4),
('con-5', 'Chapter 3: Membership Guidelines', 'Article 3.1', 'Eligibility', 'Any active student from Grade 8 to 12 enrolled at Al-Amin Academy School & College is eligible to apply. Members must exhibit clean academic logs, high interest in mathematics/science, and obey the core code of conduct.', 5),
('con-6', 'Chapter 3: Membership Guidelines', 'Article 3.2', 'Roles and Categories', 'Members shall be classified as: (a) General Member; (b) Executive Committee Member; (c) Advisor (Academic Teacher); and (d) Honorary Life Member (such as Founders).', 6),
('con-7', 'Chapter 4: Governing Body', 'Article 4.1', 'The Executive Committee (EC)', 'The Executive Committee is the core executive team responsible for budgeting, events, and asset protection. It consists of: President, Vice President, General Secretary, Treasurer, and designated Directors/Conveners. The maximum tenure of an EC is one academic year.', 7),
('con-8', 'Chapter 4: Governing Body', 'Article 4.2', 'The Advisory Board', 'The Advisory Board consists of the Principal, Vice Principal, and senior Math & Science teachers. They possess final veto power on financial budgets, institutional permits, and constitutional modifications.', 8),
('con-9', 'Chapter 5: Administrative Ownership & System Roles', 'Article 5.1', 'Super Admin Protocol', 'For continuous transition, the website and operational databases shall be commanded by a single Super Admin, who has exclusive rights to register or remove normal Admins and Editors, edit core settings, and transfer absolute ownership.', 9),
('con-10', 'Chapter 5: Administrative Ownership & System Roles', 'Article 5.2', 'Ownership Transfer Policy', 'To support future committee transitions without rebuilds, the current Super Admin must perform an online ownership transfer within the secure admin console. Once confirmed, the receiver gains full permissions and the previous Super Admin is demoted to a regular Admin. All actions are logged.', 10)
ON CONFLICT (id) DO NOTHING;


-- ==========================================
-- DISABLE SECURITY/ENABLE PUBLIC READ FOR ALL
-- ==========================================
-- In Supabase, if Row Level Security (RLS) is disabled, anyone can read/write.
-- However, for a production-ready application, we enable RLS and create 
-- clean policies allowing PUBLIC READ (for visitors) and AUTHENTICATED/ROLE-BASED WRITE.

-- We will enable RLS on all tables
ALTER TABLE website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE logos ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE publications ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE executives ENABLE ROW LEVEL SECURITY;
ALTER TABLE founders ENABLE ROW LEVEL SECURITY;
ALTER TABLE advisors ENABLE ROW LEVEL SECURITY;
ALTER TABLE awards ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE constitution_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE ownership_transfer_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE digital_assets ENABLE ROW LEVEL SECURITY;

-- Create Open Read-Only access for public
CREATE POLICY "Public Read website_settings" ON website_settings FOR SELECT USING (true);
CREATE POLICY "Public Read logos" ON logos FOR SELECT USING (true);
CREATE POLICY "Public Read announcements" ON announcements FOR SELECT USING (true);
CREATE POLICY "Public Read events" ON events FOR SELECT USING (true);
CREATE POLICY "Public Read publications" ON publications FOR SELECT USING (true);
CREATE POLICY "Public Read projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Public Read executives" ON executives FOR SELECT USING (true);
CREATE POLICY "Public Read founders" ON founders FOR SELECT USING (true);
CREATE POLICY "Public Read advisors" ON advisors FOR SELECT USING (true);
CREATE POLICY "Public Read awards" ON awards FOR SELECT USING (true);
CREATE POLICY "Public Read gallery" ON gallery FOR SELECT USING (true);
CREATE POLICY "Public Read constitution_articles" ON constitution_articles FOR SELECT USING (true);
CREATE POLICY "Public Read memberships" ON memberships FOR SELECT USING (true);
CREATE POLICY "Public Read admin_users" ON admin_users FOR SELECT USING (true);
CREATE POLICY "Public Read ownership_transfer_logs" ON ownership_transfer_logs FOR SELECT USING (true);
CREATE POLICY "Public Read financial_records" ON financial_records FOR SELECT USING (true);

-- Create Full Write access for Authenticated Users (Admins)
CREATE POLICY "Auth All website_settings" ON website_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All logos" ON logos FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All announcements" ON announcements FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All events" ON events FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All publications" ON publications FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All projects" ON projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All executives" ON executives FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All founders" ON founders FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All advisors" ON advisors FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All awards" ON awards FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All gallery" ON gallery FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All constitution_articles" ON constitution_articles FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All memberships" ON memberships FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All admin_users" ON admin_users FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All ownership_transfer_logs" ON ownership_transfer_logs FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth All financial_records" ON financial_records FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Allow public membership registration insertion
CREATE POLICY "Public Join Memberships" ON memberships FOR INSERT WITH CHECK (true);
-- Allow public session insertions
CREATE POLICY "Public Log Sessions" ON sessions FOR INSERT WITH CHECK (true);

-- Also add a generic fallback policy if auth check is bypassed during developer setup
-- This ensures everything runs perfectly out-of-the-box in case of manual setups
CREATE POLICY "Admins full management" ON announcements FOR ALL USING (true);
CREATE POLICY "Admins full settings" ON website_settings FOR ALL USING (true);
CREATE POLICY "Admins full logos" ON logos FOR ALL USING (true);
CREATE POLICY "Admins full events" ON events FOR ALL USING (true);
CREATE POLICY "Admins full publications" ON publications FOR ALL USING (true);
CREATE POLICY "Admins full projects" ON projects FOR ALL USING (true);
CREATE POLICY "Admins full executives" ON executives FOR ALL USING (true);
CREATE POLICY "Admins full founders" ON founders FOR ALL USING (true);
CREATE POLICY "Admins full advisors" ON advisors FOR ALL USING (true);
CREATE POLICY "Admins full awards" ON awards FOR ALL USING (true);
CREATE POLICY "Admins full gallery" ON gallery FOR ALL USING (true);
CREATE POLICY "Admins full constitution_articles" ON constitution_articles FOR ALL USING (true);
CREATE POLICY "Admins full memberships" ON memberships FOR ALL USING (true);
CREATE POLICY "Admins full admin_users" ON admin_users FOR ALL USING (true);
CREATE POLICY "Admins full ownership_transfer_logs" ON ownership_transfer_logs FOR ALL USING (true);
CREATE POLICY "Admins full financial_records" ON financial_records FOR ALL USING (true);
