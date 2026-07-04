import type { MatchCandidate } from '../../types';
import './MatchBar.css';

type Outcome = 'exec' | 'reject' | 'cooldown' | null;

interface MatchBarProps {
  candidate: MatchCandidate;
  isWinner: boolean;
  outcome: Outcome;
}

export function MatchBar({ candidate, isWinner, outcome }: MatchBarProps) {
  const pct = Math.round(candidate.score * 100);
  const fillClass = isWinner && outcome ? `winner-${outcome}` : '';

  return (
    <div className="bar-row">
      <div className="bar-label">
        <span className="name">{candidate.commandName}</span>
        <span className="score">{pct}%</span>
      </div>
      <div className="bar-track">
        <div className={`bar-fill ${fillClass}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
