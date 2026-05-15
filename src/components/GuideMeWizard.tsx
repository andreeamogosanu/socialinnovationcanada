import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Sparkles, Mail } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  type Actor,
  type ResourceType,
  type TargetAudience,
  type Province,
  TARGET_AUDIENCE_LABELS,
  PROVINCE_LABELS,
} from '@/data/ecosystem';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

type Stage = 'idea' | 'pilot' | 'scaling' | 'mature';
type Lang = 'en' | 'fr' | 'either';

const RESOURCE_OPTS: { id: ResourceType; label: string; help: string }[] = [
  { id: 'funding', label: '💰 Funding', help: 'Grants, loans, investment' },
  { id: 'programs', label: '📋 Programs', help: 'Incubator, accelerator, training cohorts' },
  { id: 'advisory', label: '🧭 Advisory', help: 'Mentorship, coaching, expert support' },
  { id: 'workspace', label: '🏢 Workspace', help: 'Co-working, lab space' },
  { id: 'events', label: '🎤 Events & Network', help: 'Conferences, meetups, peer community' },
  { id: 'reports', label: '📄 Research & Reports', help: 'Data, evidence, knowledge' },
  { id: 'curriculum', label: '📚 Learning', help: 'Courses, curriculum, self-paced' },
  { id: 'online_platform', label: '🌐 Online Platform', help: 'Tools, marketplaces' },
];

const STAGE_OPTS: { id: Stage; label: string; help: string }[] = [
  { id: 'idea', label: 'Idea', help: 'Exploring a concept' },
  { id: 'pilot', label: 'Pilot', help: 'Testing with real users' },
  { id: 'scaling', label: 'Scaling', help: 'Growing what works' },
  { id: 'mature', label: 'Mature', help: 'Established, optimizing' },
];

interface Answers {
  resources: ResourceType[];
  audiences: TargetAudience[];
  stage: Stage | null;
  focus: string;
  province: Province | 'any';
  language: Lang;
  joinCollective: boolean | null;
}

const EMPTY: Answers = {
  resources: [],
  audiences: [],
  stage: null,
  focus: '',
  province: 'any',
  language: 'either',
  joinCollective: null,
};

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  actors: Actor[];
  onApplyToMap: (matchIds: string[], filters: { resources: ResourceType[]; audiences: TargetAudience[]; province: Province | null }) => void;
}

const STEPS = ['Resources', 'Identity', 'Stage & Focus', 'Region & Language', 'Collective', 'Your Matches'] as const;

