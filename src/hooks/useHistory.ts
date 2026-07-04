import { useEffect, useState } from 'react';
import type { HistoryEntry } from '../types';
import { fetchHistory } from '../lib/tauriCommands';
import { onHistoryAppended } from '../lib/tauriEvents';

export function useHistory(): HistoryEntry[] {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    let unlisten: (() => void) | undefined;

    fetchHistory()
      .then(setHistory)
      .catch(() => {
        // TODO: handle fetch error state
      });

    onHistoryAppended((entry) => {
      setHistory((prev) => [entry, ...prev]);
    }).then((fn) => {
      unlisten = fn;
    });

    return () => unlisten?.();
  }, []);

  return history;
}
