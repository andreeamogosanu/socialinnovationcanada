import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';

type Mode = 'signin' | 'signup' | 'forgot' | 'update';

export default function Auth() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);

  // If the user arrives from a password-recovery email, show the "set new password" form.
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes('type=recovery') || window.location.search.includes('type=recovery')) {
      setMode('update');
    }
  }, []);

  useEffect(() => {
    if (user && mode !== 'update') navigate('/', { replace: true });
  }, [user, mode, navigate]);

  const handleGoogle = async () => {
    setLoading(true);
    const { error } = await lovable.auth.signInWithOAuth('google', {
      redirect_uri: `${window.location.origin}/auth`,
    });
    if (error) {
      toast.error(error.message || 'Google sign-in failed');
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: { display_name: displayName || email.split('@')[0] },
          },
        });
        if (error) throw error;
        toast.success('Account created! You are now signed in.');
        navigate('/', { replace: true });
      } else if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success('Welcome back!');
        navigate('/', { replace: true });
      } else if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth`,
        });
        if (error) throw error;
        toast.success('Check your inbox for a password reset link.');
        setMode('signin');
      } else {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        toast.success('Password updated.');
        navigate('/', { replace: true });
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Authentication failed';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const title =
    mode === 'signin' ? 'Sign in'
    : mode === 'signup' ? 'Create account'
    : mode === 'forgot' ? 'Reset password'
    : 'Set a new password';

  const subtitle =
    mode === 'signin' ? 'Sign in to suggest organizations and edits.'
    : mode === 'signup' ? 'Join the community to contribute to the ecosystem map.'
    : mode === 'forgot' ? 'We will email you a link to reset your password.'
    : 'Choose a new password for your account.';

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <Link to="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
          ← Back to ecosystem
        </Link>
        <div className="mt-4 glass-panel p-6">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <h1 className="text-sm font-semibold tracking-tight">{title}</h1>
          </div>
          <p className="text-xs text-muted-foreground mb-5">{subtitle}</p>

          {(mode === 'signin' || mode === 'signup') && (
            <>
              <Button
                type="button"
                variant="outline"
                className="w-full gap-2"
                disabled={loading}
                onClick={handleGoogle}
              >
                <svg viewBox="0 0 48 48" className="w-4 h-4" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.6 30.2.5 24 .5 14.6.5 6.5 5.9 2.6 13.7l7.8 6.1C12.3 13.9 17.6 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-2.8-.4-4.1H24v7.8h12.9c-.3 2.2-1.7 5.4-4.8 7.6l7.4 5.7c4.4-4.1 7-10.1 7-17z" />
                  <path fill="#FBBC05" d="M10.4 28.2a14.6 14.6 0 0 1 0-8.4l-7.8-6.1a24 24 0 0 0 0 20.6l7.8-6.1z" />
                  <path fill="#34A853" d="M24 47.5c6.2 0 11.4-2 15.2-5.5l-7.4-5.7c-2 1.4-4.6 2.3-7.8 2.3-6.4 0-11.7-4.4-13.6-10.4l-7.8 6.1C6.5 42.1 14.6 47.5 24 47.5z" />
                </svg>
                Continue with Google
              </Button>
              <div className="flex items-center gap-3 my-4">
                <span className="h-px flex-1 bg-border" />
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">or</span>
                <span className="h-px flex-1 bg-border" />
              </div>
            </>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-xs">Display name</Label>
                <Input
                  id="name"
                  value={displayName}
                  onChange={e => setDisplayName(e.target.value)}
                  placeholder="Jane Doe"
                />
              </div>
            )}
            {mode !== 'update' && (
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
            )}
            {mode !== 'forgot' && (
              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-xs">
                  {mode === 'update' ? 'New password' : 'Password'}
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  minLength={8}
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                />
              </div>
            )}
            <Button type="submit" disabled={loading} className="w-full">
              {loading && <Loader2 className="animate-spin" />}
              {mode === 'signin' ? 'Sign in'
                : mode === 'signup' ? 'Create account'
                : mode === 'forgot' ? 'Send reset link'
                : 'Update password'}
            </Button>
          </form>

          {mode === 'signin' && (
            <button
              type="button"
              onClick={() => setMode('forgot')}
              className="mt-3 w-full text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Forgot your password?
            </button>
          )}

          {mode !== 'update' && (
            <button
              type="button"
              onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
              className="mt-3 w-full text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {mode === 'signin'
                ? "Don't have an account? Sign up"
                : mode === 'signup'
                  ? 'Already have an account? Sign in'
                  : '← Back to sign in'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
