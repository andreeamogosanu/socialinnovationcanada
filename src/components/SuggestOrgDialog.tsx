import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import type { SectorType, Province } from '@/data/ecosystem';
import { SECTOR_META, PROVINCE_LABELS } from '@/data/ecosystem';

interface SuggestOrgDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SuggestOrgDialog({ open, onOpenChange }: SuggestOrgDialogProps) {
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [sector, setSector] = useState<SectorType>('support');
  const [province, setProvince] = useState<Province>('ON');
  const [city, setCity] = useState('');
  const [description, setDescription] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);
    try {
      const { error } = await supabase.from('suggestions').insert({
        submitted_by: user.id,
        kind: 'new_actor',
        payload: { name, url, sector, province, city, description },
        note,
      });
      if (error) throw error;
      toast.success('Suggestion submitted! An admin will review it shortly.');
      onOpenChange(false);
      setName(''); setUrl(''); setCity(''); setDescription(''); setNote('');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Submission failed';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-sm">Suggest an organization</DialogTitle>
          <DialogDescription className="text-xs">
            Help expand the ecosystem map. Admins review every suggestion before it appears.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="org-name" className="text-xs">Name *</Label>
            <Input id="org-name" value={name} onChange={e => setName(e.target.value)} required />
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
            <Label htmlFor="city" className="text-xs">City *</Label>
            <Input id="city" value={city} onChange={e => setCity(e.target.value)} required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="url" className="text-xs">Website</Label>
            <Input id="url" type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://..." />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="desc" className="text-xs">Description *</Label>
            <Textarea id="desc" value={description} onChange={e => setDescription(e.target.value)} required rows={3} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="note" className="text-xs">Note to admins</Label>
            <Textarea id="note" value={note} onChange={e => setNote(e.target.value)} rows={2} placeholder="Any context that helps verify this org" />
          </div>
          <Button type="submit" disabled={submitting} className="w-full">
            {submitting && <Loader2 className="animate-spin" />} Submit suggestion
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