export default function GuideMeWizard({ open, onOpenChange, actors, onApplyToMap }: Props) {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>(EMPTY);
  const [showPathway, setShowPathway] = useState(false);
  const [signupEmail, setSignupEmail] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupSubmitting, setSignupSubmitting] = useState(false);
  const [signupDone, setSignupDone] = useState(false);

  const reset = () => { setStep(0); setA(EMPTY); setShowPathway(false); setSignupEmail(''); setSignupName(''); setSignupDone(false); };

  const matches = useMemo(() => {
    if (step < STEPS.length - 1) return [];
    const focusLower = a.focus.trim().toLowerCase();
    const scored = actors
      .filter(o => o.status !== 'inactive' && o.status !== 'evolved')
      .map(o => {
        let score = 0;
        const matched: string[] = [];
        // Resource match (heavy weight)
        if (a.resources.length > 0 && o.resources) {
          const hits = a.resources.filter(r => o.resources!.includes(r));
          score += hits.length * 4;
          if (hits.length > 0) matched.push(...hits.map(h => RESOURCE_OPTS.find(x => x.id === h)?.label.replace(/^[^\w]+/, '') ?? h));
        }
        // Audience match (heavy)
        if (a.audiences.length > 0 && o.targetAudience) {
          const hits = a.audiences.filter(t => o.targetAudience!.includes(t));
          score += hits.length * 5;
        } else if (a.audiences.length === 0 && o.targetAudience?.includes('general')) {
          score += 1;
        }
        // Province
        if (a.province !== 'any') {
          if (o.province === a.province) score += 3;
          else if (o.province === 'National') score += 2;
          else score -= 1;
        } else if (o.province === 'National') {
          score += 1;
        }
        // Focus area keyword
        if (focusLower) {
          const hay = [o.name, o.description, ...(o.focusAreas ?? []), ...o.tags].join(' ').toLowerCase();
          if (hay.includes(focusLower)) score += 4;
        }
        // Language preference (francophone audience)
        if (a.language === 'fr' && o.targetAudience?.includes('francophone')) score += 2;

        return { actor: o, score, matched };
      })
      .filter(x => x.score > 0)
      .sort((x, y) => y.score - x.score)
      .slice(0, 12);
    return scored;
  }, [step, actors, a]);

  const pathway = useMemo(() => {
    if (matches.length === 0) return [];
    const stages = [
      { label: 'Start: orient & connect', resources: ['events', 'reports', 'online_platform'] as ResourceType[] },
      { label: 'Build: get hands-on support', resources: ['programs', 'advisory', 'curriculum'] as ResourceType[] },
      { label: 'Grow: secure resources', resources: ['funding', 'workspace'] as ResourceType[] },
    ];
    return stages.map(s => ({
      label: s.label,
      orgs: matches
        .filter(m => m.actor.resources?.some(r => s.resources.includes(r)))
        .slice(0, 2)
        .map(m => m.actor),
    })).filter(s => s.orgs.length > 0);
  }, [matches]);

  const toggleResource = (r: ResourceType) =>
    setA(p => ({ ...p, resources: p.resources.includes(r) ? p.resources.filter(x => x !== r) : [...p.resources, r] }));
  const toggleAudience = (t: TargetAudience) =>
    setA(p => ({ ...p, audiences: p.audiences.includes(t) ? p.audiences.filter(x => x !== t) : [...p.audiences, t] }));

  const next = () => setStep(s => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep(s => Math.max(s - 1, 0));

  const submitCollectiveSignup = async () => {
    const email = signupEmail.trim();
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      toast.error('Please enter a valid email');
      return;
    }
    setSignupSubmitting(true);
    const { error } = await supabase.from('collective_signups').insert({
      email,
      name: signupName.trim() || null,
      province: a.province === 'any' ? null : a.province,
      focus_areas: a.focus ? [a.focus] : [],
      source: 'guide_wizard',
      notes: `Stage: ${a.stage ?? 'n/a'} | Audiences: ${a.audiences.join(', ')} | Resources: ${a.resources.join(', ')}`,
    });
    setSignupSubmitting(false);
    if (error) {
      if (error.code === '23505') {
        toast.success("You're already on the list — thanks!");
        setSignupDone(true);
      } else {
        toast.error('Could not save signup: ' + error.message);
      }
      return;
    }
    setSignupDone(true);
    toast.success('Thanks! We\'ll be in touch about ReStruct.');
  };

  const applyAndClose = () => {
    onApplyToMap(
      matches.map(m => m.actor.id),
      { resources: a.resources, audiences: a.audiences, province: a.province === 'any' ? null : a.province as Province },
    );
    onOpenChange(false);
    reset();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (!v) reset(); }}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles size={16} className="text-primary" /> Guide Me Through the Ecosystem
          </DialogTitle>
          <DialogDescription>
            Step {step + 1} of {STEPS.length} — {STEPS[step]}
          </DialogDescription>
        </DialogHeader>

        {/* Progress */}
        <div className="flex gap-1 mb-2">
          {STEPS.map((_, i) => (
            <div key={i} className={`h-1 flex-1 rounded ${i <= step ? 'bg-primary' : 'bg-secondary'}`} />
          ))}
        </div>

        {/* Step 0: Resources */}
        {step === 0 && (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">What kinds of support are you looking for? Select all that apply.</p>
            <div className="grid grid-cols-2 gap-2">
              {RESOURCE_OPTS.map(opt => {
                const sel = a.resources.includes(opt.id);
                return (
                  <button key={opt.id} onClick={() => toggleResource(opt.id)}
                    className={`text-left p-3 rounded border transition-colors ${sel ? 'border-primary bg-primary/10' : 'border-border hover:border-muted-foreground'}`}>
                    <div className="text-sm font-medium">{opt.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{opt.help}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 1: Audience identity */}
        {step === 1 && (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">Do you identify with — or primarily serve — any of these communities? (optional)</p>
            <div className="grid grid-cols-2 gap-2">
              {(Object.entries(TARGET_AUDIENCE_LABELS) as [TargetAudience, string][])
                .filter(([k]) => k !== 'general')
                .map(([k, label]) => {
                  const sel = a.audiences.includes(k);
                  return (
                    <button key={k} onClick={() => toggleAudience(k)}
                      className={`text-left px-3 py-2 rounded border text-sm transition-colors ${sel ? 'border-primary bg-primary/10' : 'border-border hover:border-muted-foreground'}`}>
                      {label}
                    </button>
                  );
                })}
            </div>
          </div>
        )}

        {/* Step 2: Stage + focus */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">What stage is your work at?</p>
              <div className="grid grid-cols-2 gap-2">
                {STAGE_OPTS.map(opt => (
                  <button key={opt.id} onClick={() => setA(p => ({ ...p, stage: opt.id }))}
                    className={`text-left p-3 rounded border transition-colors ${a.stage === opt.id ? 'border-primary bg-primary/10' : 'border-border hover:border-muted-foreground'}`}>
                    <div className="text-sm font-medium">{opt.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{opt.help}</div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Focus area or topic (e.g. climate, housing, mental health)</p>
              <Input value={a.focus} onChange={e => setA(p => ({ ...p, focus: e.target.value }))} placeholder="Enter a keyword (optional)" maxLength={80} />
            </div>
          </div>
        )}

        {/* Step 3: Region + language */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Which region matters most to you?</p>
              <select value={a.province} onChange={e => setA(p => ({ ...p, province: e.target.value as Province | 'any' }))}
                className="w-full bg-secondary text-sm rounded px-3 py-2 outline-none focus:ring-1 focus:ring-ring">
                <option value="any">Anywhere in Canada</option>
                {(Object.entries(PROVINCE_LABELS) as [Province, string][]).map(([k, l]) => (
                  <option key={k} value={k}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Language preference</p>
              <div className="flex gap-2">
                {(['en', 'fr', 'either'] as Lang[]).map(l => (
                  <button key={l} onClick={() => setA(p => ({ ...p, language: l }))}
                    className={`flex-1 px-3 py-2 rounded border text-sm ${a.language === l ? 'border-primary bg-primary/10' : 'border-border'}`}>
                    {l === 'en' ? 'English' : l === 'fr' ? 'Français' : 'Either'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Collective */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="rounded border border-border p-4 bg-secondary/30">
              <h4 className="text-sm font-semibold mb-1">Join ReStruct?</h4>
              <p className="text-xs text-muted-foreground">
                ReStruct is a forming collective of Canadian social innovators sharing tools, peer support and advocacy. Want to express interest?
              </p>
            </div>
            {!signupDone ? (
              <>
                <div className="flex gap-2">
                  <Button variant={a.joinCollective === true ? 'default' : 'outline'} size="sm" onClick={() => setA(p => ({ ...p, joinCollective: true }))}>Yes, sign me up</Button>
                  <Button variant={a.joinCollective === false ? 'default' : 'outline'} size="sm" onClick={() => setA(p => ({ ...p, joinCollective: false }))}>Skip for now</Button>
                </div>
                {a.joinCollective === true && (
                  <div className="space-y-2 pt-2">
                    <Input value={signupName} onChange={e => setSignupName(e.target.value)} placeholder="Your name (optional)" maxLength={100} />
                    <Input type="email" value={signupEmail} onChange={e => setSignupEmail(e.target.value)} placeholder="you@example.com" maxLength={255} />
                    <Button onClick={submitCollectiveSignup} disabled={signupSubmitting} className="w-full gap-1.5">
                      <Mail size={14} /> {signupSubmitting ? 'Submitting…' : 'Join the list'}
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center gap-2 text-sm text-primary">
                <Check size={16} /> You're on the list. We'll be in touch.
              </div>
            )}
          </div>
        )}

        {/* Step 5: Matches */}
        {step === 5 && (
          <div className="space-y-3">
            {matches.length === 0 ? (
              <p className="text-sm text-muted-foreground">No strong matches found. Try widening your filters or use the map directly.</p>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{matches.length} best-fit organization{matches.length === 1 ? '' : 's'}.</p>
                  <button onClick={() => setShowPathway(v => !v)} className="text-xs text-primary hover:underline">
                    {showPathway ? '← Back to ranked list' : 'Show as pathway →'}
                  </button>
                </div>

                {showPathway ? (
                  <div className="space-y-3">
                    {pathway.map((s, i) => (
                      <div key={i} className="border-l-2 border-primary pl-3">
                        <div className="text-xs font-mono uppercase tracking-wider text-primary mb-1">Step {i + 1} — {s.label}</div>
                        {s.orgs.map(o => (
                          <div key={o.id} className="py-1.5">
                            <div className="text-sm font-medium">{o.name}</div>
                            <div className="text-xs text-muted-foreground">{o.description}</div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2 max-h-[40vh] overflow-y-auto">
                    {matches.map(({ actor, score, matched }) => (
                      <div key={actor.id} className="border border-border rounded p-3 hover:border-muted-foreground transition-colors">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-medium flex items-center gap-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full sector-dot-${actor.sector}`} />
                              {actor.name}
                              <span className="text-[10px] font-mono text-muted-foreground ml-auto">{actor.province}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{actor.description}</p>
                            {matched.length > 0 && (
                              <div className="text-[10px] text-primary mt-1">Matches: {matched.slice(0, 3).join(' • ')}</div>
                            )}
                          </div>
                          {actor.url && (
                            <a href={actor.url} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground shrink-0">
                              <ExternalLink size={12} />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <Button variant="ghost" size="sm" onClick={back} disabled={step === 0} className="gap-1">
            <ArrowLeft size={14} /> Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button size="sm" onClick={next} className="gap-1">Next <ArrowRight size={14} /></Button>
          ) : (
            <Button size="sm" onClick={applyAndClose} className="gap-1">
              <Check size={14} /> Highlight on map
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
