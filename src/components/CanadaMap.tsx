import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { SECTOR_META, type Actor, type SectorType, type ResourceType, type TargetAudience, type VentureStage } from '@/data/ecosystem';
import { coordsFor } from '@/data/cityCoords';

interface Props {
  actors: Actor[];
  selectedSectors: SectorType[];
  selectedProvince: string | null;
  selectedResources: ResourceType[];
  selectedAudiences: TargetAudience[];
  selectedStages: VentureStage[];
  hideSunsetted: boolean;
  highlightIds?: Set<string>;
  onNodeClick: (actor: Actor | null) => void;
  selectedNode: string | null;
}

// Jitter coincident points so dots in the same city don't perfectly overlap
function jitter(lat: number, lng: number, idx: number, total: number): [number, number] {
  if (total <= 1) return [lat, lng];
  const radius = 0.15; // ~16 km
  const angle = (idx / total) * 2 * Math.PI;
  return [lat + Math.cos(angle) * radius, lng + Math.sin(angle) * radius];
}

function FlyToProvince({ province }: { province: string | null }) {
  const map = useMap();
  const centers: Record<string, [number, number, number]> = {
    ON: [50.0, -85.0, 5], QC: [52.0, -72.0, 5], BC: [54.0, -125.0, 5],
    AB: [54.0, -115.0, 5], SK: [54.0, -106.0, 5], MB: [54.0, -97.0, 5],
    NS: [45.0, -63.0, 7], NB: [46.5, -66.5, 7], NL: [53.0, -60.0, 5],
    PE: [46.4, -63.2, 8], YT: [64.0, -135.0, 5], NT: [65.0, -120.0, 4], NU: [70.0, -90.0, 4],
  };
  useEffect(() => {
    if (!province) return;
    const c = centers[province];
    if (c) map.flyTo([c[0], c[1]], c[2], { duration: 0.6 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [province, map]);
  return null;
}

export default function CanadaMap({
  actors, selectedSectors, selectedProvince, selectedResources, selectedAudiences,
  selectedStages, hideSunsetted, highlightIds, onNodeClick, selectedNode,
}: Props) {
  const filtered = useMemo(() => actors.filter(a => {
    if (!selectedSectors.includes(a.sector)) return false;
    if (selectedProvince && a.province !== selectedProvince) return false;
    if (hideSunsetted && (a.status === 'inactive' || a.status === 'evolved')) return false;
    if (selectedResources.length > 0) {
      if (!a.resources || !selectedResources.some(r => a.resources!.includes(r))) return false;
    }
    if (selectedAudiences.length > 0) {
      if (!a.targetAudience || !selectedAudiences.some(ta => a.targetAudience!.includes(ta))) return false;
    }
    if (selectedStages.length > 0) {
      if (!a.stage || !selectedStages.includes(a.stage)) return false;
    }
    return true;
  }), [actors, selectedSectors, selectedProvince, selectedResources, selectedAudiences, selectedStages, hideSunsetted]);

  // Group by city for jitter offsets; actors with a geocoded address use their real location
  const bucket = new Map<string, Actor[]>();
  filtered.forEach(a => {
    const key = `${a.city}|${a.province}`;
    if (!bucket.has(key)) bucket.set(key, []);
    bucket.get(key)!.push(a);
  });

  const hasHighlight = highlightIds && highlightIds.size > 0;

  return (
    <div className="w-full h-full" style={{ background: 'hsl(0, 55%, 4%)' }}>
      <MapContainer
        center={[58.0, -96.0]}
        zoom={4}
        minZoom={3}
        maxZoom={18}
        style={{ width: '100%', height: '100%', background: 'hsl(0, 55%, 4%)' }}
        worldCopyJump={false}
      >
        <TileLayer
          attribution='Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
          maxNativeZoom={16}
        />
        <FlyToProvince province={selectedProvince} />
        {Array.from(bucket.entries()).flatMap(([key, group]) => {
          const [baseLat, baseLng] = coordsFor(group[0].city, group[0].province);
          return group.map((a, i) => {
            const hasExact = typeof a.latitude === 'number' && typeof a.longitude === 'number';
            const [lat, lng] = hasExact ? [a.latitude!, a.longitude!] : jitter(baseLat, baseLng, i, group.length);
            const isInactive = a.status === 'inactive' || a.status === 'evolved';
            const isMatch = !!highlightIds?.has(a.id);
            const dimmed = hasHighlight && !isMatch;
            const isSelected = a.id === selectedNode;
            const color = isInactive ? 'hsl(220, 10%, 45%)' : SECTOR_META[a.sector].color;
            return (
              <CircleMarker
                key={a.id}
                center={[lat, lng]}
                radius={isSelected ? 9 : isMatch ? 7 : 5}
                pathOptions={{
                  color: isMatch ? 'hsl(45, 95%, 60%)' : color,
                  weight: isMatch || isSelected ? 2 : 1,
                  fillColor: color,
                  fillOpacity: dimmed ? 0.2 : isInactive ? 0.45 : 0.85,
                  opacity: dimmed ? 0.3 : 1,
                }}
                eventHandlers={{ click: () => onNodeClick(a) }}
              >
                <Tooltip direction="top" offset={[0, -4]} opacity={0.95}>
                  <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 11 }}>
                    {a.name}
                    {isInactive && ' ⚠'}
                    <br />
                    <span style={{ opacity: 0.7 }}>{a.address ? `${a.address}, ` : ''}{a.city}, {a.province}</span>
                  </span>
                </Tooltip>
              </CircleMarker>
            );
          });
        })}
      </MapContainer>
    </div>
  );
}
