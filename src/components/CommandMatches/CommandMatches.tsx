import { MatchBar } from '../MatchBar/MatchBar';
import type { MatchResult } from '../../types';
import './CommandMatches.css';

interface CommandMatchesProps {
  result: MatchResult | null;
}

function formatStatus(status: MatchResult['status']) {
  switch (status) {
    case 'EXECUTED':
      return 'Executed';
    case 'REJECTED':
      return 'Rejected';
    case 'COOLDOWN':
      return 'Cooldown';
    case 'DISABLED':
      return 'Disabled';
    default:
      return '';
  }
}

export function CommandMatches({ result }: CommandMatchesProps) {
  // Only surface candidates that clear a basic similarity floor — a wall of
  // near-zero scores isn't useful to look at.
  const visibleCandidates = (result?.candidates ?? []).filter((c) => c.score > 0.5);

  const outcome =
    result?.status === 'EXECUTED'
      ? 'exec'
      : result?.status === 'COOLDOWN'
        ? 'cooldown'
        : result?.status === 'REJECTED'
          ? 'reject'
          : null;

  return (
    <div className="panel">
      <div className="panel-head">
        <div className="panel-title">command matches</div>
      </div>
      <div className="panel-body">
        <div className="readout">
          {result?.recognizedText ? `"${result.recognizedText}"` : 'awaiting input…'}
        </div>

        <div className="bars">
          {visibleCandidates.length === 0 && (
            <div className="empty-note">no commands above 50% similarity</div>
          )}
          {visibleCandidates.map((c) => (
            <MatchBar
              key={c.commandId}
              candidate={c}
              isWinner={c.commandId === result?.winnerCommandId}
              outcome={outcome}
            />
          ))}
        </div>

        {result?.status && (
          <div className={`result-box ${outcome ?? 'disabled'}`}>
            <div>
              <strong>{formatStatus(result.status)}</strong>
            </div>
            {result.reason && <div className="sub">{result.reason}</div>}
          </div>
        )}
      </div>
    </div>
  );
}
