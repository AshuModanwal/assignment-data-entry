import React, { useState, useRef, useEffect } from 'react';
import './ActionMenu.css';

interface ActionMenuProps {
  onEdit: () => void;
  onDelete: () => void;
}

export function ActionMenu({ onEdit, onDelete }: ActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="action-menu-container" ref={menuRef}>
      <button
        className="action-menu-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Actions"
      >
        <span className="action-menu-dots">⋯</span>
      </button>
      {isOpen && (
        <div className="action-menu-dropdown">
          <button className="action-menu-item" onClick={() => { onEdit(); setIsOpen(false); }}>
            Edit
          </button>
          <button className="action-menu-item danger" onClick={() => { onDelete(); setIsOpen(false); }}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

