/*
# New requested service: DTC Solutions

Plain-English summary
- The submit form gets a "DTC Solutions" choice (stored as 'dtc_solutions').
- The database list of allowed services is extended; existing jobs are unchanged.

Safe to run on the live database.
*/

ALTER TABLE public.jobs DROP CONSTRAINT IF EXISTS jobs_requested_service_check;
ALTER TABLE public.jobs ADD CONSTRAINT jobs_requested_service_check CHECK (requested_service IN (
  'stage1_calibration', 'original_restoration', 'decoding', 'dtc_solutions', 'other_modification', 'not_sure'
));
