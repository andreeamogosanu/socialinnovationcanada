
-- Venture stage enum + column on actors
CREATE TYPE public.venture_stage AS ENUM ('idea', 'community', 'preseed', 'seed_a', 'seed_b', 'growth');

ALTER TABLE public.actors
  ADD COLUMN stage public.venture_stage NULL;

-- Seed admin role for Andreea
INSERT INTO public.user_roles (user_id, role)
VALUES ('615c9174-57d6-4374-9da8-712e73adb116', 'admin')
ON CONFLICT (user_id, role) DO NOTHING;
