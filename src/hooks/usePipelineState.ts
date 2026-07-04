import { useEffect, useState } from 'react';
import type { PipelineState } from '../types';
import { onPipelineUpdate } from '../lib/tauriEvents';

const DEFAULT_STATE: PipelineState = {
  activeStage: null,
  rejectedStage: null,
};

export function usePipelineState(): PipelineState {
  const [state, setState] = useState<PipelineState>(DEFAULT_STATE);

  useEffect(() => {
    let unlisten: (() => void) | undefined;

    onPipelineUpdate(setState).then((fn) => {
      unlisten = fn;
    });

    return () => unlisten?.();
  }, []);

  return state;
}
