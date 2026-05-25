import { useState } from 'react';
import { MapPin, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { SECTOR_META, PROVINCE_LABELS, TARGET_AUDIENCE_LABELS, VENTURE_STAGE_LABELS, type SectorType, type Province, type ResourceType, type TargetAudience, type VentureStage } from '@/data/ecosystem';

// Rough bounding boxes for Canadian provinces/territories (lat min/max, lng min/max)
const PROVINCE_BBOX: Partial<Record<Province, [number, number, number, number]>> = {
  BC: [48.3, 60.0, -139.1, -114.0],
  AB: [49.0, 60.0, -120.0, -110.0],
  SK: [49.0, 60.0, -110.0, -101.4],
  MB: [49.0, 60.0, -102.0, -89.0],
  ON: [41.7, 56.9, -95.2, -74.3],
  QC: [44.99, 62.6, -79.8, -57.1],
  NB: [44.6, 48.1, -69.1, -63.8],
  NS: [43.4, 47.0, -66.4, -59.7],
  PE: [45.9, 47.1, -64.4, -62.0],
  NL: [46.6, 60.4, -67.8, -52.6],
  YT: [60.0, 70.0, -141.0, -123.8],
  NT: [60.0, 78.8, -136.5, -102.0],
  NU: [60.0, 83.1, -120.0, -61.0],
};
function provinceFromCoords(lat: number, lng: number): Province | null {
  for (const [p, box] of Object.entries(PROVINCE_BBOX) as [Province, [number, number, number, number]][]) {
    const [latMin, latMax, lngMin, lngMax] = box;
    if (lat >= latMin && lat <= latMax && lng >= lngMin && lng <= lngMax) return p;
  }
  return null;
}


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
  selectedStages: VentureStage[];
  onToggleStage: (stage: VentureStage) => void;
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

export default function FilterPanel({ selectedSectors, onToggleSector, selectedProvince, onSelectProvince, selectedResources, onToggleResource, selectedAudiences, onToggleAudience, selectedStages, onToggleStage, hideSunsetted, onToggleHideSunsetted }: Props) {
  const [locating, setLocating] = useState(false);
  const handleNearMe = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation not supported by this browser');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      pos => {
        setLocating(false);
        const p = provinceFromCoords(pos.coords.latitude, pos.coords.longitude);
        if (p) {
          onSelectProvince(p);
          toast.success(`Filtered to ${PROVINCE_LABELS[p] ?? p}`);
        } else {
          toast.info('Location detected but outside Canadian provinces');
        }
      },
      err => {
        setLocating(false);
        toast.error(err.message || 'Could not get your location');
      },
      { timeout: 8000, maximumAge: 300000 }
    );
  };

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
        <button
          onClick={handleNearMe}
          disabled={locating}
          className="mt-2 w-full flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-foreground border border-border rounded px-2 py-1.5 transition-colors"
        >
          {locating ? <Loader2 size={12} className="animate-spin" /> : <MapPin size={12} />}
          {locating ? 'Locating…' : 'Use my location'}
        </button>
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

      {/* Venture Stage */}
      <div className="border-t border-border pt-4">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">Stage</h3>
        <div className="space-y-1.5">
          {(Object.entries(VENTURE_STAGE_LABELS) as [VentureStage, string][]).map(([key, label]) => {
            const active = selectedStages.includes(key);
            return (
              <button
                key={key}
                onClick={() => onToggleStage(key)}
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
