import { X, ExternalLink, MapPin, Calendar, Users, DollarSign, BookOpen, Target, AlertCircle, Pencil, LinkIcon, Network } from 'lucide-react';
import { type Actor, type Relationship, SECTOR_META, PROVINCE_LABELS, TARGET_AUDIENCE_LABELS, ORG_TYPE_LABELS } from '@/data/ecosystem';
import type { ContributionKind } from './ContributeDialog';

interface Props {
  actor: Actor;
  relationships: Relationship[];
  actors: Actor[];
  onClose: () => void;
  onContribute?: (kind: ContributionKind) => void;
}

const sectorTextClass: Record<string, string> = {
  support: 'text-sector-support',
  government: 'text-sector-government',
  funders: 'text-sector-funders',
  enterprise: 'text-sector-enterprise',
  academia: 'text-sector-academia',
};

const statusLabel: Record<string, { label: string; className: string }> = {
  active: { label: 'Active', className: 'bg-emerald-500/20 text-emerald-400' },
  inactive: { label: 'Inactive', className: 'bg-red-500/20 text-red-400' },
  evolved: { label: 'Evolved', className: 'bg-amber-500/20 text-amber-400' },
};

const resourceLabels: Record<string, string> = {
  funding: '💰 Funding',
  programs: '🎯 Programs',
  events: '📅 Events',
  reports: '📄 Reports',
  workspace: '🏢 Workspace',
  advisory: '🤝 Advisory',
  online_platform: '🌐 Platform',
  curriculum: '📚 Curriculum',
};

export default function DetailPanel({ actor, relationships, actors, onClose, onContribute }: Props) {
  const connections = relationships.filter(r => r.source === actor.id || r.target === actor.id);
  const connectedActors = connections.map(r => {
    const otherId = r.source === actor.id ? r.target : r.source;
    const other = actors.find(a => a.id === otherId);
    return { ...r, other };
  });

  return (
    <div className="glass-panel p-5 space-y-4 animate-in slide-in-from-right-4 duration-300 max-h-[80vh] overflow-y-auto">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${sectorTextClass[actor.sector]}`}>
              {SECTOR_META[actor.sector].label}
            </span>
            {actor.orgType && actor.orgType !== 'organization' && (
              <span className="font-mono text-[9px] px-1.5 py-0.5 rounded-full bg-primary/15 text-primary">
                {ORG_TYPE_LABELS[actor.orgType]}
              </span>
            )}
            {actor.status && (
              <span className={`font-mono text-[9px] px-1.5 py-0.5 rounded-full ${statusLabel[actor.status].className}`}>
                {statusLabel[actor.status].label}
              </span>
            )}
          </div>
          <h2 className="text-lg font-semibold text-foreground leading-tight">{actor.name}</h2>
        </div>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1">
          <X size={16} />
        </button>
      </div>

      <div className="flex items-center gap-3 text-muted-foreground text-xs flex-wrap">
        <span className="flex items-center gap-1">
          <MapPin size={12} />
          {actor.city}, {PROVINCE_LABELS[actor.province]}
        </span>
        {actor.founded && (
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            Est. {actor.founded}
          </span>
        )}
      </div>

      <p className="text-sm text-secondary-foreground leading-relaxed">{actor.description}</p>

      {/* Target Audience */}
      {actor.targetAudience && actor.targetAudience.length > 0 && (
        <div className="space-y-1.5">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-1">
            <Target size={10} /> Target Audience
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {actor.targetAudience.map(ta => (
              <span key={ta} className="text-[10px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground">
                {TARGET_AUDIENCE_LABELS[ta]}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Focus Areas */}
      {actor.focusAreas && actor.focusAreas.length > 0 && (
        <div className="space-y-1.5">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Focus Areas</h3>
          <div className="flex flex-wrap gap-1.5">
            {actor.focusAreas.map(area => (
              <span key={area} className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                {area}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Resources Available — linked */}
      {actor.resources && actor.resources.length > 0 && (
        <div className="space-y-1.5">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-1">
            <BookOpen size={10} /> Resources Available
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {actor.resources.map(r => {
              const link = actor.resourceLinks?.[r];
              const label = resourceLabels[r] || r;
              if (link) {
                return (
                  <a
                    key={r}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-primary hover:bg-primary/20 transition-colors inline-flex items-center gap-1"
                  >
                    {label} <ExternalLink size={8} />
                  </a>
                );
              }
              return (
                <span key={r} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                  {label}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Key People */}
      {actor.keyPeople && actor.keyPeople.length > 0 && (
        <div className="space-y-1.5">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-1">
            <Users size={10} /> Key People
          </h3>
          <div className="space-y-1">
            {actor.keyPeople.map(p => (
              <div key={p.name} className="text-xs text-secondary-foreground">
                <span className="text-foreground font-medium">{p.name}</span>
                <span className="text-muted-foreground"> — {p.role}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Funding Info */}
      {actor.fundingType && actor.fundingType.length > 0 && (
        <div className="space-y-1.5">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-1">
            <DollarSign size={10} /> Funding Model
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {actor.fundingType.map(f => (
              <span key={f} className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-sector-funders/10 text-sector-funders capitalize">
                {f.replace('_', ' ')}
              </span>
            ))}
            {actor.budgetRange && (
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                {actor.budgetRange === 'micro' ? '<$100K' : actor.budgetRange === 'small' ? '$100K–$1M' : actor.budgetRange === 'medium' ? '$1M–$10M' : '$10M+'}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Tags */}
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

      {onContribute && (
        <div className="border-t border-border pt-3 space-y-1.5">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Help improve this entry
          </h3>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => onContribute('edit_actor')}
              className="text-[10px] px-2 py-1.5 rounded bg-secondary hover:bg-secondary/70 text-secondary-foreground inline-flex items-center gap-1.5 transition-colors"
            >
              <Pencil size={10} /> Suggest edit
            </button>
            <button
              onClick={() => onContribute('broken_link')}
              className="text-[10px] px-2 py-1.5 rounded bg-secondary hover:bg-secondary/70 text-secondary-foreground inline-flex items-center gap-1.5 transition-colors"
            >
              <AlertCircle size={10} /> Report link
            </button>
            <button
              onClick={() => onContribute('resource_link')}
              className="text-[10px] px-2 py-1.5 rounded bg-secondary hover:bg-secondary/70 text-secondary-foreground inline-flex items-center gap-1.5 transition-colors"
            >
              <LinkIcon size={10} /> Add resource
            </button>
            <button
              onClick={() => onContribute('new_relationship')}
              className="text-[10px] px-2 py-1.5 rounded bg-secondary hover:bg-secondary/70 text-secondary-foreground inline-flex items-center gap-1.5 transition-colors"
            >
              <Network size={10} /> Add connection
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
