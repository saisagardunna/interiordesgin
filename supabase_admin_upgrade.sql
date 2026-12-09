-- Admin panel upgrade (Dec 2026): lead tracking on inquiries.
-- Run once in the Supabase SQL editor so lead status, notes and follow-up dates
-- survive server restarts. The admin panel works without it (kept in memory + browser).
ALTER TABLE public.inquiries ADD COLUMN IF NOT EXISTS lead_status TEXT DEFAULT 'New';
ALTER TABLE public.inquiries ADD COLUMN IF NOT EXISTS admin_notes TEXT;
ALTER TABLE public.inquiries ADD COLUMN IF NOT EXISTS follow_up_date TEXT;
