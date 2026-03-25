import { X, ExternalLink, MapPin } from 'lucide-react';
import { type Actor, SECTOR_META, PROVINCE_LABELS, relationships, actors } from '@/data/ecosystem';

interface Props {
  actor: Actor;
  onClose: () => void;
}

const sectorTextClass: Record<string, string> = {
  support: 'text-sector-support',
  government: 'text-sector-government',
  funders: 'text-sector-funders',
  enterprise: 'text-sector-enterprise',
  academia: 'text-sector-academia',
};

export default function DetailPanel({ actor, onClose }: Props) {
  const connections = relationships.filter(r => r.source === actor.id || r.target === actor.id);
  const connectedActors = connections.map(r => {
    const otherId = r.source === actor.id ? r.target : r.source;
    const other = actors.find(a => a.id === otherId);
    return { ...r, other };
  });

  return (
    <div className="glass-panel p-5 space-y-4 animate-in slide-in-from-right-4 duration-300">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${sectorTextClass[actor.sector]}`}>
            {SECTOR_META[actor.sector].label}
          </span>
          <h2 className="text-lg font-semibold text-foreground leading-tight">{actor.name}</h2>
        </div>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1">
          <X size={16} />
        </button>
      </div>

      <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
        <MapPin size={12} />
        <span>{actor.city}, {PROVINCE_LABELS[actor.province]}</span>
      </div>

      <p className="text-sm text-secondary-foreground leading-relaxed">{actor.description}</p>

      {actor.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {actor.tags.map(tag => (
            <span key={tag} className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
      )}

      {connectedActors.length > 0 && (
        <div className="border-t border-border pt-4 space-y-2">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Connections ({connectedActors.length})
          </h3>
          <div className="space-y-1.5">
            {connectedActors.map(({ other, type, source }) => {
              if (!other) return null;
              const direction = source === actor.id ? '→' : '←';
              return (
                <div key={other.id} className="flex items-center gap-2 text-xs text-secondary-foreground">
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 sector-dot-${other.sector}`} />
                  <span className="truncate">{other.name}</span>
                  <span className="font-mono text-muted-foreground ml-auto shrink-0">{direction} {type}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {actor.url && (
        <a
          href={actor.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
        >
          <ExternalLink size={12} /> Visit website
        </a>
      )}
    </div>
  );
}
