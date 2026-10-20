import { Share2, Link2, Linkedin, Twitter, Mail, Smartphone, Cloud } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import type { Actor } from '@/data/ecosystem';

const SITE = 'https://socialinnovationcanada.lovable.app';
const TITLE = 'Map of the Canadian Social Innovation Ecosystem';

export default function ShareMenu({ actor, actorCount }: { actor?: Actor | null; actorCount: number }) {
  const url = actor ? `${SITE}/?actor=${encodeURIComponent(actor.id)}` : SITE;
  const blurb = actor
    ? `Discover ${actor.name} on the ${TITLE} — an open directory of ${actorCount}+ Canadian social impact organizations, funders, networks, and research institutes: ${url}`
    : `Exploring the ${TITLE} — an open directory connecting ${actorCount}+ Canadian social impact organizations, funders, networks, and research institutes: ${url}`;

  const copy = async (text: string, msg: string) => {
    try { await navigator.clipboard.writeText(text); toast.success(msg); }
    catch { toast.error('Could not copy — please copy manually'); }
  };
  const open = (href: string) => window.open(href, '_blank', 'noopener,noreferrer');
  const canNative = typeof navigator !== 'undefined' && !!navigator.share;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="sm" variant="outline" className="h-7 text-xs gap-1.5">
          <Share2 size={12} /> Share
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 z-[1000]">
        <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">
          {actor ? `Share ${actor.name}` : 'Share this map'}
        </DropdownMenuLabel>
        <DropdownMenuItem onClick={() => copy(url, 'Link copied')}><Link2 size={14} /> Copy link</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`)}>
          <Linkedin size={14} /> LinkedIn
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(actor ? `Discover ${actor.name} on the ${TITLE}` : `Exploring the ${TITLE}`)}&url=${encodeURIComponent(url)}`)}>
          <Twitter size={14} /> X / Twitter
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => open(`https://bsky.app/intent/compose?text=${encodeURIComponent(blurb)}`)}>
          <Cloud size={14} /> Bluesky
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => { window.location.href = `mailto:?subject=${encodeURIComponent(TITLE)}&body=${encodeURIComponent(blurb)}`; }}>
          <Mail size={14} /> Email
        </DropdownMenuItem>
        {canNative && (
          <DropdownMenuItem onClick={() => navigator.share({ title: TITLE, text: blurb, url }).catch(() => {})}>
            <Smartphone size={14} /> More apps…
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
