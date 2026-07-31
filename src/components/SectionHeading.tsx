import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function SectionHeading({
  eyebrow, title, subtitle, align = 'center', className = '',
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
}) {
  return (
    <div className={cn(align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left', className)}>
      {eyebrow && <span className="chip bg-brand-50 text-brand-700 border border-brand-100">{eyebrow}</span>}
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-ink-500">{subtitle}</p>}
    </div>
  );
}
