import { useState } from 'react';
import { Bell, Shield, Palette, Globe, Check, AlertCircle } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';

export function SettingsPage() {
  const { user } = useAuth();
  const [prefs, setPrefs] = useState({
    emailNotifs: true,
    pushNotifs: true,
    weeklyDigest: false,
    mentorMessages: true,
    opportunityAlerts: true,
  });
  const [theme, setTheme] = useState<'light' | 'system'>('light');
  const [language, setLanguage] = useState('en');
  const [saved, setSaved] = useState(false);
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSuccess, setPwSuccess] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);

  const handleSavePrefs = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError(null);
    setPwSuccess(false);
    if (pwForm.next !== pwForm.confirm) {
      setPwError('New passwords do not match.');
      return;
    }
    if (pwForm.next.length < 8) {
      setPwError('Password must be at least 8 characters.');
      return;
    }
    setPwLoading(true);
    const { error } = await supabase.auth.updateUser({ password: pwForm.next });
    setPwLoading(false);
    if (error) {
      setPwError(error.message);
      return;
    }
    setPwSuccess(true);
    setPwForm({ current: '', next: '', confirm: '' });
  };

  const toggle = (key: keyof typeof prefs) => setPrefs((p) => ({ ...p, [key]: !p[key] }));

  const Toggle = ({ on, onClick }: { on: boolean; onClick: () => void }) => (
    <button
      onClick={onClick}
      className={`relative h-6 w-11 rounded-full transition ${on ? 'bg-brand-600' : 'bg-ink-300'}`}
      aria-pressed={on}
    >
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Notifications */}
      <div className="card p-6">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
            <Bell className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-semibold text-ink-900">Notifications</h3>
            <p className="text-sm text-ink-500">Choose what you want to hear about.</p>
          </div>
        </div>
        <div className="mt-5 divide-y divide-ink-100">
          {[
            { key: 'emailNotifs' as const, label: 'Email notifications', desc: 'Receive updates via email.' },
            { key: 'pushNotifs' as const, label: 'Push notifications', desc: 'In-app and browser push alerts.' },
            { key: 'weeklyDigest' as const, label: 'Weekly digest', desc: 'A summary of your progress every Monday.' },
            { key: 'mentorMessages' as const, label: 'Mentor messages', desc: 'When a mentor replies to your question.' },
            { key: 'opportunityAlerts' as const, label: 'Opportunity alerts', desc: 'New internships and jobs matching your profile.' },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-ink-900">{item.label}</p>
                <p className="text-xs text-ink-500">{item.desc}</p>
              </div>
              <Toggle on={prefs[item.key]} onClick={() => toggle(item.key)} />
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button onClick={handleSavePrefs} className="btn-primary">Save preferences</button>
          {saved && (
            <span className="flex items-center gap-1 text-sm text-success-600">
              <Check className="h-4 w-4" /> Saved
            </span>
          )}
        </div>
      </div>

      {/* Appearance */}
      <div className="card p-6">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-50 text-accent-600">
            <Palette className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-semibold text-ink-900">Appearance</h3>
            <p className="text-sm text-ink-500">Customize how CareerNova looks for you.</p>
          </div>
        </div>
        <div className="mt-5">
          <p className="text-sm font-medium text-ink-700">Theme</p>
          <div className="mt-2 flex gap-3">
            {(['light', 'system'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                  theme === t ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-ink-200 text-ink-600 hover:bg-ink-50'
                }`}
              >
                {theme === t && <Check className="h-4 w-4" />}
                <span className="capitalize">{t}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="mt-5">
          <label className="label" htmlFor="language"><Globe className="mr-1 inline h-3.5 w-3.5" />Language</label>
          <select
            id="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="input max-w-xs"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी (Hindi)</option>
            <option value="ta">தமிழ் (Tamil)</option>
            <option value="te">తెలుగు (Telugu)</option>
          </select>
        </div>
      </div>

      {/* Security */}
      <div className="card p-6">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-success-50 text-success-600">
            <Shield className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-semibold text-ink-900">Security</h3>
            <p className="text-sm text-ink-500">Update your password to keep your account secure.</p>
          </div>
        </div>
        <form onSubmit={handlePasswordChange} className="mt-5 max-w-md space-y-4">
          <div>
            <label className="label" htmlFor="current">Current password</label>
            <input id="current" type="password" className="input" value={pwForm.current}
              onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })} placeholder="••••••••" />
          </div>
          <div>
            <label className="label" htmlFor="next">New password</label>
            <input id="next" type="password" className="input" value={pwForm.next}
              onChange={(e) => setPwForm({ ...pwForm, next: e.target.value })} placeholder="At least 8 characters" />
          </div>
          <div>
            <label className="label" htmlFor="confirm">Confirm new password</label>
            <input id="confirm" type="password" className="input" value={pwForm.confirm}
              onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })} placeholder="Re-enter password" />
          </div>
          {pwError && (
            <div className="flex items-start gap-2 rounded-lg bg-error-50 p-3 text-sm text-error-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {pwError}
            </div>
          )}
          {pwSuccess && (
            <div className="flex items-center gap-2 rounded-lg bg-success-50 p-3 text-sm text-success-700">
              <Check className="h-4 w-4" /> Password updated successfully.
            </div>
          )}
          <button type="submit" disabled={pwLoading} className="btn-primary">
            {pwLoading ? 'Updating…' : 'Update password'}
          </button>
        </form>
      </div>

      {/* Account info */}
      <div className="card p-6">
        <h3 className="font-semibold text-ink-900">Account</h3>
        <div className="mt-4 space-y-3 text-sm">
          <div className="flex items-center justify-between border-b border-ink-100 py-2">
            <span className="text-ink-500">Email</span>
            <span className="font-medium text-ink-900">{user?.email}</span>
          </div>
          <div className="flex items-center justify-between border-b border-ink-100 py-2">
            <span className="text-ink-500">User ID</span>
            <span className="font-mono text-xs text-ink-700">{user?.id.slice(0, 8)}…</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-ink-500">Member since</span>
            <span className="font-medium text-ink-900">
              {new Date(user?.created_at ?? Date.now()).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
