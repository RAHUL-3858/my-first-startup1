import { useEffect, useState } from 'react';
import { User, Mail, GraduationCap, Target, Award, BookOpen, Briefcase, Save, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { supabase, type Project } from '@/lib/supabase';
import { initials } from '@/lib/utils';

export function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    university: '',
    graduation_year: '',
    target_role: '',
  });
  const [projects, setProjects] = useState<Project[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name ?? '',
        email: profile.email ?? user?.email ?? '',
        university: profile.university ?? '',
        graduation_year: profile.graduation_year?.toString() ?? '',
        target_role: profile.target_role ?? '',
      });
    }
  }, [profile, user]);

  useEffect(() => {
    if (!user) return;
    supabase
      .from('projects')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setProjects(data as Project[]);
      });
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setError(null);
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: form.full_name,
        university: form.university,
        graduation_year: form.graduation_year ? parseInt(form.graduation_year, 10) : null,
        target_role: form.target_role,
      })
      .eq('id', user.id);
    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    setSaved(true);
    refreshProfile();
    setTimeout(() => setSaved(false), 2500);
  };

  const readiness = profile?.career_readiness ?? 0;
  const tier = profile?.subscription_tier ?? 'free';

  return (
    <div className="space-y-6">
      {/* Profile header */}
      <div className="card overflow-hidden">
        <div className="h-28 bg-gradient-to-br from-brand-600 to-accent-600" />
        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <span className="grid h-24 w-24 place-items-center rounded-2xl border-4 border-white bg-gradient-to-br from-brand-500 to-accent-500 text-2xl font-bold text-white shadow-lg">
                {initials(profile?.full_name || user?.email)}
              </span>
              <div className="pb-2">
                <h2 className="font-display text-xl font-bold text-ink-900">{profile?.full_name || 'Student'}</h2>
                <p className="text-sm text-ink-500">{user?.email}</p>
                <div className="mt-1 flex gap-2">
                  <span className={`chip ${tier === 'premium' ? 'bg-warning-50 text-warning-700' : 'bg-ink-100 text-ink-600'}`}>
                    {tier === 'premium' ? 'Premium' : 'Free'} plan
                  </span>
                  <span className="chip bg-brand-50 text-brand-700">{readiness}% ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Edit form */}
        <div className="card p-6 lg:col-span-2">
          <h3 className="font-semibold text-ink-900">Edit Profile</h3>
          <p className="text-sm text-ink-500">Update your personal and academic information.</p>

          <form onSubmit={handleSave} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="full_name"><User className="mr-1 inline h-3.5 w-3.5" />Full name</label>
                <input id="full_name" className="input" value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Your name" />
              </div>
              <div>
                <label className="label" htmlFor="email"><Mail className="mr-1 inline h-3.5 w-3.5" />Email</label>
                <input id="email" className="input opacity-70" value={form.email} disabled
                  placeholder="you@example.com" />
              </div>
              <div>
                <label className="label" htmlFor="university"><GraduationCap className="mr-1 inline h-3.5 w-3.5" />University</label>
                <input id="university" className="input" value={form.university}
                  onChange={(e) => setForm({ ...form, university: e.target.value })} placeholder="e.g. NIT Trichy" />
              </div>
              <div>
                <label className="label" htmlFor="graduation_year">Graduation year</label>
                <input id="graduation_year" type="number" className="input" value={form.graduation_year}
                  onChange={(e) => setForm({ ...form, graduation_year: e.target.value })} placeholder="2026" />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="target_role"><Target className="mr-1 inline h-3.5 w-3.5" />Target role</label>
                <input id="target_role" className="input" value={form.target_role}
                  onChange={(e) => setForm({ ...form, target_role: e.target.value })} placeholder="e.g. Machine Learning Engineer" />
              </div>
            </div>

            {error && <p className="text-sm text-error-600">{error}</p>}
            {saved && (
              <div className="flex items-center gap-2 rounded-lg bg-success-50 p-3 text-sm text-success-700">
                <CheckCircle2 className="h-4 w-4" /> Profile updated successfully.
              </div>
            )}

            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? 'Saving…' : <>Save changes <Save className="h-4 w-4" /></>}
            </button>
          </form>
        </div>

        {/* Sidebar stats */}
        <div className="space-y-4">
          <div className="card p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Award className="h-5 w-5" />
            </span>
            <p className="mt-3 text-sm font-semibold text-ink-900">Career Readiness</p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ink-200">
              <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500" style={{ width: `${readiness}%` }} />
            </div>
            <p className="mt-1 text-xs text-ink-500">{readiness}% complete</p>
          </div>
          <div className="card p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-50 text-accent-600">
              <BookOpen className="h-5 w-5" />
            </span>
            <p className="mt-3 text-sm font-semibold text-ink-900">Courses</p>
            <p className="text-2xl font-bold text-ink-900">{projects.length}</p>
            <p className="text-xs text-ink-500">projects in portfolio</p>
          </div>
          <div className="card p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-success-50 text-success-600">
              <Briefcase className="h-5 w-5" />
            </span>
            <p className="mt-3 text-sm font-semibold text-ink-900">Subscription</p>
            <p className="text-sm text-ink-700 capitalize">{tier} tier</p>
            <a href="/pricing" className="mt-2 inline-flex text-xs font-medium text-brand-600 hover:text-brand-700">Manage plan →</a>
          </div>
        </div>
      </div>

      {/* Projects */}
      <div className="card p-6">
        <h3 className="font-semibold text-ink-900">My Projects</h3>
        <p className="text-sm text-ink-500">Showcase your work to recruiters and mentors.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.length === 0 ? (
            <div className="col-span-full py-8 text-center">
              <Briefcase className="mx-auto h-10 w-10 text-ink-300" />
              <p className="mt-3 text-sm text-ink-500">No projects added yet.</p>
              <p className="text-xs text-ink-400">Add projects from your roadmap to build your portfolio.</p>
            </div>
          ) : (
            projects.map((p) => (
              <div key={p.id} className="rounded-xl border border-ink-200 p-4">
                <div className="flex items-center justify-between">
                  <span className="chip bg-brand-50 text-brand-700">{p.domain ?? 'General'}</span>
                  <span className={`chip ${p.status === 'completed' ? 'bg-success-50 text-success-700' : 'bg-warning-50 text-warning-700'}`}>
                    {p.status ?? 'planning'}
                  </span>
                </div>
                <p className="mt-3 font-medium text-ink-900">{p.title}</p>
                <p className="mt-1 text-sm text-ink-500">{p.description ?? 'No description.'}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
