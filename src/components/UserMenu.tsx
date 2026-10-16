import { Link, useNavigate } from 'react-router-dom';
import { LogIn, LogOut, Shield, Plus, User as UserIcon } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface UserMenuProps {
  onSuggest: () => void;
  extra?: React.ReactNode;
}

export default function UserMenu({ onSuggest, extra }: UserMenuProps) {
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-1.5">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button onClick={onSuggest} size="sm" variant="secondary" className="h-7 text-xs gap-1.5">
            <Plus size={12} /> Contribute
          </Button>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs z-[1000]">
          Help keep this map current — suggest an organization, submit an edit, or report an update.
        </TooltipContent>
      </Tooltip>
      {extra}


      {!user ? (
        <Button asChild size="sm" variant="outline" className="h-7 text-xs gap-1.5">
          <Link to="/auth">
            <LogIn size={12} /> Sign in
          </Link>
        </Button>
      ) : (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" variant="outline" className="h-7 text-xs gap-1.5">
              <UserIcon size={12} />
              <span className="max-w-[120px] truncate">{user.email}</span>
              {isAdmin && <Shield size={10} className="text-primary" />}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            {isAdmin && (
              <DropdownMenuItem onClick={() => navigate('/admin')}>
                <Shield size={14} /> Admin panel
              </DropdownMenuItem>
            )}
            {isAdmin && <DropdownMenuSeparator />}
            <DropdownMenuItem onClick={signOut}>
              <LogOut size={14} /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}
