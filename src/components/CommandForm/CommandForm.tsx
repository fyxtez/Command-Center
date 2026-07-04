import { useEffect, useState } from 'react';
import type { CommandConfig, NewCommandInput } from '../../types';
import './CommandForm.css';

interface CommandFormProps {
  initial?: CommandConfig | null;
  onSubmit: (input: NewCommandInput) => void;
  onCancel: () => void;
}

export function CommandForm({ initial, onSubmit, onCancel }: CommandFormProps) {
  const [name, setName] = useState('');
  const [aliases, setAliases] = useState('');
  const [cooldown, setCooldown] = useState(15);
  const [threshold, setThreshold] = useState(85);

  useEffect(() => {
    if (initial) {
      setName(initial.name);
      setAliases(initial.aliases.join(', '));
      setCooldown(initial.cooldownSeconds);
      setThreshold(Math.round(initial.threshold * 100));
    } else {
      setName('');
      setAliases('');
      setCooldown(15);
      setThreshold(85);
    }
  }, [initial]);

  function handleSubmit() {
    const aliasList = aliases
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean);

    if (!name.trim() || aliasList.length === 0) return;

    onSubmit({
      name: name.trim(),
      aliases: aliasList,
      cooldownSeconds: cooldown,
      threshold: threshold / 100,
    });
  }

  return (
    <div className="command-form">
      <div className="form-row">
        <label className="form-label">display name</label>
        <input
          className="form-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Mute Slack"
        />
      </div>

      <div className="form-row">
        <label className="form-label">voice aliases (comma separated)</label>
        <input
          className="form-input"
          value={aliases}
          onChange={(e) => setAliases(e.target.value)}
          placeholder="mute slack, silence slack"
        />
      </div>

      <div className="form-row">
        <label className="form-label">cooldown (seconds)</label>
        <input
          className="form-input"
          type="number"
          min={0}
          value={cooldown}
          onChange={(e) => setCooldown(Number(e.target.value))}
        />
      </div>

      <div className="form-row">
        <label className="form-label-plain">
          Execute when similarity ≥ <span>{threshold}</span>%
        </label>
        <input
          className="form-input"
          type="range"
          min={50}
          max={99}
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
        />
      </div>

      {/* TODO: Action ID is intentionally not exposed here — the backend
          should assign/derive it from the command name. Only surface it
          later if there's an actual need for users to see/edit it. */}

      <div className="form-actions">
        <button className="btn btn-primary" onClick={handleSubmit}>
          {initial ? 'save changes' : 'add command'}
        </button>
        <button className="btn" onClick={onCancel}>
          cancel
        </button>
      </div>
    </div>
  );
}
