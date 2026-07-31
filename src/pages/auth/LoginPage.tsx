import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { Logo } from '@/components/Logo';

export function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string })?.from || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) {
      setError(error);
      return;
    }
    navigate(from, { replace: true });
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-ink-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -top-20 -left-10 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl" />
        <Logo to="/" className="text-white [&_span]:text-white" />
        <div className="relative">
          <h2 className="font-display text-4xl font-bold leading-tight">Welcome back to your career journey.</h2>
          <p className="mt-4 max-w-md text-brand-100">
            Sign in to continue building skills, tracking your readiness, and unlocking opportunities tailored to you.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[['50K+', 'Students'], ['120+', 'Roadmaps'], ['85%', 'Placed']].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                <p className="font-display text-2xl font-bold">{v}</p>
                <p className="text-xs text-brand-100">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-brand-200">© {new Date().getFullYear()} CareerNova AI</p>
      </div>

      <div className="flex items-center justify-center bg-ink-50 p-6">
        <div className="w-full max-w-md">
          <div className="mb-6 lg:hidden"><Logo to="/" /></div>
          <div className="card p-8">
            <h1 className="font-display text-2xl font-bold text-ink-900">Sign in</h1>
            <p className="mt-1 text-sm text-ink-500">Welcome back. Enter your credentials to continue.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="label" htmlFor="email">Email</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                  <input id="email" type="email" required className="input pl-10"
                    value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label className="label" htmlFor="password">Password</label>
                  <Link to="/forgot-password" className="text-xs font-medium text-brand-600 hover:text-brand-700">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                  <input id="password" type={showPw ? 'text' : 'password'} required className="input px-10"
                    value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                  <button type="button" onClick={() => setShowPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600"
                    aria-label={showPw ? 'Hide password' : 'Show password'}>
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-lg bg-error-50 p-3 text-sm text-error-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Signing in…' : <>Sign in <ArrowRight className="h-4 w-4" /></>}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-ink-500">
              Don't have an account?{' '}
              <Link to="/register" className="font-semibold text-brand-600 hover:text-brand-700">Create one</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
