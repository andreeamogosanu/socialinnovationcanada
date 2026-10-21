import { useEffect, useState } from 'react';
import { Loader2, Plus, Pencil, LinkIcon, Network, FileText, AlertCircle, MessageCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import type { Json } from '@/integrations/supabase/types';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import type { Actor, SectorType, Province } from '@/data/ecosystem';
import { SECTOR_META, PROVINCE_LABELS } from '@/data/ecosystem';

export type ContributionKind =
  | 'new_actor'
  | 'edit_actor'
  | 'broken_link'
  | 'new_relationship'
  | 'resource_link'
  | 'coverage_gap'
  | 'note';

interface KindMeta {
  label: string;
  description: string;
  icon: typeof Plus;
  requiresAuth: boolean;
}

const KIND_META: Record<ContributionKind, KindMeta> = {
  broken_link:      { label: 'Report a broken link',     description: 'Quick flag — no sign-in needed.',                              icon: AlertCircle,  requiresAuth: false },
  coverage_gap:     { label: 'Flag a coverage gap',      description: 'Missing community, region, or theme — no sign-in needed.',     icon: FileText,     requiresAuth: false },
  edit_actor:       { label: 'Suggest an edit',          description: 'Fix a name, description, location, or tags.',                  icon: Pencil,       requiresAuth: false  },
  new_relationship: { label: 'Suggest a connection',     description: 'Two orgs that fund, partner with, or spun out of each other.', icon: Network,      requiresAuth: false  },
  new_actor:        { label: 'Add a new organization',   description: 'Suggest an org missing from the map.',                          icon: Plus,         requiresAuth: false  },
  resource_link:    { label: 'Add a resource link',      description: 'A program, report, or application page for an existing org.',  icon: LinkIcon,     requiresAuth: false  },
  note:             { label: 'Leave a comment / note',   description: 'Lived-experience context for moderators.',                     icon: MessageCircle,requiresAuth: false  },
};

const ANON_KINDS: ContributionKind[] = ['broken_link', 'coverage_gap'];
const GUEST_EMAIL_KINDS: ContributionKind[] = ['edit_actor', 'new_relationship', 'new_actor', 'resource_link', 'note'];

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  actors: Actor[];
  /** When opened from a specific actor's detail panel, prefills target/kind. */
  initialKind?: ContributionKind;
  initialActorId?: string | null;
}

