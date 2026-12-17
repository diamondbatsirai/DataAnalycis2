/** Decorative, code-drawn header art for each course (no stock images needed). */
export function CourseGlyph({ slug }: { slug: string }) {
  const kind = slug.includes('excel')
    ? 'grid'
    : slug.includes('power-bi')
      ? 'bars'
      : slug.includes('sql')
        ? 'db'
        : slug.includes('python')
          ? 'code'
          : slug.includes('visual')
            ? 'donut'
            : 'line';
  return (
    <svg viewBox="0 0 400 144" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`g-${slug}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1A2B4C" />
          <stop offset="1" stopColor="#101D36" />
        </linearGradient>
      </defs>
      <rect width="400" height="144" fill={`url(#g-${slug})`} />
      <g stroke="rgba(255,255,255,0.06)">
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={i} x1={i * 44} y1="0" x2={i * 44} y2="144" />
        ))}
        {Array.from({ length: 4 }).map((_, i) => (
          <line key={i} x1="0" y1={i * 44} x2="400" y2={i * 44} />
        ))}
      </g>
      <g transform={kind === 'code' ? 'translate(190 46)' : 'translate(230 20)'} className="origin-bottom transition duration-500 group-hover:scale-105">
        {kind === 'bars' &&
          [40, 64, 52, 88, 72, 100].map((h, i) => <rect key={i} x={i * 24} y={104 - h} width="16" height={h} rx="3" fill={i === 5 ? '#14B8A6' : '#2563EB'} opacity={0.5 + i * 0.09} />)}
        {kind === 'line' && (
          <>
            <path d="M0 90 L30 70 L60 78 L90 46 L120 54 L150 20" fill="none" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M0 90 L30 70 L60 78 L90 46 L120 54 L150 20 L150 104 L0 104Z" fill="#14B8A6" opacity=".12" />
            {[[0, 90], [30, 70], [60, 78], [90, 46], [120, 54], [150, 20]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#fff" />)}
          </>
        )}
        {kind === 'grid' &&
          Array.from({ length: 20 }).map((_, i) => (
            <rect key={i} x={(i % 5) * 30} y={Math.floor(i / 5) * 24 + 4} width="26" height="20" rx="3" fill={i % 7 === 0 ? '#14B8A6' : '#2563EB'} opacity={i % 7 === 0 ? 0.9 : 0.25 + (i % 3) * 0.15} />
          ))}
        {kind === 'db' && (
          <g fill="none" stroke="#2563EB" strokeWidth="4">
            <ellipse cx="70" cy="18" rx="56" ry="14" fill="#2563EB" fillOpacity=".25" />
            <path d="M14 18v70c0 8 25 14 56 14s56-6 56-14V18" />
            <path d="M14 52c0 8 25 14 56 14s56-6 56-14" stroke="#14B8A6" />
          </g>
        )}
        {kind === 'code' && (
          <g fontFamily="monospace" fontSize="13" fontWeight="700">
            <text x="0" y="14" fill="#14B8A6">df = pd.read_csv()</text>
            <text x="0" y="36" fill="#93C5FD">df.groupby(&quot;region&quot;)</text>
            <text x="16" y="58" fill="#fff" opacity=".7">.agg(&quot;sum&quot;)</text>
            <text x="0" y="80" fill="#93C5FD">df.plot()</text>
          </g>
        )}
        {kind === 'donut' && (
          <g transform="translate(70 54)">
            <circle r="42" fill="none" stroke="#1A2B4C" strokeWidth="18" />
            <circle r="42" fill="none" stroke="#2563EB" strokeWidth="18" strokeDasharray="140 264" transform="rotate(-90)" />
            <circle r="42" fill="none" stroke="#14B8A6" strokeWidth="18" strokeDasharray="70 264" strokeDashoffset="-140" transform="rotate(-90)" />
            <circle r="42" fill="none" stroke="#93C5FD" strokeWidth="18" strokeDasharray="40 264" strokeDashoffset="-210" transform="rotate(-90)" />
          </g>
        )}
      </g>
    </svg>
  );
}
