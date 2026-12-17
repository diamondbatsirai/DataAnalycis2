import { AlertCircle, CheckCircle2, Info, PencilLine, FlaskConical } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  light = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  light?: boolean;
}) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow && (
        <p className={cn('eyebrow', light && 'text-teal')}>
          <span className={cn('h-px w-6', light ? 'bg-teal' : 'bg-royal')} />
          {eyebrow}
        </p>
      )}
      <h2 className={cn('mt-3 text-3xl font-extrabold leading-tight sm:text-4xl', light && 'text-white')}>{title}</h2>
      {intro && <p className={cn('mt-4 text-base leading-relaxed sm:text-lg', light ? 'text-slate-300' : 'text-slate-600')}>{intro}</p>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-royal/30 blur-3xl" aria-hidden />
      <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-teal/20 blur-3xl" aria-hidden />
      <div className="container-x relative py-16 sm:py-20">
        <p className="eyebrow text-teal">
          <span className="h-px w-6 bg-teal" />
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function SampleBadge({ className }: { className?: string }) {
  return (
    <span className={cn('badge bg-amber-100 text-amber-800', className)} title="Placeholder content to be reviewed by an administrator">
      <PencilLine className="h-3 w-3" /> Sample content
    </span>
  );
}

export function DemoBadge({ className }: { className?: string }) {
  return (
    <span className={cn('badge bg-violet-100 text-violet-800', className)} title="Built on synthetic data to demonstrate skills">
      <FlaskConical className="h-3 w-3" /> Demonstration project
    </span>
  );
}

export function Alert({ kind = 'info', children, className }: { kind?: 'info' | 'success' | 'error' | 'warning'; children: React.ReactNode; className?: string }) {
  const styles = {
    info: 'border-royal/20 bg-royal-50 text-royal-700',
    success: 'border-teal/30 bg-teal-50 text-teal-600',
    error: 'border-red-200 bg-red-50 text-red-700',
    warning: 'border-amber-200 bg-amber-50 text-amber-800',
  }[kind];
  const Icon = kind === 'success' ? CheckCircle2 : kind === 'info' ? Info : AlertCircle;
  return (
    <div role={kind === 'error' ? 'alert' : 'status'} className={cn('flex gap-3 rounded-xl border px-4 py-3 text-sm', styles, className)}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

export function LevelBadge({ level }: { level: string }) {
  const style =
    level === 'Beginner'
      ? 'bg-teal-50 text-teal-600'
      : level === 'Intermediate'
        ? 'bg-royal-50 text-royal'
        : level === 'Advanced'
          ? 'bg-navy text-white'
          : 'bg-slate-100 text-slate-700';
  return <span className={cn('badge', style)}>{level}</span>;
}

export function EmptyState({ title, children, icon }: { title: string; children?: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-mist/50 px-6 py-12 text-center">
      {icon && <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl bg-white text-royal shadow-card">{icon}</div>}
      <p className="font-bold text-navy">{title}</p>
      {children && <div className="mx-auto mt-2 max-w-md text-sm text-slate-500">{children}</div>}
    </div>
  );
}

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-slate-100', className)} role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-gradient-to-r from-royal to-teal transition-all" style={{ width: `${v}%` }} />
    </div>
  );
}
