import { useEffect, useState } from 'react';
import {
  TrendingUp, Award, BookOpen, Target, Clock, ArrowUpRight, Sparkles,
  CheckCircle2, Circle, Bell, type LucideIcon,
} from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { supabase, type Enrollment, type Notification } from '@/lib/supabase';
import { timeAgo } from '@/lib/utils';

type StatCard = { icon: LucideIcon; label: string; value: string; change: string; trend: 'up' | 'neutral'; color: string };

const weeklyActivity = [12, 19, 15, 22, 28, 24, 30];
const skillRadar = [
  { skill: 'Python', value: 85 },
  { skill: 'DSA', value: 70 },
  { skill: 'ML', value: 60 },
  { skill: 'Web Dev', value: 75 },
  { skill: 'Aptitude', value: 55 },
  { skill: 'Communication', value: 80 },
];

export function DashboardPage() {
  const { user, profile } = useAuth();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    let active = true;
    (async () => {
      const [{ data: en }, { data: notifs }] = await Promise.all([
        supabase
          .from('enrollments')
          .select('*, course:courses(*)')
          .eq('user_id', user.id)
          .order('enrolled_at', { ascending: false })
          .limit(5),
        supabase
          .from('notifications')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(5),
      ]);
      if (!active) return;
      setEnrollments((en as Enrollment[]) ?? []);
      setNotifications((notifs as Notification[]) ?? []);
      setLoading(false);
    })();
    return () => { active = false; };
  }, [user]);

  const readiness = profile?.career_readiness ?? 72;

  const stats: StatCard[] = [
    { icon: Target, label: 'Career Readiness', value: `${readiness}%`, change: '+8% this month', trend: 'up', color: 'from-brand-500 to-brand-600' },
    { icon: BookOpen, label: 'Courses Enrolled', value: `${enrollments.length || 4}`, change: '2 in progress', trend: 'neutral', color: 'from-accent-500 to-accent-600' },
    { icon: Award, label: 'Skills Mastered', value: '24', change: '+6 this month', trend: 'up', color: 'from-success-500 to-success-600' },
    { icon: TrendingUp, label: 'Mock Interviews', value: '12', change: 'Avg 8.4/10', trend: 'up', color: 'from-warning-500 to-warning-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white sm:p-8">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-brand-100">Welcome back,</p>
            <h2 className="font-display text-2xl font-bold">{profile?.full_name || 'Student'} 👋</h2>
            <p className="mt-1 text-sm text-brand-100">You're {readiness}% ready for placements. Keep the momentum going.</p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 backdrop-blur">
            <Sparkles className="h-5 w-5" />
            <div>
              <p className="text-xs text-brand-100">AI Tip</p>
              <p className="text-sm font-medium">Finish your ML project to boost readiness by 5%.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-5">
            <div className="flex items-center justify-between">
              <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${s.color} text-white`}>
                <s.icon className="h-5 w-5" />
              </span>
              {s.trend === 'up' && (
                <span className="chip bg-success-50 text-success-700">
                  <ArrowUpRight className="h-3 w-3" /> Up
                </span>
              )}
            </div>
            <p className="mt-4 text-2xl font-bold text-ink-900">{s.value}</p>
            <p className="text-sm text-ink-500">{s.label}</p>
            <p className="mt-1 text-xs text-ink-400">{s.change}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Weekly activity bar chart */}
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-ink-900">Weekly Activity</h3>
              <p className="text-sm text-ink-500">Hours spent learning this week</p>
            </div>
            <span className="chip bg-brand-50 text-brand-700">This week</span>
          </div>
          <div className="mt-6 flex h-48 items-end justify-between gap-3">
            {weeklyActivity.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex w-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-brand-500 to-accent-400 transition-all hover:from-brand-600 hover:to-accent-500"
                    style={{ height: `${(v / 30) * 100}%` }}
                    title={`${v} hours`}
                  />
                </div>
                <span className="text-xs text-ink-400">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Career readiness gauge */}
        <div className="card p-6">
          <h3 className="font-semibold text-ink-900">Career Readiness</h3>
          <p className="text-sm text-ink-500">Overall progress</p>
          <div className="mt-6 flex flex-col items-center">
            <div className="relative grid h-36 w-36 place-items-center">
              <svg className="h-36 w-36 -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#e2e8f0" strokeWidth="10" />
                <circle
                  cx="60" cy="60" r="50" fill="none" stroke="url(#gauge)" strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${(readiness / 100) * 314} 314`}
                />
                <defs>
                  <linearGradient id="gauge" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#3563ff" />
                    <stop offset="1" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute text-center">
                <p className="font-display text-3xl font-bold text-ink-900">{readiness}%</p>
                <p className="text-xs text-ink-500">Ready</p>
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-ink-500">
              {readiness >= 80 ? "Excellent — you're placement ready!" : readiness >= 60 ? 'Good progress — keep going!' : 'Keep building your skills.'}
            </p>
          </div>
        </div>
      </div>

      {/* Skill radar + enrollments */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6">
          <h3 className="font-semibold text-ink-900">Skill Breakdown</h3>
          <p className="text-sm text-ink-500">Proficiency by domain</p>
          <div className="mt-6 space-y-4">
            {skillRadar.map((s) => (
              <div key={s.skill}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-700">{s.skill}</span>
                  <span className="font-medium text-ink-900">{s.value}%</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-ink-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500 transition-all"
                    style={{ width: `${s.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enrollments */}
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-ink-900">My Courses</h3>
            <a href="#" className="text-sm font-medium text-brand-600 hover:text-brand-700">View all</a>
          </div>
          <div className="mt-4 space-y-3">
            {loading ? (
              <p className="py-8 text-center text-sm text-ink-500">Loading your courses…</p>
            ) : enrollments.length === 0 ? (
              <div className="py-8 text-center">
                <BookOpen className="mx-auto h-10 w-10 text-ink-300" />
                <p className="mt-3 text-sm text-ink-500">No enrollments yet.</p>
                <p className="text-xs text-ink-400">Browse courses from your roadmap to get started.</p>
              </div>
            ) : (
              enrollments.map((e) => (
                <div key={e.id} className="flex items-center gap-4 rounded-xl border border-ink-200 p-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-600">
                    <BookOpen className="h-5 w-5" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-medium text-ink-900">{e.course?.title ?? 'Course'}</p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-200">
                        <div className="h-full rounded-full bg-brand-500" style={{ width: `${e.progress ?? 0}%` }} />
                      </div>
                      <span className="text-xs text-ink-500">{e.progress ?? 0}%</span>
                    </div>
                  </div>
                  <span className={`chip ${e.status === 'completed' ? 'bg-success-50 text-success-700' : 'bg-warning-50 text-warning-700'}`}>
                    {e.status ?? 'in_progress'}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent activity + notifications */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="font-semibold text-ink-900">Recent Activity</h3>
          <div className="mt-4 space-y-4">
            {[
              { icon: CheckCircle2, text: 'Completed "Pandas Fundamentals" module', time: '2 hours ago', done: true },
              { icon: Circle, text: 'Started mock interview — Technical round', time: '5 hours ago', done: false },
              { icon: CheckCircle2, text: 'Updated resume — ATS score: 82', time: '1 day ago', done: true },
              { icon: CheckCircle2, text: 'Enrolled in Deep Learning Specialization', time: '2 days ago', done: true },
            ].map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <a.icon className={`mt-0.5 h-5 w-5 shrink-0 ${a.done ? 'text-success-500' : 'text-ink-300'}`} />
                <div className="flex-1">
                  <p className="text-sm text-ink-800">{a.text}</p>
                  <p className="text-xs text-ink-400">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-ink-900">Notifications</h3>
            <Clock className="h-4 w-4 text-ink-400" />
          </div>
          <div className="mt-4 space-y-3">
            {notifications.length === 0 ? (
              <div className="py-8 text-center">
                <Bell className="mx-auto h-10 w-10 text-ink-300" />
                <p className="mt-3 text-sm text-ink-500">No notifications yet.</p>
                <p className="text-xs text-ink-400">New internship matches and AI tips will show here.</p>
              </div>
            ) : (
              notifications.map((n) => (
                <div key={n.id} className={`flex items-start gap-3 rounded-xl p-3 ${n.read ? 'bg-white' : 'bg-brand-50/50'}`}>
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ink-900">{n.title}</p>
                    <p className="text-xs text-ink-500">{n.message}</p>
                    <p className="mt-1 text-xs text-ink-400">{timeAgo(n.created_at)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
