import { Link } from 'react-router-dom';
import { Rocket, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Logo } from './Logo';

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/features' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'Roadmaps', to: '/features' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Careers', to: '/about' },
      { label: 'Blog', to: '/about' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Community', to: '/features' },
      { label: 'Mentors', to: '/features' },
      { label: 'Opportunity Hub', to: '/features' },
      { label: 'Help Center', to: '/contact' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-white">
      <div className="section py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-ink-500">
              From Potential to Profession. AI-driven career guidance that turns engineering students into
              confident, job-ready professionals.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Github, label: 'GitHub' },
                { Icon: Mail, label: 'Email' },
              ].map(({ Icon, label }) => (
                <a key={label} href="#" aria-label={label} className="grid h-9 w-9 place-items-center rounded-lg border border-ink-200 text-ink-600 transition hover:border-brand-300 hover:text-brand-600">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-ink-900">{col.title}</h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-ink-500 hover:text-brand-600 transition">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-ink-200 pt-6 sm:flex-row">
          <p className="text-xs text-ink-500">© {new Date().getFullYear()} CareerNova AI. All rights reserved.</p>
          <div className="flex items-center gap-2 text-xs text-ink-500">
            <Rocket className="h-3.5 w-3.5 text-brand-500" /> Built for engineering students worldwide.
          </div>
        </div>
      </div>
    </footer>
  );
}
