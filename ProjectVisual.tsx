import type { Project } from '@/lib/types';

/** Small code-drawn chart preview for a portfolio card (synthetic shapes, no real data). */
export function ProjectVisual({ style, category }: { style: Project['chart_style']; category: string }) {
  return (
    <div className="relative h-44 overflow-hidden rounded-t-2xl bg-gradient-to-br from-navy to-navy-600 p-5">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="relative flex items-center justify-between">
        <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-teal">{category}</span>
        <div className="flex gap-1">
          <span className="h-1.5 w-6 rounded-full bg-white/20" />
          <span className="h-1.5 w-3 rounded-full bg-white/10" />
        </div>
      </div>
      <svg viewBox="0 0 240 100" className="relative mt-3 h-28 w-full" aria-hidden>
        {style === 'bars' &&
          [30, 48, 40, 62, 55, 78, 70, 90].map((h, i) => (
            <rect key={i} x={i * 30 + 4} y={100 - h} width="20" height={h} rx="3" fill={i === 7 ? '#14B8A6' : '#2563EB'} opacity={0.55 + i * 0.05} />
          ))}
        {style === 'line' && (
          <>
            {[20, 45, 70].map((y) => <line key={y} x1="0" x2="240" y1={y} y2={y} stroke="rgba(255,255,255,0.08)" />)}
            <path d="M0 80 L30 72 L60 76 L90 58 L120 62 L150 40 L180 46 L210 26 L240 18" fill="none" stroke="#14B8A6" strokeWidth="3" />
            <path d="M0 88 L30 84 L60 86 L90 78 L120 80 L150 70 L180 72 L210 64 L240 60" fill="none" stroke="#2563EB" strokeWidth="3" strokeDasharray="5 4" />
          </>
        )}
        {style === 'donut' && (
          <>
            <g transform="translate(55 50)">
              <circle r="38" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="16" />
              <circle r="38" fill="none" stroke="#2563EB" strokeWidth="16" strokeDasharray="110 239" transform="rotate(-90)" />
              <circle r="38" fill="none" stroke="#14B8A6" strokeWidth="16" strokeDasharray="72 239" strokeDashoffset="-110" transform="rotate(-90)" />
            </g>
            {[[130, 18, '#2563EB'], [150, 42, '#14B8A6'], [175, 30, '#93C5FD'], [200, 64, '#2563EB'], [222, 52, '#14B8A6'], [140, 72, '#93C5FD'], [190, 80, '#14B8A6']].map(([x, y, c], i) => (
              <circle key={i} cx={x as number} cy={y as number} r="5" fill={c as string} opacity=".85" />
            ))}
          </>
        )}
        {style === 'table' &&
          Array.from({ length: 5 }).map((_, r) => (
            <g key={r} transform={`translate(0 ${r * 20})`}>
              <rect width="240" height="16" rx="3" fill={r === 0 ? 'rgba(37,99,235,0.45)' : 'rgba(255,255,255,0.05)'} />
              {[0, 1, 2, 3].map((c) => (
                <rect key={c} x={8 + c * 60} y="5" width={r === 0 ? 36 : 20 + ((r * 7 + c * 13) % 26)} height="6" rx="2" fill={c === 3 && r > 0 ? '#14B8A6' : 'rgba(255,255,255,0.45)'} />
              ))}
            </g>
          ))}
      </svg>
    </div>
  );
}
