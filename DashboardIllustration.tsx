/** Hero illustration: a stylised BI dashboard drawn in code. Figures are illustrative only. */
export function DashboardIllustration() {
  const bars = [42, 58, 50, 71, 64, 82, 76, 94];
  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A'];
  return (
    <div className="relative mx-auto w-full max-w-xl animate-fade-up [animation-delay:150ms]" aria-label="Illustration of an analytics dashboard" role="img">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-royal/40 via-teal/20 to-transparent blur-2xl" aria-hidden />
      <div className="relative rounded-2xl border border-white/10 bg-navy-700/80 p-4 shadow-2xl backdrop-blur sm:p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-teal/80" />
          </div>
          <span className="rounded-md bg-white/5 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Illustrative data</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            ['Revenue', '+18.4%', 'text-teal'],
            ['Customers', '+9.2%', 'text-teal'],
            ['Churn', '-3.1%', 'text-sky-300'],
          ].map(([label, value, color]) => (
            <div key={label} className="rounded-xl bg-white/5 p-3">
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">{label}</p>
              <p className={`mt-1 text-lg font-extrabold sm:text-xl ${color}`}>{value}</p>
              <svg viewBox="0 0 60 16" className="mt-1 h-4 w-full" aria-hidden>
                <path d="M0 12 L10 10 L20 11 L30 6 L40 8 L50 3 L60 4" fill="none" stroke="currentColor" strokeWidth="1.5" className={color} />
              </svg>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-5 gap-3">
          <div className="col-span-3 rounded-xl bg-white/5 p-3">
            <p className="text-[11px] font-semibold text-slate-300">Monthly performance</p>
            <div className="mt-3 flex h-32 items-end gap-1.5 sm:gap-2">
              {bars.map((h, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <div
                    className="w-full origin-bottom animate-grow rounded-t-md bg-gradient-to-t from-royal to-sky-400"
                    style={{ height: `${h * 0.85}%`, animationDelay: `${300 + i * 70}ms`, ...(i === bars.length - 1 ? { background: 'linear-gradient(to top,#0D9488,#14B8A6)' } : {}) }}
                  />
                  <span className="text-[9px] text-slate-500">{months[i]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-2 flex flex-col rounded-xl bg-white/5 p-3">
            <p className="text-[11px] font-semibold text-slate-300">Sales by channel</p>
            <svg viewBox="0 0 100 100" className="mx-auto mt-2 h-24 w-24" aria-hidden>
              <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="14" />
              <circle cx="50" cy="50" r="36" fill="none" stroke="#2563EB" strokeWidth="14" strokeDasharray="113 226" transform="rotate(-90 50 50)" />
              <circle cx="50" cy="50" r="36" fill="none" stroke="#14B8A6" strokeWidth="14" strokeDasharray="68 226" strokeDashoffset="-113" transform="rotate(-90 50 50)" />
              <circle cx="50" cy="50" r="36" fill="none" stroke="#7DD3FC" strokeWidth="14" strokeDasharray="45 226" strokeDashoffset="-181" transform="rotate(-90 50 50)" />
              <text x="50" y="55" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">3</text>
            </svg>
            <div className="mt-auto space-y-1 text-[9px] text-slate-400">
              <p className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-royal" />Online</p>
              <p className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-teal" />Retail</p>
              <p className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-sky-300" />Wholesale</p>
            </div>
          </div>
        </div>
        <div className="mt-3 rounded-xl bg-white/5 p-3">
          <p className="text-[11px] font-semibold text-slate-300">Trend vs target</p>
          <svg viewBox="0 0 300 60" className="mt-2 h-14 w-full" preserveAspectRatio="none" aria-hidden>
            <path d="M0 40 L300 22" stroke="rgba(255,255,255,0.2)" strokeDasharray="4 4" fill="none" />
            <path d="M0 48 C30 44 50 30 80 34 S130 20 160 24 S220 8 250 14 S290 6 300 4" fill="none" stroke="#14B8A6" strokeWidth="2.5" />
            <path d="M0 48 C30 44 50 30 80 34 S130 20 160 24 S220 8 250 14 S290 6 300 4 L300 60 L0 60Z" fill="#14B8A6" opacity=".12" />
          </svg>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-3 hidden rounded-xl border border-white/10 bg-white px-4 py-3 shadow-lift sm:block">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Tools you&apos;ll master</p>
        <p className="mt-0.5 text-sm font-extrabold text-navy">Excel · Power BI · SQL · Python</p>
      </div>
    </div>
  );
}
