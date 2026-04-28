import { Link, useNavigate } from 'react-router-dom';
import { LogIn, LogOut, Shield, Plus, User as UserIcon } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface UserMenuProps {
  onSuggest: () => void;
}

export default function UserMenu({ onSuggest }: UserMenuProps) {
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="flex items-center gap-1.5">
        <Button onClick={onSuggest} size="sm" variant="ghost" className="h-7 text-xs gap-1.5">
          <Plus size={12} /> Contribute
        </Button>
        <Button asChild size="sm" variant="outline" className="h-7 text-xs gap-1.5">
          <Link to="/auth">
            <LogIn size={12} /> Sign in
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="sm" variant="outline" className="h-7 text-xs gap-1.5">
          <UserIcon size={12} />
          <span className="max-w-[120px] truncate">{user.email}</span>
          {isAdmin && <Shield size={10} className="text-primary" />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={onSuggest}>
          <Plus size={14} /> Contribute
        </DropdownMenuItem>
        {isAdmin && (
          <DropdownMenuItem onClick={() => navigate('/admin')}>
            <Shield size={14} /> Admin panel
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={signOut}>
          <LogOut size={14} /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
