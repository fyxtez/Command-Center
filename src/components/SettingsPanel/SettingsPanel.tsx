import { useState } from 'react';
import { CommandRegistry } from '../CommandRegistry/CommandRegistry';
import { CommandForm } from '../CommandForm/CommandForm';
import type { CommandConfig, NewCommandInput } from '../../types';
import './SettingsPanel.css';

interface SettingsPanelProps {
  commands: CommandConfig[];
  onAdd: (input: NewCommandInput) => void;
  onEdit: (id: string, input: NewCommandInput) => void;
  onRemove: (id: string) => void;
  onToggle: (id: string) => void;
}

export function SettingsPanel({ commands, onAdd, onEdit, onRemove, onToggle }: SettingsPanelProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const editingCommand = commands.find((c) => c.id === editingId) ?? null;

  function openAddForm() {
    setEditingId(null);
    setFormOpen(true);
  }

  function openEditForm(id: string) {
    setEditingId(id);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
  }

  function handleSubmit(input: NewCommandInput) {
    if (editingId) {
      onEdit(editingId, input);
    } else {
      onAdd(input);
    }
    closeForm();
  }

  return (
    <div className="settings-panel">
      <div className="drawer-section-title">command registry</div>

      {!formOpen && (
        <button className="btn btn-primary btn-block" onClick={openAddForm}>
          + new command
        </button>
      )}

      {formOpen && (
        <CommandForm initial={editingCommand} onSubmit={handleSubmit} onCancel={closeForm} />
      )}

      <CommandRegistry
        commands={commands}
        onToggle={onToggle}
        onEdit={openEditForm}
        onRemove={onRemove}
      />
    </div>
  );
}
