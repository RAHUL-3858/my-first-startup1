import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Logo } from '@/components/Logo';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    setSent(true);
  };

  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-ink-50 to-brand-50 p-6">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center"><Logo to="/" /></div>
        <div className="card p-8">
          {sent ? (
            <div className="flex flex-col items-center py-6 text-center">
              <CheckCircle2 className="h-12 w-12 text-success-500" />
              <h1 className="mt-4 font-display text-xl font-bold text-ink-900">Check your inbox</h1>
              <p className="mt-2 text-sm text-ink-500">
                We've sent a password reset link to <span className="font-semibold text-ink-900">{email}</span>.
                It may take a few minutes to arrive.
              </p>
              <Link to="/login" className="btn-secondary mt-6">Back to sign in</Link>
            </div>
          ) : (
            <>
              <h1 className="font-display text-2xl font-bold text-ink-900">Forgot password?</h1>
              <p className="mt-1 text-sm text-ink-500">Enter your email and we'll send you a reset link.</p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="label" htmlFor="email">Email</label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                    <input id="email" type="email" required className="input pl-10"
                      value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                  </div>
                </div>
                {error && (
                  <div className="flex items-start gap-2 rounded-lg bg-error-50 p-3 text-sm text-error-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
                  </div>
                )}
                <button type="submit" disabled={loading} className="btn-primary w-full">
                  {loading ? 'Sending…' : <>Send reset link <ArrowRight className="h-4 w-4" /></>}
                </button>
              </form>
              <p className="mt-6 text-center text-sm text-ink-500">
                Remembered it?{' '}
                <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">Sign in</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
