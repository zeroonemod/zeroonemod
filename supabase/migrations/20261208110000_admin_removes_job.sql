/*
# Deleting a job in the admin dashboard no longer removes it for the customer

Plain-English summary
- When the customer has an account, "Delete job" only hides the job from the admin area.
  The customer keeps the job, its files, messages and payment.
- If that customer then writes a message or uploads a file on it, the job comes back to the admin.
- Jobs without an account (guests) are still deleted permanently.

Safe to run on the live database.
*/

ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS admin_removed_at timestamptz;

CREATE OR REPLACE FUNCTION public.restore_removed_job()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  UPDATE public.jobs SET admin_removed_at = NULL WHERE id = NEW.job_id AND admin_removed_at IS NOT NULL;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.restore_removed_job() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS job_messages_restore ON public.job_messages;
CREATE TRIGGER job_messages_restore AFTER INSERT ON public.job_messages
  FOR EACH ROW WHEN (NEW.sender_role = 'customer') EXECUTE FUNCTION public.restore_removed_job();

DROP TRIGGER IF EXISTS job_files_restore ON public.job_files;
CREATE TRIGGER job_files_restore AFTER INSERT ON public.job_files
  FOR EACH ROW WHEN (NEW.kind = 'additional') EXECUTE FUNCTION public.restore_removed_job();
