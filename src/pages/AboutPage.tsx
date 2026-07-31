import { Target, Eye, Heart, Users, GraduationCap, Building2, Briefcase, Globe } from 'lucide-react';
import { MarketingLayout } from '@/components/MarketingLayout';
import { SectionHeading } from '@/components/SectionHeading';

const values = [
  { icon: Heart, title: 'Student-first', desc: 'Every decision starts with what helps students succeed.' },
  { icon: Target, title: 'Outcome-driven', desc: 'We measure success by placements, not page views.' },
  { icon: Users, title: 'Inclusive', desc: 'Guidance for every branch, every year, every background.' },
  { icon: Briefcase, title: 'Industry-aligned', desc: 'Roadmaps updated with real hiring trends.' },
];

const audience = [
  { icon: GraduationCap, title: 'Engineering Students', desc: '1st to 4th year students exploring and preparing for careers.' },
  { icon: Target, title: 'Final-year Students', desc: 'Preparing for placements with mock interviews and aptitude tests.' },
  { icon: Briefcase, title: 'Fresh Graduates', desc: 'Seeking employment with resume and skill support.' },
  { icon: Building2, title: 'Colleges & Universities', desc: 'Training and placement departments seeking better outcomes.' },
];

export function AboutPage() {
  return (
    <MarketingLayout>
      <section className="relative overflow-hidden border-b border-ink-200 bg-white">
        <div className="absolute -top-20 right-10 h-64 w-64 rounded-full bg-accent-100 blur-3xl" />
        <div className="section relative py-20">
          <SectionHeading
            eyebrow="About CareerNova AI"
            title="Turning education into employability"
            subtitle="We exist to solve one problem: engineering students deserve personalized, actionable career guidance — not fragmented guesswork."
          />
        </div>
      </section>

      <section className="py-20">
        <div className="section grid gap-6 md:grid-cols-2">
          <div className="card p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Target className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold text-ink-900">Our Mission</h3>
            <p className="mt-3 text-ink-600">
              To empower engineering students worldwide with personalized AI-driven career guidance,
              enabling them to develop relevant skills, make informed decisions, and achieve meaningful
              professional success.
            </p>
          </div>
          <div className="card p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-50 text-accent-600">
              <Eye className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold text-ink-900">Our Vision</h3>
            <p className="mt-3 text-ink-600">
              To become the world's most trusted AI-powered career ecosystem for students, transforming
              education into employability and potential into achievement.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section">
          <SectionHeading
            eyebrow="The problem"
            title="Why students struggle to launch careers"
            subtitle="The current landscape is fragmented. Students piece together five tools and still feel unprepared."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Lack of personalized career guidance',
              'Limited awareness of internships and certifications',
              'Inadequate preparation for placements and interviews',
              'Difficulty identifying industry-relevant skills',
              'Fragmented learning resources across platforms',
              'Graduates entering the job market without direction',
            ].map((p) => (
              <div key={p} className="flex items-start gap-3 rounded-xl border border-ink-200 bg-ink-50 p-4">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-error-400" />
                <span className="text-sm text-ink-700">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section">
          <SectionHeading eyebrow="What we value" title="Principles that guide us" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="card p-6 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-semibold text-ink-900">{v.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section">
          <SectionHeading eyebrow="Who we serve" title="Built for the entire ecosystem" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audience.map((a) => (
              <div key={a.title} className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <a.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-ink-900">{a.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section">
          <div className="card flex flex-col items-center gap-4 p-8 text-center md:flex-row md:text-left">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent-50 text-accent-600">
              <Globe className="h-7 w-7" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-ink-900">Geographic focus</h3>
              <p className="mt-2 text-ink-600">
                We're starting in India — home to millions of engineering students — and expanding to
                Southeast Asia, the Middle East, and global student markets.
              </p>
            </div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
