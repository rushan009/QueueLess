import { useEffect, useState } from 'react';
import StatusChip from './StatusChip';

function formatToken(num) {
  return `OPD-${String(num).padStart(3, '0')}`;
}

function buildRows(headNumber) {
  return [
    {
      token: formatToken(headNumber),
      status: 'called',
      meta: `Counter ${(headNumber % 3) + 1}`,
    },
    {
      token: formatToken(headNumber + 1),
      status: (headNumber + 1) % 3 === 0 ? 'priority' : 'waiting',
      meta: '~4 min',
    },
    {
      token: formatToken(headNumber + 2),
      status: (headNumber + 2) % 3 === 0 ? 'priority' : 'waiting',
      meta: '~6 min',
    },
  ];
}

export default function LiveQueuePreview() {
  const [head, setHead] = useState(19);

  useEffect(() => {
    const id = window.setInterval(() => {
      setHead((prev) => (prev >= 49 ? 19 : prev + 1));
    }, 6000);
    return () => window.clearInterval(id);
  }, []);

  const rows = buildRows(head);
  const activeRow = rows[0];

  return (
    <section
      aria-label="Live queue preview"
      className="rounded-card border border-border bg-surface p-6 shadow-surface sm:p-7"
    >
      {/* Header row */}
      <div className="flex items-center justify-between gap-4">
        <span className="type-eyebrow">Now serving</span>
        <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
          <span className="relative inline-flex h-2 w-2 items-center justify-center">
            <span
              className="live-dot-ring absolute inset-0 rounded-full bg-brand"
              aria-hidden="true"
            />
            <span className="relative h-2 w-2 rounded-full bg-brand" />
          </span>
          <span>Live</span>
        </span>
      </div>

      {/* Giant current token + Called status chip */}
      <div
        key={activeRow.token}
        className="ql-row-enter mt-5 flex flex-wrap items-center gap-3.5"
      >
        <span className="tabular-mono font-semibold text-[44px] leading-none tracking-tight text-ink sm:text-[60px] lg:text-[72px]">
          {activeRow.token}
        </span>
        <StatusChip status="called" />
      </div>

      {/* 3 rows with NO dividers, spaced 20px apart */}
      <ul className="mt-7 space-y-[20px]" aria-live="polite">
        {rows.map((row) => (
          <li
            key={`${head}-${row.token}`}
            className="ql-row-enter flex flex-wrap items-center justify-between gap-2 text-sm"
          >
            <div className="flex items-center gap-3">
              <span className="tabular-mono font-semibold text-ink">
                {row.token}
              </span>
              <StatusChip status={row.status} />
            </div>
            <span className="tabular-mono text-xs text-muted">{row.meta}</span>
          </li>
        ))}
      </ul>

      {/* Footer line (no divider above) */}
      <p className="mt-7 text-sm text-muted">Apollo City Clinic · OPD</p>
    </section>
  );
}
