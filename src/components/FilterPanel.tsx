import { SECTOR_META, PROVINCE_LABELS, TARGET_AUDIENCE_LABELS, type SectorType, type Province, type ResourceType, type TargetAudience } from '@/data/ecosystem';

const RESOURCE_LABELS: Record<ResourceType, string> = {
  funding: '💰 Funding',
  programs: '📋 Programs',
  events: '🎤 Events',
  reports: '📄 Reports',
  workspace: '🏢 Workspace',
  advisory: '🧭 Advisory',
  online_platform: '🌐 Platform',
  curriculum: '📚 Curriculum',
};

interface Props {
  selectedSectors: SectorType[];
  onToggleSector: (sector: SectorType) => void;
  selectedProvince: string | null;
  onSelectProvince: (province: string | null) => void;
  selectedResources: ResourceType[];
  onToggleResource: (resource: ResourceType) => void;
  selectedAudiences: TargetAudience[];
  onToggleAudience: (audience: TargetAudience) => void;
  hideSunsetted: boolean;
  onToggleHideSunsetted: () => void;
}

const sectorDotClass: Record<SectorType, string> = {
  support: 'sector-dot-support',
  government: 'sector-dot-government',
  funders: 'sector-dot-funders',
  enterprise: 'sector-dot-enterprise',
  academia: 'sector-dot-academia',
};

export default function FilterPanel({ selectedSectors, onToggleSector, selectedProvince, onSelectProvince, selectedResources, onToggleResource, selectedAudiences, onToggleAudience, hideSunsetted, onToggleHideSunsetted }: Props) {
  return (
    <div className="glass-panel p-4 space-y-5">
      {/* Sectors */}
      <div>
        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">Sectors</h3>
        <div className="space-y-1.5">
          {(Object.entries(SECTOR_META) as [SectorType, { label: string }][]).map(([key, meta]) => {
            const active = selectedSectors.includes(key);
            return (
              <button
                key={key}
                onClick={() => onToggleSector(key)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded text-sm transition-all ${
                  active ? 'text-foreground' : 'text-muted-foreground opacity-50 hover:opacity-75'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${sectorDotClass[key]} ${!active ? 'opacity-30' : ''}`} />
                <span className="truncate text-left">{meta.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Status */}
      <div className="border-t border-border pt-4">
        <label className="flex items-center gap-2 cursor-pointer text-xs text-muted-foreground hover:text-foreground">
          <input type="checkbox" checked={hideSunsetted} onChange={onToggleHideSunsetted} className="accent-primary" />
          Hide inactive / sunsetted
        </label>
      </div>

      {/* Geography */}
      <div className="border-t border-border pt-4">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">Geography</h3>
        <select
          value={selectedProvince ?? ''}
          onChange={e => onSelectProvince(e.target.value || null)}
          className="w-full bg-secondary text-secondary-foreground rounded px-2.5 py-1.5 text-sm border-none outline-none focus:ring-1 focus:ring-ring"
        >
          <option value="">All Provinces</option>
          {(Object.entries(PROVINCE_LABELS) as [Province, string][]).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </div>

      {/* Resources */}
      <div className="border-t border-border pt-4">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">Resources</h3>
        <div className="space-y-1.5">
          {(Object.entries(RESOURCE_LABELS) as [ResourceType, string][]).map(([key, label]) => {
            const active = selectedResources.includes(key);
            return (
              <button
                key={key}
                onClick={() => onToggleResource(key)}
                className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded text-xs transition-all ${
                  active ? 'text-foreground bg-secondary' : 'text-muted-foreground hover:text-foreground/70'
                }`}
              >
                <span className="truncate text-left">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Target Audience */}
      <div className="border-t border-border pt-4">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">Target Groups</h3>
        <div className="space-y-1.5">
          {(Object.entries(TARGET_AUDIENCE_LABELS) as [TargetAudience, string][]).map(([key, label]) => {
            const active = selectedAudiences.includes(key);
            return (
              <button
                key={key}
                onClick={() => onToggleAudience(key)}
                className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded text-xs transition-all ${
                  active ? 'text-foreground bg-secondary' : 'text-muted-foreground hover:text-foreground/70'
                }`}
              >
                <span className="truncate text-left">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
