import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2, Check, X, ArrowLeft, Trash2, Pencil, RefreshCw } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { SECTOR_META, PROVINCE_LABELS, type SectorType, type Province } from '@/data/ecosystem';

interface SuggestionRow {
  id: string;
  submitted_by: string | null;
  kind: string;
  target_actor_id: string | null;
  payload: Record<string, unknown>;
  note: string | null;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

interface ActorRow {
  id: string;
  name: string;
  sector: SectorType;
  province: string;
  city: string;
  description: string;
  url: string | null;
}

export default function Admin() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [suggestions, setSuggestions] = useState<SuggestionRow[]>([]);
  const [actors, setActors] = useState<ActorRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<ActorRow | null>(null);
  const [creating, setCreating] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      navigate('/', { replace: true });
    }
  }, [authLoading, user, isAdmin, navigate]);

  const refresh = async () => {
    setLoading(true);
    setLoadError(null);
    const [s, a] = await Promise.all([
      supabase.from('suggestions').select('*').order('created_at', { ascending: false }),
      supabase.from('actors').select('id, name, sector, province, city, description, url').order('name'),
    ]);
    if (s.data) setSuggestions(s.data as SuggestionRow[]);
    if (a.data) setActors(a.data as ActorRow[]);
    if (s.error || a.error) setLoadError(s.error?.message ?? a.error?.message ?? 'Could not load the review queue');
    setLoading(false);
  };

  useEffect(() => {
    if (user && isAdmin) refresh();
  }, [user, isAdmin]);

  const approveSuggestion = async (s: SuggestionRow) => {
    if (!user || !isAdmin) return;
    try {
      if (s.kind === 'new_actor') {
        const p = s.payload as Record<string, string>;
        const id = (p.id as string) || p.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 40);
        const { error: insertErr } = await supabase.from('actors').insert({
          id,
          name: p.name,
          sector: p.sector as SectorType,
          province: p.province,
          city: p.city,
          description: p.description ?? '',
          url: p.url || null,
        });
        if (insertErr) throw insertErr;
      }
      const { error } = await supabase
        .from('suggestions')
        .update({ status: 'approved', reviewed_by: user.id, reviewed_at: new Date().toISOString() })
        .eq('id', s.id);
      if (error) throw error;
      toast.success('Suggestion approved');
      refresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Approval failed');
    }
  };

  const rejectSuggestion = async (s: SuggestionRow) => {
    if (!user || !isAdmin) return;
    const { error } = await supabase
      .from('suggestions')
      .update({ status: 'rejected', reviewed_by: user.id, reviewed_at: new Date().toISOString() })
      .eq('id', s.id);
    if (error) toast.error(error.message);
    else { toast.success('Suggestion rejected'); refresh(); }
  };

  const deleteActor = async (id: string) => {
    if (!confirm('Delete this organization permanently?')) return;
    const { error } = await supabase.from('actors').delete().eq('id', id);
    if (error) toast.error(error.message);
    else { toast.success('Organization deleted'); refresh(); }
  };

  if (authLoading || (!user || !isAdmin)) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background">
        <Loader2 className="animate-spin text-muted-foreground" size={20} />
      </div>
    );
  }

  const pending = suggestions.filter(s => s.status === 'pending');

  return (
    <div className="min-h-screen w-screen bg-background">
      <header className="border-b border-border px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} />
          </Link>
          <h1 className="text-sm font-semibold">Admin Panel</h1>
          <span className="font-mono text-[10px] text-muted-foreground">
            {pending.length} pending · {actors.length} orgs
          </span>
        </div>
        <Button size="sm" variant="outline" onClick={refresh} disabled={loading}>
          <RefreshCw size={14} /> Refresh queue
        </Button>
      </header>

      <main className="max-w-5xl mx-auto p-5">
        <Tabs defaultValue="suggestions">
          <TabsList>
            <TabsTrigger value="suggestions" className="text-xs">
              Suggestions {pending.length > 0 && <Badge variant="secondary" className="ml-1.5 h-4 text-[10px]">{pending.length}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="actors" className="text-xs">Organizations</TabsTrigger>
          </TabsList>

          <TabsContent value="suggestions" className="mt-4 space-y-2">
            {loading && <Loader2 className="animate-spin text-muted-foreground" size={16} />}
            {loadError && <p role="alert" className="text-xs text-destructive">{loadError}</p>}
            {!loading && !loadError && suggestions.length === 0 && (
              <p className="text-xs text-muted-foreground">No suggestions yet.</p>
            )}
            {suggestions.map(s => {
              const p = s.payload as Record<string, string>;
              return (
                <div key={s.id} className="glass-panel p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-[10px]">{s.kind}</Badge>
                        <Badge
                          variant={s.status === 'pending' ? 'secondary' : s.status === 'approved' ? 'default' : 'destructive'}
                          className="text-[10px]"
                        >
                          {s.status}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground font-mono">
                          {new Date(s.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm font-medium break-words">{p.name || p.label || actors.find(a => a.id === s.target_actor_id)?.name || s.kind.replaceAll('_', ' ')}</p>
                      <p className="text-xs text-muted-foreground whitespace-pre-wrap break-words">{p.description}</p>
                      <p className="text-[10px] text-muted-foreground">{s.submitted_by ? 'Signed-in contributor' : 'Guest contribution'}</p>
                      {Object.entries(s.payload).filter(([key]) => !['name', 'description', 'url'].includes(key)).map(([key, value]) => (
                        <p key={key} className="mt-1 text-xs break-words whitespace-pre-wrap">
                          <span className="text-muted-foreground">{key.replaceAll('_', ' ')}: </span>
                          {typeof value === 'string' ? actors.find(a => a.id === value)?.name ?? value : JSON.stringify(value)}
                        </p>
                      ))}
                      {p.url && /^https?:\/\//i.test(p.url) && (
                        <a href={p.url} target="_blank" rel="noreferrer" className="text-[10px] text-primary hover:underline">
                          {p.url}
                        </a>
                      )}
                      {s.note && <p className="mt-1 text-[10px] italic text-muted-foreground">Note: {s.note}</p>}
                    </div>
                    {s.status === 'pending' && (
                      <div className="flex gap-1.5 shrink-0">
                        <Button size="sm" variant="default" className="h-7 text-xs" onClick={() => approveSuggestion(s)}>
                          <Check size={12} /> Approve
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => rejectSuggestion(s)}>
                          <X size={12} /> Reject
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </TabsContent>

          <TabsContent value="actors" className="mt-4">
            <div className="flex justify-end mb-3">
              <Button size="sm" className="h-7 text-xs" onClick={() => setCreating(true)}>+ New organization</Button>
            </div>
            <div className="space-y-1.5">
              {actors.map(a => (
                <div key={a.id} className="glass-panel p-2.5 flex items-center gap-3">
                  <span className={`w-1.5 h-1.5 rounded-full sector-dot-${a.sector}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{a.name}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{a.city}, {a.province}</p>
                  </div>
                  <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => setEditing(a)}>
                    <Pencil size={12} />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-6 w-6 text-destructive" onClick={() => deleteActor(a.id)}>
                    <Trash2 size={12} />
                  </Button>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <ActorEditDialog
        actor={editing}
        open={!!editing}
        onOpenChange={(open) => !open && setEditing(null)}
        onSaved={refresh}
      />
      <ActorEditDialog
        actor={null}
        open={creating}
        onOpenChange={setCreating}
        onSaved={refresh}
        creating
      />
    </div>
  );
}

interface EditDialogProps {
  actor: ActorRow | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
  creating?: boolean;
}

function ActorEditDialog({ actor, open, onOpenChange, onSaved, creating }: EditDialogProps) {
  const [form, setForm] = useState({
    id: '', name: '', sector: 'support' as SectorType, province: 'ON' as string,
    city: '', description: '', url: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (actor) {
      setForm({
        id: actor.id, name: actor.name, sector: actor.sector,
        province: actor.province, city: actor.city,
        description: actor.description, url: actor.url ?? '',
      });
    } else if (creating && open) {
      setForm({ id: '', name: '', sector: 'support', province: 'ON', city: '', description: '', url: '' });
    }
  }, [actor, creating, open]);

  const handleSave = async () => {
    setSaving(true);
    try {
      if (creating) {
        const id = form.id || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 40);
        const { error } = await supabase.from('actors').insert({
          id, name: form.name, sector: form.sector, province: form.province,
          city: form.city, description: form.description, url: form.url || null,
        });
        if (error) throw error;
        toast.success('Organization created');
      } else if (actor) {
        const { error } = await supabase.from('actors').update({
          name: form.name, sector: form.sector, province: form.province,
          city: form.city, description: form.description, url: form.url || null,
        }).eq('id', actor.id);
        if (error) throw error;
        toast.success('Organization updated');
      }
      onOpenChange(false);
      onSaved();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-sm">{creating ? 'New organization' : 'Edit organization'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          {creating && (
            <div className="space-y-1.5">
              <Label className="text-xs">ID (slug, optional)</Label>
              <Input value={form.id} onChange={e => setForm({ ...form, id: e.target.value })} placeholder="auto-generated from name" />
            </div>
          )}
          <div className="space-y-1.5">
            <Label className="text-xs">Name</Label>
            <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs">Sector</Label>
              <Select value={form.sector} onValueChange={v => setForm({ ...form, sector: v as SectorType })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {(Object.keys(SECTOR_META) as SectorType[]).map(s => (
                    <SelectItem key={s} value={s}>{SECTOR_META[s].label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Province</Label>
              <Select value={form.province} onValueChange={v => setForm({ ...form, province: v })}>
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
            <Label className="text-xs">City</Label>
            <Input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Website</Label>
            <Input type="url" value={form.url} onChange={e => setForm({ ...form, url: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">Description</Label>
            <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} />
          </div>
          <Button onClick={handleSave} disabled={saving} className="w-full">
            {saving && <Loader2 className="animate-spin" />} Save
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