export default function ContributeDialog({ open, onOpenChange, actors, initialKind, initialActorId }: Props) {
  const { user } = useAuth();
  const [kind, setKind] = useState<ContributionKind | null>(initialKind ?? null);
  const [submitting, setSubmitting] = useState(false);

  // shared
  const [targetActorId, setTargetActorId] = useState<string>(initialActorId ?? '');
  const [note, setNote] = useState('');

  // new_actor / edit_actor
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [sector, setSector] = useState<SectorType>('support');
  const [province, setProvince] = useState<Province>('ON');
  const [city, setCity] = useState('');
  const [description, setDescription] = useState('');

  // broken_link
  const [reportedUrl, setReportedUrl] = useState('');

  // new_relationship
  const [sourceActorId, setSourceActorId] = useState('');
  const [relType, setRelType] = useState('partners_with');

  // resource_link
  const [resourceLabel, setResourceLabel] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');

  // coverage_gap
  const [gapDescription, setGapDescription] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [website2, setWebsite2] = useState(''); // honeypot

  useEffect(() => {
    if (open) {
      setKind(initialKind ?? null);
      setTargetActorId(initialActorId ?? '');
      setName(''); setUrl(''); setCity(''); setDescription(''); setNote('');
      setReportedUrl(''); setSourceActorId(''); setRelType('partners_with');
      setResourceLabel(''); setResourceUrl(''); setGapDescription(''); setContactEmail(''); setWebsite2('');
    }
  }, [open, initialKind, initialActorId]);

  // Auto-fill reported URL when broken_link + actor selected
  useEffect(() => {
    if (kind === 'broken_link' && targetActorId) {
      const a = actors.find(x => x.id === targetActorId);
      if (a?.url) setReportedUrl(a.url);
    }
  }, [kind, targetActorId, actors]);

  const buildPayload = (): { payload: Record<string, Json | undefined>; target: string | null } | null => {
    switch (kind) {
      case 'new_actor':
        if (!name || !city || !description) return null;
        return { payload: { name, url, sector, province, city, description }, target: null };
      case 'edit_actor':
        if (!targetActorId || !description) return null;
        return { payload: { name: name || undefined, url: url || undefined, description }, target: targetActorId };
      case 'broken_link':
        if (!targetActorId) return null;
        return { payload: { reported_url: reportedUrl || undefined }, target: targetActorId };
      case 'new_relationship':
        if (!sourceActorId || !targetActorId || sourceActorId === targetActorId) return null;
        return { payload: { source_id: sourceActorId, target_id: targetActorId, type: relType }, target: targetActorId };
      case 'resource_link':
        if (!targetActorId || !resourceUrl || !resourceLabel) return null;
        return { payload: { label: resourceLabel, url: resourceUrl }, target: targetActorId };
      case 'coverage_gap':
        if (!gapDescription) return null;
        return { payload: { description: gapDescription }, target: null };
      case 'note':
        if (!note) return null;
        return { payload: { note }, target: targetActorId || null };
      default:
        return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!kind || submitting) return;
    const meta = KIND_META[kind];
    if (meta.requiresAuth && !user) {
      toast.info('Please sign in for this contribution type');
      return;
    }
    if (website2) { onOpenChange(false); return; } // bot trap
    const needsEmail = !user && GUEST_EMAIL_KINDS.includes(kind);
    if (needsEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contactEmail.trim())) {
      toast.error('Please add an email so we can follow up');
      return;
    }
    const built = buildPayload();
    if (!built) {
      toast.error('Please fill in the required fields');
      return;
    }
    setSubmitting(true);
    try {
      const { error } = await supabase.from('suggestions').insert({
        kind,
        target_actor_id: built.target,
        payload: needsEmail ? { ...built.payload, contact_email: contactEmail.trim() } : built.payload,
        note: note || null,
        submitted_by: user?.id ?? null,
        status: 'pending',
      });
      if (error) throw error;
      toast.success('Thanks — your contribution is in the review queue.');
      onOpenChange(false);
    } catch (err: unknown) {
      const message = err && typeof err === 'object' && 'message' in err
        ? String(err.message) : 'Submission failed — please try again';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const ActorSelect = ({ value, onChange, label = 'Organization', exclude }: { value: string; onChange: (v: string) => void; label?: string; exclude?: string }) => (
    <div className="space-y-1.5">
      <Label className="text-xs">{label} *</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger><SelectValue placeholder="Select an organization" /></SelectTrigger>
        <SelectContent className="max-h-60">
          {actors.filter(a => a.id !== exclude).map(a => (
            <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-sm">Contribute to the map</DialogTitle>
          <DialogDescription className="text-xs">
            Help keep the ecosystem accurate. Admins review every contribution.
          </DialogDescription>
        </DialogHeader>

        {!kind ? (
          <div className="grid gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-1.5">Quick — no sign-in</p>
              <div className="grid gap-2">
                {ANON_KINDS.map(k => {
                  const meta = KIND_META[k];
                  const Icon = meta.icon;
                  return (
                    <button
                      key={k}
                      onClick={() => setKind(k)}
                      className="text-left p-3 rounded-md border border-border hover:border-primary/50 hover:bg-secondary/50 transition-colors flex items-start gap-3"
                    >
                      <Icon size={16} className="text-primary mt-0.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{meta.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{meta.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-border" />

            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-1.5">
                Suggest or update {!user && <span className="normal-case tracking-normal">— no account needed, just your email</span>}
              </p>
              <div className="grid gap-2">
                {GUEST_EMAIL_KINDS.map(k => {
                  const meta = KIND_META[k];
                  const Icon = meta.icon;
                  return (
                    <button
                      key={k}
                      onClick={() => setKind(k)}
                      className="text-left p-3 rounded-md border border-border hover:border-primary/50 hover:bg-secondary/50 transition-colors flex items-start gap-3"
                    >
                      <Icon size={16} className="text-primary mt-0.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-foreground">{meta.label}</p>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{meta.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <button
              type="button"
              onClick={() => setKind(null)}
              className="text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground font-mono"
            >
              ← Choose a different contribution
            </button>

            <div className="text-xs font-medium text-foreground">{KIND_META[kind].label}</div>

            {/* NEW ACTOR */}
            {kind === 'new_actor' && (
              <>
                <div className="rounded border border-border bg-secondary/30 p-3 text-xs text-muted-foreground space-y-1">
                  <p className="font-medium text-foreground">Want to be listed so others can find you? Here's what we look for:</p>
                  <p>• Your work challenges or changes systemic routines, resource flows, or beliefs — not just direct service.</p>
                  <p>• You operate in Canada and aim for durable, broad social impact.</p>
                  <p>• You have a public presence (website or page) others can verify.</p>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Name *</Label>
                  <Input value={name} onChange={e => setName(e.target.value)} required />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Sector *</Label>
                    <Select value={sector} onValueChange={v => setSector(v as SectorType)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {(Object.keys(SECTOR_META) as SectorType[]).map(s => (
                          <SelectItem key={s} value={s}>{SECTOR_META[s].label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Province *</Label>
                    <Select value={province} onValueChange={v => setProvince(v as Province)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {(Object.keys(PROVINCE_LABELS) as Province[]).map(p => (
                          <SelectItem key={p} value={p}>{PROVINCE_LABELS[p]}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">City *</Label>
                  <Input value={city} onChange={e => setCity(e.target.value)} required />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Website</Label>
                  <Input type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://..." />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Description *</Label>
                  <Textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} required />
                </div>
              </>
            )}

            {/* EDIT ACTOR */}
            {kind === 'edit_actor' && (
              <>
                <ActorSelect value={targetActorId} onChange={setTargetActorId} />
                <div className="space-y-1.5">
                  <Label className="text-xs">Corrected name</Label>
                  <Input value={name} onChange={e => setName(e.target.value)} placeholder="Leave blank if unchanged" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Corrected URL</Label>
                  <Input type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="Leave blank if unchanged" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">What needs to change *</Label>
                  <Textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} required placeholder="Describe what's wrong or outdated" />
                </div>
              </>
            )}

            {/* BROKEN LINK */}
            {kind === 'broken_link' && (
              <>
                <ActorSelect value={targetActorId} onChange={setTargetActorId} />
                <div className="space-y-1.5">
                  <Label className="text-xs">Broken URL</Label>
                  <Input type="url" value={reportedUrl} onChange={e => setReportedUrl(e.target.value)} placeholder="auto-filled" />
                </div>
              </>
            )}

            {/* NEW RELATIONSHIP */}
            {kind === 'new_relationship' && (
              <>
                <ActorSelect value={sourceActorId} onChange={setSourceActorId} label="From organization" exclude={targetActorId} />
                <div className="space-y-1.5">
                  <Label className="text-xs">Relationship *</Label>
                  <Select value={relType} onValueChange={setRelType}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="funds">funds</SelectItem>
                      <SelectItem value="partners_with">partners with</SelectItem>
                      <SelectItem value="spun_out_of">spun out of</SelectItem>
                      <SelectItem value="member_of">member of</SelectItem>
                      <SelectItem value="supports">supports</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <ActorSelect value={targetActorId} onChange={setTargetActorId} label="To organization" exclude={sourceActorId} />
              </>
            )}

            {/* RESOURCE LINK */}
            {kind === 'resource_link' && (
              <>
                <ActorSelect value={targetActorId} onChange={setTargetActorId} />
                <div className="space-y-1.5">
                  <Label className="text-xs">Resource label *</Label>
                  <Input value={resourceLabel} onChange={e => setResourceLabel(e.target.value)} placeholder="e.g. Application page, Annual report" required />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Resource URL *</Label>
                  <Input type="url" value={resourceUrl} onChange={e => setResourceUrl(e.target.value)} placeholder="https://..." required />
                </div>
              </>
            )}

            {/* COVERAGE GAP */}
            {kind === 'coverage_gap' && (
              <div className="space-y-1.5">
                <Label className="text-xs">Describe the gap *</Label>
                <Textarea value={gapDescription} onChange={e => setGapDescription(e.target.value)} rows={4} required placeholder="e.g. No orgs serving 2SLGBTQIA+ founders in Atlantic Canada" />
              </div>
            )}

            {/* NOTE */}
            {kind === 'note' && (
              <>
                <div className="space-y-1.5">
                  <Label className="text-xs">Related organization (optional)</Label>
                  <Select value={targetActorId || 'none'} onValueChange={v => setTargetActorId(v === 'none' ? '' : v)}>
                    <SelectTrigger><SelectValue placeholder="Optional" /></SelectTrigger>
                    <SelectContent className="max-h-60">
                      <SelectItem value="none">No specific org</SelectItem>
                      {actors.map(a => <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Your note *</Label>
                  <Textarea value={note} onChange={e => setNote(e.target.value)} rows={4} required placeholder="Share lived-experience context, corrections, or feedback" />
                </div>
              </>
            )}

            {/* OPTIONAL NOTE for non-note kinds */}
            {kind !== 'note' && kind !== 'coverage_gap' && (
              <div className="space-y-1.5">
                <Label className="text-xs">Note to admins (optional)</Label>
                <Textarea value={note} onChange={e => setNote(e.target.value)} rows={2} placeholder="Any context that helps verify this" />
              </div>
            )}

            {!user && GUEST_EMAIL_KINDS.includes(kind) && (
              <div className="space-y-1.5">
                <Label className="text-xs">Your email *</Label>
                <Input type="email" value={contactEmail} onChange={e => setContactEmail(e.target.value)} maxLength={255} required placeholder="So we can follow up — never shown publicly" />
                <p className="text-[10px] text-muted-foreground">Contributing often? Sign in to track your suggestions and skip this step.</p>
              </div>
            )}
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website2} onChange={e => setWebsite2(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" />

            <Button type="submit" disabled={submitting} className="w-full">
              {submitting && <Loader2 className="animate-spin" />} Submit contribution
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
