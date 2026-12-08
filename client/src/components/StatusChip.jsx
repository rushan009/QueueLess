import { ArrowUpCircle, BellRing, Clock } from 'lucide-react';

const STATUS_CONFIG = {
  waiting: {
    label: 'Waiting',
    classes: 'bg-status-waiting-bg text-status-waiting-text',
    Icon: Clock,
  },
  called: {
    label: 'Called',
    classes: 'bg-status-called-bg text-status-called-text',
    Icon: BellRing,
  },
  priority: {
    label: 'Priority',
    classes: 'bg-status-priority-bg text-status-priority-text',
    Icon: ArrowUpCircle,
  },
};

export default function StatusChip({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.waiting;
  const { Icon, label, classes } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-chip px-2.5 py-1 text-xs font-semibold leading-none ${classes}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
