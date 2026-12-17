import { Alert } from './ui';
import { cn } from '@/lib/utils';

export function Flash({ msg, err }: { msg?: string; err?: string }) {
  if (!msg && !err) return null;
  return (
    <Alert kind={err ? 'error' : 'success'} className="mb-6">
      {err ?? msg}
    </Alert>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending: 'bg-amber-50 text-amber-700',
    approved: 'bg-teal-50 text-teal-600',
    rejected: 'bg-red-50 text-red-600',
    new: 'bg-royal-50 text-royal',
    in_progress: 'bg-amber-50 text-amber-700',
    closed: 'bg-slate-100 text-slate-600',
    active: 'bg-teal-50 text-teal-600',
    completed: 'bg-royal-50 text-royal',
    suspended: 'bg-red-50 text-red-600',
    published: 'bg-teal-50 text-teal-600',
    draft: 'bg-slate-100 text-slate-600',
    admin: 'bg-navy text-white',
    student: 'bg-slate-100 text-slate-700',
  };
  return <span className={cn('badge capitalize', map[status] ?? 'bg-slate-100 text-slate-600')}>{status.replace('_', ' ')}</span>;
}

export function Tabs({ tabs, current, base }: { tabs: { value: string; label: string; count?: number }[]; current: string; base: string }) {
  return (
    <div className="mb-6 flex flex-wrap gap-1 rounded-xl bg-white p-1 shadow-card">
      {tabs.map((t) => (
        <a
          key={t.value}
          href={t.value ? `${base}?status=${t.value}` : base}
          className={cn('rounded-lg px-4 py-2 text-sm font-semibold transition', current === t.value ? 'bg-navy text-white' : 'text-slate-600 hover:bg-mist')}
        >
          {t.label}
          {t.count !== undefined && <span className="ml-1.5 opacity-70">{t.count}</span>}
        </a>
      ))}
    </div>
  );
}

export function Checkbox({ name, label, defaultChecked, hint }: { name: string; label: string; defaultChecked?: boolean; hint?: string }) {
  return (
    <label className="flex items-start gap-3 text-sm">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="mt-0.5 h-4 w-4 rounded border-slate-300 text-royal focus:ring-royal" />
      <span>
        <span className="font-semibold text-navy">{label}</span>
        {hint && <span className="block text-xs text-slate-500">{hint}</span>}
      </span>
    </label>
  );
}

export function Panel({ title, children, actions, id, className }: { title: string; children: React.ReactNode; actions?: React.ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={cn('card scroll-mt-24', className)}>
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
        <h2 className="font-extrabold">{title}</h2>
        {actions}
      </div>
      <div className="p-6">{children}</div>
    </section>
  );
}
