import { useEffect, useState } from 'react';
import type { AudioLevel } from '../types';
import { onAudioLevelChange } from '../lib/tauriEvents';

export function useAudioLevel(): AudioLevel {
  const [level, setLevel] = useState<AudioLevel>(0);

  useEffect(() => {
    let unlisten: (() => void) | undefined;

    onAudioLevelChange(setLevel).then((fn) => {
      unlisten = fn;
    });

    return () => unlisten?.();
  }, []);

  return level;
}