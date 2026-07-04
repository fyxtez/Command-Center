import { IconButton } from '../IconButton/IconButton';
import { HistoryIcon, SettingsIcon } from '../icons/Icons';
import './Toolbar.css';

interface ToolbarProps {
  onOpenHistory: () => void;
  onOpenSettings: () => void;
}

export function Toolbar({ onOpenHistory, onOpenSettings }: ToolbarProps) {
  return (
    <div className="toolbar">
      <IconButton label="History" onClick={onOpenHistory}>
        <HistoryIcon />
      </IconButton>
      <IconButton label="Settings" onClick={onOpenSettings}>
        <SettingsIcon />
      </IconButton>
    </div>
  );
}
