import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles, Building2, ArrowRight, Star } from 'lucide-react';
import { MarketingLayout } from '@/components/MarketingLayout';
import { SectionHeading } from '@/components/SectionHeading';
import { formatINR } from '@/lib/utils';

const plans = [
  {
    name: 'Free',
    tagline: 'For students exploring their path',
    monthly: 0,
    yearly: 0,
    features: [
      'Basic career guidance',
      'Limited AI recommendations',
      '1 career roadmap',
      'Basic resume builder',
      'Community access',
    ],
    cta: 'Start free',
    highlight: false,
  },
  {
    name: 'Premium',
    tagline: 'For serious placement prep',
    monthly: 199,
    yearly: 1990,
    features: [
      'Unlimited AI assistance',
      'All career roadmaps',
      'Advanced analytics dashboard',
      'Premium mock interviews',
      'ATS resume scoring',
      'Exclusive opportunities',
      'Priority mentor matching',
    ],
    cta: 'Go Premium',
    highlight: true,
  },
  {
    name: 'Institutional',
    tagline: 'For colleges & universities',
    monthly: null,
    yearly: null,
    features: [
      'Annual campus licensing',
      'Placement department dashboard',
      'Bulk student onboarding',
      'Custom roadmaps',
      'Dedicated success manager',
      'Analytics & reporting',
    ],
    cta: 'Contact sales',
    highlight: false,
  },
];

const additional = [
  { title: 'Sponsored internship listings', desc: 'Companies sponsor featured placements to reach top students.' },
  { title: 'Recruiter partnerships', desc: 'Direct hiring pipelines with vetted employers.' },
  { title: 'Affiliate commissions', desc: 'Earn-while-learning referrals to certification providers.' },
  { title: 'Corporate training programs', desc: 'Upskilling packages for enterprise teams.' },
];

export function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <MarketingLayout>
      <section className="relative overflow-hidden border-b border-ink-200 bg-white">
        <div className="absolute -top-20 right-10 h-64 w-64 rounded-full bg-brand-100 blur-3xl" />
        <div className="section relative py-20">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple, student-friendly pricing"
            subtitle="Start free. Upgrade when placements matter. Institutional plans for entire campuses."
          />
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className={!yearly ? 'font-semibold text-ink-900' : 'text-ink-500'}>Monthly</span>
            <button
              onClick={() => setYearly((v) => !v)}
              className={`relative h-7 w-12 rounded-full transition ${yearly ? 'bg-brand-600' : 'bg-ink-300'}`}
              aria-label="Toggle billing period"
            >
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${yearly ? 'left-6' : 'left-1'}`} />
            </button>
            <span className={yearly ? 'font-semibold text-ink-900' : 'text-ink-500'}>
              Yearly <span className="text-xs text-success-600">(2 months free)</span>
            </span>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="section grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-3xl p-8 ${
                p.highlight
                  ? 'bg-gradient-to-b from-brand-600 to-brand-800 text-white shadow-2xl shadow-brand-600/30 lg:-translate-y-4'
                  : 'card'
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 chip border border-white/30 bg-white/20 text-white">
                  <Sparkles className="h-3 w-3" /> Most popular
                </span>
              )}
              <h3 className={`font-display text-xl font-bold ${p.highlight ? 'text-white' : 'text-ink-900'}`}>{p.name}</h3>
              <p className={`mt-1 text-sm ${p.highlight ? 'text-brand-100' : 'text-ink-500'}`}>{p.tagline}</p>
              <div className="mt-5">
                {p.monthly === null ? (
                  <p className={`font-display text-3xl font-bold ${p.highlight ? 'text-white' : 'text-ink-900'}`}>Custom</p>
                ) : p.monthly === 0 ? (
                  <p className={`font-display text-3xl font-bold ${p.highlight ? 'text-white' : 'text-ink-900'}`}>Free</p>
                ) : (
                  <p className={`font-display text-3xl font-bold ${p.highlight ? 'text-white' : 'text-ink-900'}`}>
                    {formatINR(yearly ? Math.round(p.yearly / 12) : p.monthly)}
                    <span className={`text-sm font-medium ${p.highlight ? 'text-brand-200' : 'text-ink-500'}`}>/mo</span>
                  </p>
                )}
                {p.monthly !== null && p.monthly > 0 && yearly && (
                  <p className={`mt-1 text-xs ${p.highlight ? 'text-brand-200' : 'text-ink-500'}`}>
                    Billed {formatINR(p.yearly)} yearly
                  </p>
                )}
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.highlight ? 'text-accent-300' : 'text-success-500'}`} />
                    <span className={p.highlight ? 'text-brand-50' : 'text-ink-700'}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={p.name === 'Institutional' ? '/contact' : '/register'}
                className={`btn mt-8 ${p.highlight ? 'bg-white text-brand-700 hover:bg-brand-50' : 'btn-primary'}`}
              >
                {p.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section">
          <SectionHeading eyebrow="Beyond subscriptions" title="Additional ways we partner" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {additional.map((a) => (
              <div key={a.title} className="card p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-50 text-accent-600">
                  <Building2 className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-ink-900">{a.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="section">
          <div className="card flex flex-col items-center gap-3 p-8 text-center">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-warning-400 text-warning-400" />
              ))}
            </div>
            <p className="max-w-xl text-ink-600">
              "Premium paid for itself in the first week. The mock interviews alone were worth far more than the subscription."
            </p>
            <p className="text-sm font-semibold text-ink-900">— Ananya S., NIT Trichy</p>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
