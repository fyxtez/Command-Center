import { useEffect, useState } from 'react';
import type { EngineStatus } from '../types';
import { fetchEngineStatus } from '../lib/tauriCommands';
import { onEngineStatusChange } from '../lib/tauriEvents';

const DEFAULT_STATUS: EngineStatus = {
  connection: 'offline',
  commandCount: 0,
  actionCount: 0,
  activeCooldowns: 0,
};

export function useEngineStatus(): EngineStatus {
  const [status, setStatus] = useState<EngineStatus>(DEFAULT_STATUS);

  useEffect(() => {
    let unlisten: (() => void) | undefined;

    fetchEngineStatus()
      .then(setStatus)
      .catch(() => {
        // TODO: surface a real connection-error state once the backend exists
      });

    onEngineStatusChange(setStatus).then((fn) => {
      unlisten = fn;
    });

    return () => unlisten?.();
  }, []);

  return status;
}
