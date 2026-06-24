import { useEffect, useState } from 'react';

function FlipValue({ value }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    setDisplay(value);
  }, [value]);

  return <span className="flip-digit font-mono">{display}</span>;
}

export default function StatTicker({ stats }) {
  const rows = [
    { label: 'JOBS OPEN', value: stats?.totalJobs ?? '—', code: 'JOB' },
    { label: 'COMPANIES HIRING', value: stats?.totalCompanies ?? '—', code: 'CO' },
    { label: 'CITIES COVERED', value: stats?.totalCities ?? '—', code: 'CTY' },
    { label: 'FRESHER DRIVES', value: stats?.fresherJobs ?? '—', code: 'FR' },
    { label: 'WALK-INS TODAY', value: stats?.walkInJobs ?? '—', code: 'WK' },
    { label: 'GLOBAL ROLES', value: stats?.internationalJobs ?? '—', code: 'INT' },
  ];

  return (
    <div className="bg-navy-dark rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 bg-white/5 border-b border-white/10">
        <span className="font-mono text-[11px] tracking-[0.2em] text-marigold-light">PLACEMENT CELL · DEPARTURE BOARD</span>
        <span className="flex gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-brand animate-pulse" />
          <span className="font-mono text-[10px] text-emerald-brand">LIVE</span>
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 divide-x divide-y sm:divide-y-0 divide-white/10">
        {rows.map((row) => (
          <div key={row.label} className="px-4 sm:px-5 py-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] tracking-[0.14em] text-paper/45 font-mono mb-1">{row.label}</p>
              <p className="text-2xl sm:text-3xl font-display font-bold text-marigold-light">
                <FlipValue value={row.value} />
              </p>
            </div>
            <span className="font-mono text-[10px] text-paper/30 hidden sm:block">#{row.code}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
