import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
import type { Actor, Relationship } from '@/data/ecosystem';

function mapDbActorToActor(row: Tables<'actors'>): Actor {
  return {
    id: row.id,
    name: row.name,
    sector: row.sector as Actor['sector'],
    province: row.province as Actor['province'],
    city: row.city,
    description: row.description,
    url: row.url ?? undefined,
    tags: row.tags ?? [],
    founded: row.founded ?? undefined,
    status: (row.status as Actor['status']) ?? 'active',
    orgType: (row.org_type as Actor['orgType']) ?? 'organization',
    focusAreas: row.focus_areas ?? [],
    fundingType: (row.funding_types as Actor['fundingType']) ?? [],
    budgetRange: (row.budget_range as Actor['budgetRange']) ?? undefined,
    resources: (row.resources as Actor['resources']) ?? [],
    resourceLinks: (row.resource_links as Record<string, string>) ?? {},
    targetAudience: (row.target_audience as Actor['targetAudience']) ?? ['general'],
    stage: ((row as any).stage as Actor['stage']) ?? undefined,
    keyPeople: (row.key_people as Actor['keyPeople']) ?? [],
    contact: (row.contact as Actor['contact']) ?? {},
    address: row.address ?? undefined,
    latitude: row.latitude ?? undefined,
    longitude: row.longitude ?? undefined,
  };
}

function mapDbRelationship(row: Tables<'relationships'>): Relationship {
  return {
    source: row.source_id,
    target: row.target_id,
    type: row.type as Relationship['type'],
  };
}

export function useEcosystemData() {
  const actorsQuery = useQuery({
    queryKey: ['actors'],
    queryFn: async () => {
      const { data, error } = await supabase.from('actors').select('*');
      if (error) throw error;
      return (data ?? []).map(mapDbActorToActor);
    },
    staleTime: 5 * 60 * 1000,
  });

  const relationshipsQuery = useQuery({
    queryKey: ['relationships'],
    queryFn: async () => {
      const { data, error } = await supabase.from('relationships').select('*');
      if (error) throw error;
      return (data ?? []).map(mapDbRelationship);
    },
    staleTime: 5 * 60 * 1000,
  });

  return {
    actors: actorsQuery.data ?? [],
    relationships: relationshipsQuery.data ?? [],
    isLoading: actorsQuery.isLoading || relationshipsQuery.isLoading,
    error: actorsQuery.error || relationshipsQuery.error,
  };
}
