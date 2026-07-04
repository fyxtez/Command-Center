import { useEffect, useState } from 'react';
import type { ListeningState } from '../types';
import { onListeningStateChange } from '../lib/tauriEvents';

export function useListeningState(): ListeningState {
  const [state, setState] = useState<ListeningState>('idle');

  useEffect(() => {
    let unlisten: (() => void) | undefined;

    onListeningStateChange(setState).then((fn) => {
      unlisten = fn;
    });

    return () => unlisten?.();
  }, []);

  return state;
}
