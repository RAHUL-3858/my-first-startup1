import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { Logo } from '@/components/Logo';

export function RegisterPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const pwStrength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();
  const strengthLabel = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'][pwStrength];
  const strengthColor = ['bg-error-500', 'bg-error-500', 'bg-warning-500', 'bg-accent-500', 'bg-success-500'][pwStrength];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    setLoading(true);
    const { error } = await signUp(form.email, form.password, form.fullName);
    setLoading(false);
    if (error) {
      setError(error);
      return;
    }
    setSuccess(true);
    setTimeout(() => navigate('/dashboard', { replace: true }), 1500);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center bg-ink-50 p-6">
        <div className="w-full max-w-md">
          <div className="mb-6 lg:hidden"><Logo to="/" /></div>
          <div className="card p-8">
            <h1 className="font-display text-2xl font-bold text-ink-900">Create your account</h1>
            <p className="mt-1 text-sm text-ink-500">Start your journey from potential to profession.</p>

            {success ? (
              <div className="mt-6 flex flex-col items-center py-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-success-500" />
                <h3 className="mt-4 font-display text-lg font-bold text-ink-900">Account created!</h3>
                <p className="mt-2 text-sm text-ink-500">Taking you to your dashboard…</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="label" htmlFor="fullName">Full name</label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                    <input id="fullName" type="text" required className="input pl-10"
                      value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Your name" />
                  </div>
                </div>
                <div>
                  <label className="label" htmlFor="email">Email</label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                    <input id="email" type="email" required className="input pl-10"
                      value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                  </div>
                </div>
                <div>
                  <label className="label" htmlFor="password">Password</label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                    <input id="password" type={showPw ? 'text' : 'password'} required className="input px-10"
                      value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 8 characters" />
                    <button type="button" onClick={() => setShowPw((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600"
                      aria-label={showPw ? 'Hide password' : 'Show password'}>
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {form.password && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-200">
                        <div className={`h-full transition-all ${strengthColor}`} style={{ width: `${(pwStrength / 4) * 100}%` }} />
                      </div>
                      <span className="text-xs text-ink-500">{strengthLabel}</span>
                    </div>
                  )}
                </div>
                <div>
                  <label className="label" htmlFor="confirm">Confirm password</label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                    <input id="confirm" type={showPw ? 'text' : 'password'} required className="input pl-10"
                      value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} placeholder="Re-enter password" />
                  </div>
                </div>

                {error && (
                  <div className="flex items-start gap-2 rounded-lg bg-error-50 p-3 text-sm text-error-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
                  </div>
                )}

                <button type="submit" disabled={loading} className="btn-primary w-full">
                  {loading ? 'Creating account…' : <>Create account <ArrowRight className="h-4 w-4" /></>}
                </button>
                <p className="text-center text-xs text-ink-500">
                  By signing up you agree to our Terms and Privacy Policy.
                </p>
              </form>
            )}

            <p className="mt-6 text-center text-sm text-ink-500">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">Sign in</Link>
            </p>
          </div>
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-gradient-to-br from-accent-600 via-brand-700 to-ink-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -top-20 -right-10 h-72 w-72 rounded-full bg-accent-400/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <Logo to="/" className="ml-auto text-white [&_span]:text-white" />
        <div className="relative">
          <h2 className="font-display text-4xl font-bold leading-tight">Your career, guided by AI.</h2>
          <p className="mt-4 max-w-md text-accent-50">
            Join 50,000+ engineering students building skills, preparing for placements, and landing jobs they love.
          </p>
          <ul className="mt-8 space-y-3">
            {['Free tier to start — no card required', 'Personalized AI roadmaps', 'Mock interviews & resume scoring'].map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-accent-50">
                <CheckCircle2 className="h-4 w-4 text-accent-200" /> {b}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-accent-200">© {new Date().getFullYear()} CareerNova AI</p>
      </div>
    </div>
  );
}
