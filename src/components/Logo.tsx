import { Link } from 'react-router-dom';
import { Rocket } from 'lucide-react';

export function Logo({ to = '/', className = '' }: { to?: string; className?: string }) {
  return (
    <Link to={to} className={`flex items-center gap-2 font-display font-bold ${className}`} aria-label="CareerNova AI home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-md shadow-brand-600/30">
        <Rocket className="h-5 w-5" />
      </span>
      <span className="text-lg tracking-tight">
        Career<span className="text-brand-600">Nova</span>
        <span className="ml-1 align-super text-[10px] font-semibold text-accent-600">AI</span>
      </span>
    </Link>
  );
}
