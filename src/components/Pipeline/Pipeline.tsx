import type { PipelineStageId, PipelineState } from '../../types';
import './Pipeline.css';

const STAGES: { id: PipelineStageId; label: string }[] = [
  { id: 'voice', label: 'voice' },
  { id: 'stt', label: 'stt' },
  { id: 'normalize', label: 'normalize' },
  { id: 'match', label: 'match' },
  { id: 'cooldown', label: 'cooldown' },
  { id: 'execute', label: 'execute' },
  { id: 'history', label: 'history' },
];

interface PipelineProps {
  state: PipelineState;
}

// TODO: decide the exact semantics with the backend — right now
// `activeStage` is treated as "this single stage is lit", not "everything
// up to and including this stage is lit". If the engine instead wants to
// show the whole completed path, this component will need a stage index
// comparison instead of an equality check.
export function Pipeline({ state }: PipelineProps) {
  return (
    <div className="pipeline">
      {STAGES.map((stage) => {
        const isRejected = state.rejectedStage === stage.id;
        const isActive = !isRejected && state.activeStage === stage.id;
        const cls = isRejected ? 'rejected' : isActive ? 'active' : '';

        return (
          <div key={stage.id} className={`stage ${cls}`}>
            <div className="stage-line" />
            <div className="stage-node" />
            <div className="stage-label">{stage.label}</div>
          </div>
        );
      })}
    </div>
  );
}
