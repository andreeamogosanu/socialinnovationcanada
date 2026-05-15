
-- 1. Freshness tracking
ALTER TABLE public.actors ADD COLUMN IF NOT EXISTS last_verified_at TIMESTAMPTZ;
ALTER TABLE public.actors ADD COLUMN IF NOT EXISTS last_url_check_status INTEGER;
ALTER TABLE public.actors ADD COLUMN IF NOT EXISTS last_url_checked_at TIMESTAMPTZ;

-- 2. Add 'evolved' to relationship type enum (for defunct→successor links)
DO $$ BEGIN
  ALTER TYPE relationship_type ADD VALUE IF NOT EXISTS 'evolved_into';
EXCEPTION WHEN others THEN NULL; END $$;

-- 3. ReStruct collective interest signups
CREATE TABLE IF NOT EXISTS public.collective_signups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  name TEXT,
  org_name TEXT,
  province TEXT,
  focus_areas TEXT[] DEFAULT '{}',
  source TEXT DEFAULT 'guide_wizard',
  notes TEXT,
  user_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS collective_signups_email_idx ON public.collective_signups(LOWER(email));

ALTER TABLE public.collective_signups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can sign up for collective"
  ON public.collective_signups FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can view signups"
  ON public.collective_signups FOR SELECT
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can manage signups"
  ON public.collective_signups FOR DELETE
  USING (has_role(auth.uid(), 'admin'::app_role));
