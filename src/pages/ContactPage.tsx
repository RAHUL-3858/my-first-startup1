import { useState } from 'react';
import { Mail, MapPin, Phone, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { MarketingLayout } from '@/components/MarketingLayout';
import { SectionHeading } from '@/components/SectionHeading';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@careernova.ai' },
  { icon: Phone, label: 'Phone', value: '+91 80 4567 8901' },
  { icon: MapPin, label: 'Office', value: 'Bengaluru, Karnataka, India' },
];

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <MarketingLayout>
      <section className="relative overflow-hidden border-b border-ink-200 bg-white">
        <div className="absolute -top-20 left-10 h-64 w-64 rounded-full bg-accent-100 blur-3xl" />
        <div className="section relative py-20">
          <SectionHeading
            eyebrow="Contact"
            title="Let's talk"
            subtitle="Questions about CareerNova, institutional licensing, or partnerships? We'd love to hear from you."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="section grid gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            {contactInfo.map((c) => (
              <div key={c.label} className="card flex items-center gap-4 p-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <c.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-ink-500">{c.label}</p>
                  <p className="text-sm font-semibold text-ink-900">{c.value}</p>
                </div>
              </div>
            ))}
            <div className="card p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-50 text-accent-600">
                <MessageSquare className="h-5 w-5" />
              </span>
              <p className="mt-3 text-sm font-semibold text-ink-900">Support hours</p>
              <p className="mt-1 text-sm text-ink-500">Mon–Fri, 9am–6pm IST</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="card p-8">
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 className="h-12 w-12 text-success-500" />
                  <h3 className="mt-4 font-display text-xl font-bold text-ink-900">Message sent!</h3>
                  <p className="mt-2 text-sm text-ink-500">Thanks for reaching out. We'll reply within one business day.</p>
                  <button onClick={() => setSent(false)} className="btn-secondary mt-6">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="label" htmlFor="name">Name</label>
                      <input id="name" type="text" className="input" value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
                    </div>
                    <div>
                      <label className="label" htmlFor="email">Email</label>
                      <input id="email" type="email" className="input" value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="label" htmlFor="subject">Subject</label>
                    <input id="subject" type="text" className="input" value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="How can we help?" />
                  </div>
                  <div>
                    <label className="label" htmlFor="message">Message</label>
                    <textarea id="message" rows={5} className="input resize-none" value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us more..." />
                  </div>
                  {error && <p className="text-sm text-error-600">{error}</p>}
                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    Send message <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}
