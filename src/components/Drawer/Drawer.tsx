import type { ReactNode } from 'react';
import { CloseIcon } from '../icons/Icons';
import './Drawer.css';

interface DrawerProps {
  open: boolean;
  title: string;
  onClose: () => void;
  headerExtra?: ReactNode;
  children: ReactNode;
}

export function Drawer({ open, title, onClose, headerExtra, children }: DrawerProps) {
  return (
    <div
      className={`overlay ${open ? 'open' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer">
        <div className="drawer-head">
          <div className="drawer-title">{title}</div>
          <div className="drawer-head-right">
            {headerExtra}
            <button className="close-btn" onClick={onClose} aria-label="Close">
              <CloseIcon />
            </button>
          </div>
        </div>
        <div className="drawer-body">{children}</div>
      </div>
    </div>
  );
}
