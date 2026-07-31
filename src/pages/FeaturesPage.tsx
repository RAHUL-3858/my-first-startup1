import { Link } from 'react-router-dom';
import {
  Brain, Route, Gauge, FileText, Mic, Briefcase, BarChart3, Users, ArrowRight, CheckCircle2,
} from 'lucide-react';
import { MarketingLayout } from '@/components/MarketingLayout';
import { SectionHeading } from '@/components/SectionHeading';

const modules = [
  {
    icon: Brain,
    title: 'AI Career Assistant',
    desc: 'Get personalized career recommendations and AI-powered counseling based on your profile, goals, and progress.',
    points: ['Personalized recommendations', 'AI counseling chat', 'Dynamic goal tracking'],
  },
  {
    icon: Route,
    title: 'Career Roadmaps',
    desc: 'Follow domain-specific pathways built by industry experts — AI, Data Science, Cybersecurity, Web Development, Cloud, and more.',
    points: ['Domain-specific pathways', 'Milestone tracking', 'Expert-curated steps'],
  },
  {
    icon: Gauge,
    title: 'Skill Gap Analysis',
    desc: 'Compare your current skills against industry requirements and receive a targeted improvement plan.',
    points: ['Industry benchmarking', 'Targeted improvement plans', 'Progress monitoring'],
  },
  {
    icon: FileText,
    title: 'Resume Builder',
    desc: 'Generate ATS-friendly resumes with instant scoring and actionable suggestions to improve each section.',
    points: ['ATS-friendly templates', 'Instant resume scoring', 'Section-by-section tips'],
  },
  {
    icon: Mic,
    title: 'Placement Preparation',
    desc: 'Practice with mock interviews, aptitude tests, and coding challenges that mirror real placement rounds.',
    points: ['AI mock interviews', 'Aptitude tests', 'Coding challenges'],
  },
  {
    icon: Briefcase,
    title: 'Opportunity Hub',
    desc: 'Discover internships, job listings, hackathons, and competitions matched to your profile and goals.',
    points: ['Internship recommendations', 'Job listings', 'Hackathons & competitions'],
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    desc: 'Track your progress with a live career readiness score and visual insights across every module.',
    points: ['Progress tracking', 'Career readiness score', 'Visual insights'],
  },
  {
    icon: Users,
    title: 'Community Features',
    desc: 'Network with peers, connect with mentors, and learn in active discussion forums.',
    points: ['Student networking', 'Mentor interactions', 'Discussion forums'],
  },
];

export function FeaturesPage() {
  return (
    <MarketingLayout>
      <section className="relative overflow-hidden border-b border-ink-200 bg-white">
        <div className="absolute -top-20 left-10 h-64 w-64 rounded-full bg-brand-100 blur-3xl" />
        <div className="section relative py-20">
          <SectionHeading
            eyebrow="Features"
            title="One platform, every step of the journey"
            subtitle="Eight integrated modules replace the five tools you're juggling today — guided by AI from day one."
          />
        </div>
      </section>

      <section className="py-20">
        <div className="section grid gap-6 md:grid-cols-2">
          {modules.map((m) => (
            <div key={m.title} className="card p-7 transition hover:shadow-lg">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white">
                  <m.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink-900">{m.title}</h3>
                  <p className="mt-2 text-sm text-ink-600">{m.desc}</p>
                  <ul className="mt-4 space-y-2">
                    {m.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-ink-700">
                        <CheckCircle2 className="h-4 w-4 text-success-500" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section">
          <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-accent-600 p-10 text-center text-white">
            <h2 className="font-display text-3xl font-bold">See it in action</h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-50">Create a free account and explore every module today.</p>
            <Link to="/register" className="btn mt-6 bg-white px-6 py-3 text-brand-700 hover:bg-brand-50">
              Get started free <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
