
-- Enum types
CREATE TYPE public.sector_type AS ENUM ('support', 'government', 'funders', 'enterprise', 'academia');
CREATE TYPE public.org_status AS ENUM ('active', 'inactive', 'evolved');
CREATE TYPE public.resource_type AS ENUM ('funding', 'programs', 'events', 'reports', 'workspace', 'advisory', 'online_platform', 'curriculum');
CREATE TYPE public.funding_type AS ENUM ('grants', 'earned_revenue', 'hybrid', 'government', 'corporate', 'philanthropy', 'investment');
CREATE TYPE public.org_type AS ENUM ('organization', 'incubator', 'accelerator', 'conference', 'network', 'lab', 'fund', 'program');
CREATE TYPE public.target_audience AS ENUM ('general', 'women', 'black', 'indigenous', 'immigrant', 'youth', 'lgbtq', 'rural', 'francophone', 'disability');
CREATE TYPE public.relationship_type AS ENUM ('funds', 'supports', 'partners', 'governs', 'incubates');

-- Actors table
CREATE TABLE public.actors (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sector sector_type NOT NULL,
  province TEXT NOT NULL,
  city TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  url TEXT,
  tags TEXT[] NOT NULL DEFAULT '{}',
  founded INTEGER,
  status org_status NOT NULL DEFAULT 'active',
  org_type org_type NOT NULL DEFAULT 'organization',
  focus_areas TEXT[] NOT NULL DEFAULT '{}',
  funding_types funding_type[] NOT NULL DEFAULT '{}',
  budget_range TEXT,
  resources resource_type[] NOT NULL DEFAULT '{}',
  resource_links JSONB NOT NULL DEFAULT '{}',
  target_audience target_audience[] NOT NULL DEFAULT '{general}',
  key_people JSONB NOT NULL DEFAULT '[]',
  contact JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Relationships table
CREATE TABLE public.relationships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id TEXT NOT NULL REFERENCES public.actors(id) ON DELETE CASCADE,
  target_id TEXT NOT NULL REFERENCES public.actors(id) ON DELETE CASCADE,
  type relationship_type NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(source_id, target_id, type)
);

-- Enable RLS
ALTER TABLE public.actors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.relationships ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Anyone can view actors" ON public.actors FOR SELECT USING (true);
CREATE POLICY "Anyone can view relationships" ON public.relationships FOR SELECT USING (true);
