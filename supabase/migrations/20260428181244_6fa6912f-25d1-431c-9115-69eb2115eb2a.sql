ALTER TYPE suggestion_kind ADD VALUE IF NOT EXISTS 'broken_link';
ALTER TYPE suggestion_kind ADD VALUE IF NOT EXISTS 'resource_link';
ALTER TYPE suggestion_kind ADD VALUE IF NOT EXISTS 'coverage_gap';
ALTER TYPE suggestion_kind ADD VALUE IF NOT EXISTS 'note';
ALTER TABLE public.suggestions ALTER COLUMN submitted_by DROP NOT NULL;