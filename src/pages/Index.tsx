import { useState, useCallback, useEffect } from 'react';
import ShareMenu from '@/components/ShareMenu';
import { Search, Loader2, Plus, Sparkles, Network, Map as MapIcon } from 'lucide-react';
import EcosystemGraph from '@/components/EcosystemGraph';
import CanadaMap from '@/components/CanadaMap';
import FilterPanel from '@/components/FilterPanel';
import DetailPanel from '@/components/DetailPanel';
import UserMenu from '@/components/UserMenu';
import ContributeDialog, { type ContributionKind } from '@/components/ContributeDialog';
import GuideMeWizard from '@/components/GuideMeWizard';
import { type Actor, type SectorType, type ResourceType, type TargetAudience, type VentureStage, type Province, SECTOR_META } from '@/data/ecosystem';
import { useEcosystemData } from '@/hooks/useEcosystemData';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { toast } from 'sonner';

const ALL_SECTORS: SectorType[] = ['support', 'government', 'funders', 'enterprise', 'academia'];

export default function Index() {
  const { actors, relationships, isLoading, error } = useEcosystemData();
  const [selectedSectors, setSelectedSectors] = useState<SectorType[]>([...ALL_SECTORS]);
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [selectedActor, setSelectedActor] = useState<Actor | null>(null);
  const [search, setSearch] = useState('');
  const [selectedResources, setSelectedResources] = useState<ResourceType[]>([]);
  const [selectedAudiences, setSelectedAudiences] = useState<TargetAudience[]>([]);
  const [selectedStages, setSelectedStages] = useState<VentureStage[]>([]);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [contribKind, setContribKind] = useState<ContributionKind | undefined>(undefined);
  const [contribActorId, setContribActorId] = useState<string | null>(null);
  const [hideSunsetted, setHideSunsetted] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [highlightIds, setHighlightIds] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'graph' | 'map'>('graph');

  const openContribute = useCallback((kind?: ContributionKind, actorId?: string | null) => {
    setContribKind(kind);
    setContribActorId(actorId ?? null);
    setSuggestOpen(true);
  }, []);

  const handleSuggest = useCallback(() => {
    openContribute();
  }, [openContribute]);

  const toggleResource = useCallback((r: ResourceType) => {
    setSelectedResources(prev => prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r]);
  }, []);

  const toggleAudience = useCallback((a: TargetAudience) => {
    setSelectedAudiences(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);
  }, []);
  const toggleStage = useCallback((s: VentureStage) => {
    setSelectedStages(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  }, []);
  const toggleSector = useCallback((sector: SectorType) => {
    setSelectedSectors(prev =>
      prev.includes(sector) ? prev.filter(s => s !== sector) : [...prev, sector]
    );
  }, []);

  const handleNodeClick = useCallback((actor: Actor | null) => {
    setSelectedActor(actor);
  }, []);

  // Deep link: ?actor=<id> opens that organization
  useEffect(() => {
    if (!actors.length) return;
    const id = new URLSearchParams(window.location.search).get('actor');
    if (!id) return;
    const match = actors.find(a => a.id === id);
    if (match) setSelectedActor(match);
  }, [actors]);

  const filteredSearch = search
    ? actors.filter(a => a.name.toLowerCase().includes(search.toLowerCase()))
    : [];

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="animate-spin" size={20} />
          <span className="text-sm">Loading ecosystem data...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background">
        <p className="text-destructive text-sm">Failed to load data. Please refresh.</p>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      {/* Header */}
      <header className="shrink-0 flex items-center justify-between px-5 py-3 border-b border-border bg-card/60 backdrop-blur-sm z-10">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <h1 className="text-sm font-semibold tracking-tight">
            Map of the Canadian Social Innovation Ecosystem
          </h1>
          <span className="font-mono text-[10px] text-muted-foreground ml-1">
            {actors.length} actors
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-56 sm:w-64">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search actors..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-secondary text-sm text-foreground pl-8 pr-3 py-1.5 rounded outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
            />
            {search && filteredSearch.length > 0 && (
              <div className="absolute top-full mt-1 left-0 right-0 glass-panel p-1 max-h-48 overflow-y-auto z-50">
                {filteredSearch.map(a => (
                  <button
                    key={a.id}
                    onClick={() => { setSelectedActor(a); setSearch(''); }}
                    className="w-full text-left flex items-center gap-2 px-2.5 py-1.5 text-xs rounded hover:bg-secondary transition-colors"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full sector-dot-${a.sector}`} />
                    <span className="text-foreground">{a.name}</span>
                    <span className="ml-auto text-muted-foreground font-mono text-[10px]">{a.province}</span>
                  </button>
                ))}
              </div>
            )}
            {search && filteredSearch.length === 0 && (
              <div className="absolute top-full mt-1 left-0 right-0 glass-panel p-3 z-50 space-y-2">
                <p className="text-xs text-muted-foreground">No matches for "{search}".</p>
                <button
                  onClick={() => { openContribute('new_actor'); setSearch(''); }}
                  className="w-full text-left text-xs text-primary hover:underline inline-flex items-center gap-1.5"
                >
                  <Plus size={12} /> Suggest "{search}" as a new organization
                </button>
                <button
                  onClick={() => { openContribute('coverage_gap'); setSearch(''); }}
                  className="w-full text-left text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5"
                >
                  Or flag this as a coverage gap (no sign-in needed)
                </button>
              </div>
            )}
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button onClick={() => setGuideOpen(true)} size="sm" variant="outline" className="h-7 text-xs gap-1.5">
                <Sparkles size={12} /> Guide me
              </Button>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs z-[1000]">
              <p className="font-semibold">Personalized navigation for social innovators</p>
              <p className="text-muted-foreground">Find funding, networks, and resources tailored to your mission, stage, and community.</p>
            </TooltipContent>
          </Tooltip>
          <UserMenu onSuggest={handleSuggest} extra={<ShareMenu actor={selectedActor} actorCount={actors.length} />} />
        </div>
      </header>

      <ContributeDialog
        open={suggestOpen}
        onOpenChange={setSuggestOpen}
        actors={actors}
        initialKind={contribKind}
        initialActorId={contribActorId}
      />

      <GuideMeWizard
        open={guideOpen}
        onOpenChange={setGuideOpen}
        actors={actors}
        onSuggestListing={() => { setGuideOpen(false); openContribute('new_actor'); }}
        onApplyToMap={(ids, filters) => {
          setHighlightIds(new Set(ids));
          if (filters.resources.length) setSelectedResources(filters.resources);
          if (filters.audiences.length) setSelectedAudiences(filters.audiences);
          if (filters.province) setSelectedProvince(filters.province);
          if (ids.length > 0) toast.success(`Highlighted ${ids.length} matches on the map`);
        }}
      />

      {/* Main */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Filter sidebar */}
        <aside className="shrink-0 w-56 p-3 overflow-y-auto border-r border-border">
          <FilterPanel
            selectedSectors={selectedSectors}
            onToggleSector={toggleSector}
            selectedProvince={selectedProvince}
            onSelectProvince={setSelectedProvince}
            selectedResources={selectedResources}
            onToggleResource={toggleResource}
            selectedAudiences={selectedAudiences}
            onToggleAudience={toggleAudience}
            selectedStages={selectedStages}
            onToggleStage={toggleStage}
            hideSunsetted={hideSunsetted}
            onToggleHideSunsetted={() => setHideSunsetted(v => !v)}
          />
          {highlightIds.size > 0 && (
            <button
              onClick={() => setHighlightIds(new Set())}
              className="mt-3 w-full text-xs text-muted-foreground hover:text-foreground border border-border rounded px-2 py-1.5"
            >
              Clear Guide-me highlights ({highlightIds.size})
            </button>
          )}
        </aside>

        {/* Graph or Map */}
        <main className="flex-1 min-w-0 relative">
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000] flex items-center bg-card/80 backdrop-blur border border-border rounded-md p-0.5 shadow-lg">
            <button
              onClick={() => setViewMode('graph')}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-xs rounded transition-colors ${viewMode === 'graph' ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <Network size={12} /> Network
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-xs rounded transition-colors ${viewMode === 'map' ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <MapIcon size={12} /> Canada Map
            </button>
          </div>
          {viewMode === 'graph' ? (
            <EcosystemGraph
              actors={actors}
              relationships={relationships}
              selectedSectors={selectedSectors}
              selectedProvince={selectedProvince}
              selectedResources={selectedResources}
              selectedAudiences={selectedAudiences}
              selectedStages={selectedStages}
              hideSunsetted={hideSunsetted}
              highlightIds={highlightIds}
              onNodeClick={handleNodeClick}
              selectedNode={selectedActor?.id ?? null}
            />
          ) : (
            <CanadaMap
              actors={actors}
              selectedSectors={selectedSectors}
              selectedProvince={selectedProvince}
              selectedResources={selectedResources}
              selectedAudiences={selectedAudiences}
              selectedStages={selectedStages}
              hideSunsetted={hideSunsetted}
              highlightIds={highlightIds}
              onNodeClick={handleNodeClick}
              selectedNode={selectedActor?.id ?? null}
            />
          )}
        </main>

        {/* Detail panel */}
        {selectedActor && (
          <aside className="shrink-0 w-72 p-3 overflow-y-auto border-l border-border">
            <DetailPanel
              actor={selectedActor}
              relationships={relationships}
              actors={actors}
              onClose={() => setSelectedActor(null)}
              onContribute={(kind) => openContribute(kind, selectedActor.id)}
            />
          </aside>
        )}
      </div>

      {/* Footer: licences */}
      <footer className="shrink-0 flex items-center justify-center gap-2 px-5 py-1.5 border-t border-border bg-card/60 text-[10px] text-muted-foreground">
        <span>
          Map data licensed{' '}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            CC BY 4.0
          </a>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          Includes data from{' '}
          <a
            href="https://wekh.ca"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            WEKH
          </a>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          Code:{' '}
          <a
            href="https://github.com/andreeamogosanu/socialinnovationcanada"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            AGPL-3.0 on GitHub
          </a>
        </span>
      </footer>
    </div>
  );
}
