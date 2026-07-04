import { HistoryRow } from '../HistoryRow/HistoryRow';
import type { HistoryEntry } from '../../types';
import './HistoryPanel.css';

interface HistoryPanelProps {
  entries: HistoryEntry[];
}

export function HistoryPanel({ entries }: HistoryPanelProps) {
  if (entries.length === 0) {
    return <div className="empty-note">no recognition attempts yet</div>;
  }

  return (
    <div className="history-list">
      {entries.map((entry) => (
        <HistoryRow key={entry.id} entry={entry} />
      ))}
    </div>
  );
}
