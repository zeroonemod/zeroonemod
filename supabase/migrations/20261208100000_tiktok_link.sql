/*
# TikTok replaces Facebook in the footer

Plain-English summary
- Adds the TikTok link to Admin > Settings and starts it with the link the owner gave on 2026-12-08.
- The public footer function now returns TikTok instead of Facebook.
- The old facebook_url column stays, unused.

Safe to run on the live database.
*/

ALTER TABLE public.admin_settings ADD COLUMN IF NOT EXISTS tiktok_url text NOT NULL DEFAULT '';

ALTER TABLE public.admin_settings DROP CONSTRAINT IF EXISTS admin_settings_tiktok_url_check;
ALTER TABLE public.admin_settings ADD CONSTRAINT admin_settings_tiktok_url_check
  CHECK (tiktok_url = '' OR (tiktok_url ~ '^https://\S+$' AND length(tiktok_url) <= 300));

UPDATE public.admin_settings
   SET tiktok_url = 'https://www.tiktok.com/@zeroonemod'
 WHERE id = true AND tiktok_url = '';

GRANT UPDATE (tiktok_url) ON public.admin_settings TO authenticated;

CREATE OR REPLACE FUNCTION public.site_social_links()
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object('instagram', instagram_url, 'tiktok', tiktok_url, 'whatsapp', whatsapp_number)
  FROM public.admin_settings WHERE id = true;
$$;
