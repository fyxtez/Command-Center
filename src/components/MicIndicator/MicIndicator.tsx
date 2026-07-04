import type { CSSProperties } from 'react';
import type { AudioLevel, ListeningState } from '../../types';
import { MicIcon } from '../icons/Icons';
import './MicIndicator.css';

interface MicIndicatorProps {
  state: ListeningState;
  audioLevel: AudioLevel; // 0..1, streamed from the backend
  onClick?: () => void;
}

const STATUS_LABEL: Record<ListeningState, string> = {
  idle: 'not connected',
  listening: 'listening',
  processing: 'processing',
};

// Ring motion is entirely a function of `audioLevel` — no autoplaying CSS
// keyframes. With no backend streaming a level yet, audioLevel stays 0 and
// the rings correctly sit still instead of faking activity.
function ringStyle(level: number, multiplier: number): CSSProperties {
  const clamped = Math.max(0, Math.min(1, level));
  return {
    transform: `scale(${1 + clamped * multiplier})`,
    opacity: clamped === 0 ? 0 : 0.15 + clamped * 0.5,
  };
}

export function MicIndicator({ state, audioLevel, onClick }: MicIndicatorProps) {
  return (
    <div className="hero">
      <div className={`mic-shell ${state}`}>
        <div className="ring ring-1" style={ringStyle(audioLevel, 0.45)} />
        <div className="ring ring-2" style={ringStyle(audioLevel, 0.75)} />
        <button
          type="button"
          className="mic-btn"
          onClick={() => {
            // TODO: wire this up to a real backend action once one exists —
            // e.g. manually muting/unmuting the mic, or forcing a re-listen.
            // Since the engine is meant to be always-on, this may end up
            // being a no-op button, or repurposed entirely.
            onClick?.();
          }}
          aria-label="Microphone"
        >
          <MicIcon />
        </button>
      </div>
      <div className={`status-label ${state}`}>
        <span className="status-dot" />
        <span>{STATUS_LABEL[state]}</span>
      </div>
      <div className="hero-note">always-on voice input — no click required</div>
    </div>
  );
}