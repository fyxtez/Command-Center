import { Toggle } from '../Toggle/Toggle';
import type { CommandConfig } from '../../types';
import './CommandCard.css';

interface CommandCardProps {
  command: CommandConfig;
  onToggle: () => void;
  onEdit: () => void;
  onRemove: () => void;
}

function usageLabel(command: CommandConfig): { text: string; stale: boolean } {
  if (command.lastUsedAt === null) return { text: 'never used', stale: true };
  const days = Math.floor((Date.now() - command.lastUsedAt) / 86_400_000);
  if (days <= 0) return { text: 'used today', stale: false };
  if (days >= 30) return { text: `unused ${days}d`, stale: true };
  return { text: `${days}d ago`, stale: false };
}

export function CommandCard({ command, onToggle, onEdit, onRemove }: CommandCardProps) {
  const onCooldown = command.cooldownUntil !== null && command.cooldownUntil > Date.now();
  const usage = usageLabel(command);

  return (
    <div className="cmd-card">
      <div className="cmd-card-row1">
        <Toggle checked={command.enabled} onChange={onToggle} label={`Enable ${command.name}`} />
        <div className="cmd-main">
          <div className="cmd-name-row">
            <span className="cmd-name">{command.name}</span>
            <span className="cmd-id">{command.id}</span>
          </div>
        </div>
        <div className="cmd-card-actions">
          <button className="mini-link" onClick={onEdit}>
            edit
          </button>
          <button className="mini-link danger" onClick={onRemove}>
            remove
          </button>
        </div>
      </div>

      <div className="cmd-aliases">
        {command.aliases.map((alias) => (
          <span key={alias} className="chip">
            {alias}
          </span>
        ))}
      </div>

      <div className="cmd-card-footer">
        <span className="footer-stat">≥ {Math.round(command.threshold * 100)}%</span>
        <span className="footer-dot">·</span>
        {onCooldown ? (
          <span className="cooldown-badge">on cooldown</span>
        ) : (
          <span className="footer-stat">{command.cooldownSeconds}s cooldown</span>
        )}
        <span className="footer-dot">·</span>
        <span className="footer-stat">
          {command.executionCount === 0 ? 'never executed' : `${command.executionCount} runs`}
        </span>
        <span className="footer-dot">·</span>
        <span className={`footer-stat ${usage.stale ? 'stale' : ''}`}>{usage.text}</span>
      </div>
    </div>
  );
}
