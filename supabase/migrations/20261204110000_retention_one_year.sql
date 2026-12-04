/*
# Job files are deleted automatically after one year

Plain-English summary
- File retention becomes 365 days (it was 730) and automatic deletion is switched on.
- Only the files are removed (uploads, photos, completed files). Job records, messages and payments stay.
- The daily run itself is scheduled separately (Supabase Cron calls the retention-cleanup function).

Safe to run on the live database.
*/

ALTER TABLE public.admin_settings ALTER COLUMN retention_days SET DEFAULT 365;
UPDATE public.admin_settings SET retention_days = 365, auto_delete_enabled = true WHERE id = true;
