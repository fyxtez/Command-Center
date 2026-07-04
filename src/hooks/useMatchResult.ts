import { useEffect, useState } from 'react';
import type { MatchResult } from '../types';
import { onMatchResult } from '../lib/tauriEvents';

export function useMatchResult(): MatchResult | null {
  const [result, setResult] = useState<MatchResult | null>(null);

  useEffect(() => {
    let unlisten: (() => void) | undefined;

    onMatchResult(setResult).then((fn) => {
      unlisten = fn;
    });

    return () => unlisten?.();
  }, []);

  return result;
}
