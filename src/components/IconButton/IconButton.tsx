import type { ReactNode } from 'react';
import './IconButton.css';

interface IconButtonProps {
  label: string;
  onClick: () => void;
  children: ReactNode;
}

export function IconButton({ label, onClick, children }: IconButtonProps) {
  return (
    <button className="icon-btn" onClick={onClick} title={label} aria-label={label}>
      {children}
    </button>
  );
}
