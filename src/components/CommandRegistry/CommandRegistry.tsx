import { CommandCard } from '../CommandCard/CommandCard';
import type { CommandConfig } from '../../types';
import './CommandRegistry.css';

interface CommandRegistryProps {
  commands: CommandConfig[];
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onRemove: (id: string) => void;
}

export function CommandRegistry({ commands, onToggle, onEdit, onRemove }: CommandRegistryProps) {
  if (commands.length === 0) {
    return <div className="empty-note">no commands configured yet</div>;
  }

  return (
    <div className="command-registry">
      {commands.map((command) => (
        <CommandCard
          key={command.id}
          command={command}
          onToggle={() => onToggle(command.id)}
          onEdit={() => onEdit(command.id)}
          onRemove={() => onRemove(command.id)}
        />
      ))}
    </div>
  );
}
