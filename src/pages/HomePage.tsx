import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles, Brain, Route, Gauge, FileText, Mic, Briefcase, BarChart3, Users,
  ArrowRight, CheckCircle2, Star, Plus, Minus, Quote,
} from 'lucide-react';
import { MarketingLayout } from '@/components/MarketingLayout';
import { SectionHeading } from '@/components/SectionHeading';

const features = [
  { icon: Brain, title: 'AI Career Assistant', desc: 'Personalized career recommendations and AI-powered counseling tailored to your goals.' },
  { icon: Route, title: 'Career Roadmaps', desc: 'Domain-specific pathways for AI, Data Science, Cybersecurity, Web Development, and more.' },
  { icon: Gauge, title: 'Skill Gap Analysis', desc: 'Compare your current skills with industry requirements and get targeted improvement plans.' },
  { icon: FileText, title: 'Resume Builder', desc: 'Generate ATS-friendly resumes with instant scoring and actionable feedback.' },
  { icon: Mic, title: 'Placement Preparation', desc: 'Mock interviews, aptitude tests, and coding challenges to build interview confidence.' },
  { icon: Briefcase, title: 'Opportunity Hub', desc: 'Curated internships, job listings, hackathons, and competitions in one place.' },
  { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Track progress with a live career readiness score and visual insights.' },
  { icon: Users, title: 'Community', desc: 'Network with peers, connect with mentors, and learn in active discussion forums.' },
];

const benefits = [
  'Personalized guidance instead of generic advice',
  'One unified platform — no more juggling five tools',
  'Industry-aligned roadmaps updated with market trends',
  'Real interview practice with instant AI feedback',
  'Curated opportunities matched to your profile',
  'A career readiness score employers can trust',
];

const stats = [
  { value: '50K+', label: 'Students guided' },
  { value: '120+', label: 'Career roadmaps' },
  { value: '85%', label: 'Placement success' },
  { value: '4.9/5', label: 'Student rating' },
];

const testimonials = [
  { name: 'Ananya Sharma', role: 'Final-year, NIT Trichy', quote: 'The AI roadmap gave me a clear path from confusion to a full-time ML role. The mock interviews were a game-changer.' },
  { name: 'Rahul Verma', role: 'Graduate, VIT Vellore', quote: 'I went from not knowing what to put on my resume to three offers. The resume scoring alone was worth it.' },
  { name: 'Priya Nair', role: '3rd-year, BITS Pilani', quote: 'The Opportunity Hub surfaced internships I never found on LinkedIn. CareerNova genuinely understands students.' },
];

const faqs = [
  { q: 'Is CareerNova AI free to use?', a: 'Yes. The Free Tier includes basic career guidance and limited recommendations. Premium unlocks unlimited AI assistance, advanced analytics, and premium mock interviews.' },
  { q: 'Who is CareerNova AI for?', a: 'Engineering students from 1st to 4th year, final-year students preparing for placements, and fresh graduates seeking employment. Colleges and placement departments can license it too.' },
  { q: 'How does the AI Career Assistant work?', a: 'It analyzes your profile, target role, and current skills to recommend a personalized roadmap, courses, and improvement plans — updated as you progress.' },
  { q: 'Can my college get a license?', a: 'Yes. We offer annual institutional licensing with dedicated placement dashboards. Contact us for a tailored plan.' },
  { q: 'Do you support domains beyond tech?', a: 'Our roadmaps cover AI, Data Science, Cybersecurity, Web Development, Cloud, and Placement Prep, with more domains added regularly.' },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card overflow-hidden">
      <button
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="font-medium text-ink-900">{q}</span>
        {open ? <Minus className="h-5 w-5 text-ink-400" /> : <Plus className="h-5 w-5 text-ink-400" />}
      </button>
      {open && <div className="px-5 pb-4 text-sm text-ink-500">{a}</div>}
    </div>
  );
}

