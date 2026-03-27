import { useState, useCallback } from 'react';
import { Search } from 'lucide-react';
import EcosystemGraph from '@/components/EcosystemGraph';
import FilterPanel from '@/components/FilterPanel';
import DetailPanel from '@/components/DetailPanel';
import { type Actor, type SectorType, type ResourceType, type TargetAudience, actors, SECTOR_META } from '@/data/ecosystem';

const ALL_SECTORS: SectorType[] = ['support', 'government', 'funders', 'enterprise', 'academia'];

export default function Index() {
  const [selectedSectors, setSelectedSectors] = useState<SectorType[]>([...ALL_SECTORS]);
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [selectedActor, setSelectedActor] = useState<Actor | null>(null);
  const [search, setSearch] = useState('');
  const [selectedResources, setSelectedResources] = useState<ResourceType[]>([]);
  const [selectedAudiences, setSelectedAudiences] = useState<TargetAudience[]>([]);

  const toggleResource = useCallback((r: ResourceType) => {
    setSelectedResources(prev => prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r]);
  }, []);

  const toggleAudience = useCallback((a: TargetAudience) => {
    setSelectedAudiences(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);
  }, []);
  const toggleSector = useCallback((sector: SectorType) => {
    setSelectedSectors(prev =>
      prev.includes(sector) ? prev.filter(s => s !== sector) : [...prev, sector]
    );
  }, []);

  const handleNodeClick = useCallback((actor: Actor | null) => {
    setSelectedActor(actor);
  }, []);

  const filteredSearch = search
    ? actors.filter(a => a.name.toLowerCase().includes(search.toLowerCase()))
    : [];

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      {/* Header */}
      <header className="shrink-0 flex items-center justify-between px-5 py-3 border-b border-border bg-card/60 backdrop-blur-sm z-10">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <h1 className="text-sm font-semibold tracking-tight">
            Canadian Social Innovation Ecosystem
          </h1>
          <span className="font-mono text-[10px] text-muted-foreground ml-1">
            {actors.length} actors
          </span>
        </div>

        <div className="relative w-64">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search actors..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-secondary text-sm text-foreground pl-8 pr-3 py-1.5 rounded outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
          />
          {filteredSearch.length > 0 && search && (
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
        </div>
      </header>

      {/* Main */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Filter sidebar */}
        <aside className="shrink-0 w-56 p-3 overflow-y-auto border-r border-border">
          <FilterPanel
            selectedSectors={selectedSectors}
            onToggleSector={toggleSector}
            selectedProvince={selectedProvince}
            onSelectProvince={setSelectedProvince}
          />

          {/* Legend */}
          <div className="mt-5 glass-panel p-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Legend</h3>
            <div className="space-y-1">
              {(Object.entries(SECTOR_META) as [SectorType, { label: string; color: string }][]).map(([key, meta]) => (
                <div key={key} className="flex items-center gap-2 text-[11px] text-secondary-foreground">
                  <span className={`w-3 h-3 rounded-full sector-dot-${key}`} />
                  <span>{meta.label}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Graph */}
        <main className="flex-1 min-w-0">
          <EcosystemGraph
            selectedSectors={selectedSectors}
            selectedProvince={selectedProvince}
            onNodeClick={handleNodeClick}
            selectedNode={selectedActor?.id ?? null}
          />
        </main>

        {/* Detail panel */}
        {selectedActor && (
          <aside className="shrink-0 w-72 p-3 overflow-y-auto border-l border-border">
            <DetailPanel actor={selectedActor} onClose={() => setSelectedActor(null)} />
          </aside>
        )}
      </div>
    </div>
  );
}
