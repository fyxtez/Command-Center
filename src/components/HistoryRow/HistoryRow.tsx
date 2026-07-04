import type { HistoryEntry } from '../../types';
import './HistoryRow.css';

const STATUS_META: Record<HistoryEntry['status'], { label: string; cls: string }> = {
  EXECUTED: { label: 'Executed', cls: 'exec' },
  REJECTED: { label: 'Rejected', cls: 'reject' },
  COOLDOWN: { label: 'Cooldown', cls: 'cooldown' },
  DISABLED: { label: 'Disabled', cls: 'disabled' },
};

interface HistoryRowProps {
  entry: HistoryEntry;
}

export function HistoryRow({ entry }: HistoryRowProps) {
  const meta = STATUS_META[entry.status];

  return (
    <div className="history-row">
      <span className="time">{entry.time}</span>
      <span className="text">&quot;{entry.recognizedText}&quot;</span>
      <span className="cmd">{entry.matchedCommandId ?? '—'}</span>
      <span className="score">{entry.score !== null ? `${Math.round(entry.score * 100)}%` : '—'}</span>
      <span className={`badge ${meta.cls}`}>
        <span className="dot-mini" />
        {meta.label}
      </span>
    </div>
  );
}