export function HomePage() {
  return (
    <MarketingLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-light bg-[size:40px_40px] opacity-60" />
        <div className="absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute top-40 right-10 h-64 w-64 rounded-full bg-accent-200/40 blur-3xl animate-float" />

        <div className="section relative py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="chip glass border border-white/60 text-brand-700 animate-fade-up">
              <Sparkles className="h-3.5 w-3.5" /> AI-powered career ecosystem for engineers
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-6xl animate-fade-up">
              From <span className="bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent">Potential</span> to Profession
            </h1>
            <p className="mt-6 text-lg text-ink-600 animate-fade-up">
              Personalized AI-driven career guidance that helps engineering students build the right skills,
              make informed decisions, and land meaningful jobs.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row animate-fade-up">
              <Link to="/register" className="btn-primary text-base">
                Start free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/features" className="btn-secondary text-base">Explore features</Link>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-ink-500 animate-fade-up">
              <div className="flex -space-x-2">
                {['bg-brand-400', 'bg-accent-400', 'bg-success-400', 'bg-warning-400'].map((c, i) => (
                  <span key={i} className={`h-7 w-7 rounded-full border-2 border-white ${c}`} />
                ))}
              </div>
              <span>Trusted by 50,000+ engineering students</span>
            </div>
          </div>

          {/* Hero glass preview card */}
          <div className="mx-auto mt-14 max-w-4xl animate-fade-up">
            <div className="glass rounded-3xl p-2 shadow-xl">
              <div className="rounded-2xl bg-white/80 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-error-400" />
                    <span className="h-3 w-3 rounded-full bg-warning-400" />
                    <span className="h-3 w-3 rounded-full bg-success-400" />
                  </div>
                  <span className="text-xs text-ink-400">careernova.ai/dashboard</span>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl bg-gradient-to-br from-brand-50 to-white p-4">
                    <p className="text-xs text-ink-500">Career Readiness</p>
                    <p className="mt-1 text-2xl font-bold text-brand-700">78%</p>
                    <div className="mt-2 h-1.5 w-full rounded-full bg-brand-100">
                      <div className="h-1.5 w-3/4 rounded-full bg-brand-500" />
                    </div>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-accent-50 to-white p-4">
                    <p className="text-xs text-ink-500">Skills Mastered</p>
                    <p className="mt-1 text-2xl font-bold text-accent-700">24</p>
                    <p className="mt-2 text-xs text-success-600">+6 this month</p>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-success-50 to-white p-4">
                    <p className="text-xs text-ink-500">Mock Interviews</p>
                    <p className="mt-1 text-2xl font-bold text-success-700">12</p>
                    <p className="mt-2 text-xs text-ink-500">Avg score: 8.4/10</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="section">
          <SectionHeading
            eyebrow="Everything in one place"
            title="A complete career ecosystem"
            subtitle="Eight integrated modules that take you from confused first-year to confident, job-ready graduate."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="card p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-ink-900">{f.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-20">
        <div className="section grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why CareerNova"
              title="Built for the way students actually prepare"
              subtitle="We replace five disconnected tools with one guided journey — from skill-building to offer letter."
            />
            <ul className="mt-8 space-y-4">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success-500" />
                  <span className="text-ink-700">{b}</span>
                </li>
              ))}
            </ul>
            <Link to="/register" className="btn-primary mt-8">
              Create your free account <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand-100 to-accent-100 blur-2xl opacity-60" />
            <div className="glass relative rounded-3xl p-6">
              <div className="flex items-center gap-3 border-b border-ink-200/60 pb-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white">
                  <Brain className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-ink-900">AI Career Assistant</p>
                  <p className="text-xs text-ink-500">Personalized for you</p>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-brand-600 px-4 py-2.5 text-sm text-white">
                  I'm a 3rd-year CSE student aiming for an ML role. What should I focus on?
                </div>
                <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-ink-100 px-4 py-2.5 text-sm text-ink-800">
                  Based on your profile, prioritize: 1) Python + NumPy/Pandas, 2) ML fundamentals
                  (supervised learning), 3) One end-to-end project. I've added a 12-week roadmap to your dashboard.
                </div>
                <div className="flex items-center gap-1 text-xs text-ink-400">
                  <Sparkles className="h-3 w-3" /> CareerNova AI is typing…
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16">
        <div className="section">
          <div className="grid gap-6 rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-10 text-white sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-4xl font-bold">{s.value}</p>
                <p className="mt-1 text-sm text-brand-100">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20">
        <div className="section">
          <SectionHeading
            eyebrow="Loved by students"
            title="Real students. Real outcomes."
            subtitle="From first-years exploring options to graduates signing offer letters."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-6">
                <Quote className="h-7 w-7 text-brand-200" />
                <p className="mt-3 text-sm text-ink-700">{t.quote}</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-accent-400 text-sm font-semibold text-white">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">{t.name}</p>
                    <p className="text-xs text-ink-500">{t.role}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-warning-400 text-warning-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="section">
          <SectionHeading eyebrow="FAQ" title="Questions, answered" subtitle="Everything you need to know before getting started." />
          <div className="mx-auto mt-10 max-w-3xl space-y-3">
            {faqs.map((f) => (
              <FAQItem key={f.q} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="section">
          <div className="relative overflow-hidden rounded-3xl bg-ink-900 px-8 py-16 text-center text-white sm:px-16">
            <div className="absolute -top-20 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-brand-500/30 blur-3xl" />
            <div className="relative">
              <h2 className="font-display text-3xl font-bold sm:text-4xl">Ready to turn potential into a profession?</h2>
              <p className="mx-auto mt-4 max-w-xl text-ink-300">Join 50,000+ engineering students building their careers with AI guidance.</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link to="/register" className="btn bg-white px-6 py-3 text-brand-700 hover:bg-brand-50">
                  Get started free <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/pricing" className="btn border border-white/30 px-6 py-3 text-white hover:bg-white/10">
                  See pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
