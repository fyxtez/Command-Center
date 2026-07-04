import type { EngineStatus as EngineStatusData } from '../../types';
import './EngineStatus.css';

interface EngineStatusProps {
  status: EngineStatusData;
}

export function EngineStatus({ status }: EngineStatusProps) {
  const label =
    status.connection === 'connected'
      ? 'engine ready'
      : status.connection === 'connecting'
        ? 'connecting…'
        : 'engine offline';

  return (
    <div className="panel engine-status">
      <div className="es-left">
        <span className={`status-dot ${status.connection}`} />
        <span>{label}</span>
      </div>
      <div className="es-right">
        <div className="es-stat">
          <span className="es-num">{status.commandCount}</span>
          <span className="es-label">commands</span>
        </div>
        <div className="es-stat">
          <span className="es-num">{status.actionCount}</span>
          <span className="es-label">actions</span>
        </div>
        <div className="es-stat">
          <span className="es-num">{status.activeCooldowns}</span>
          <span className="es-label">cooldowns active</span>
        </div>
      </div>
    </div>
  );
}
