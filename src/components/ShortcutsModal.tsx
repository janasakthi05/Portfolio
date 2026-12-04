import React from 'react';
import { X } from 'lucide-react';
import { FocusTrapModal } from './FocusTrapModal';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { key: 'C', description: 'Open or close Chapters index' },
  { key: 'P', description: 'Jump directly to Featured Presentations (Projects)' },
  { key: 'Esc', description: 'Close any open modal, lightbox, or drawer' },
  { key: '← / →', description: 'Previous / next certificate inside lightbox' },
  { key: 'action', description: 'Type "action" anywhere for a director surprise' },
];

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ isOpen, onClose }) => {
  return (
    <FocusTrapModal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel="Keyboard shortcuts"
      maxWidthClass="max-w-md"
    >
      <div className="p-6">
        <div className="flex items-center justify-between border-b border-bone/10 pb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber-projector">
              PROJECTION BOOTH
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-bone">
              Keyboard Shortcuts
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortcuts"
            className="rounded-full border border-bone/15 p-1.5 text-bone/75 transition hover:border-amber-projector hover:text-amber-projector"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ul className="mt-4 space-y-3">
          {SHORTCUTS.map((item) => (
            <li
              key={item.key}
              className="flex items-center justify-between gap-4 rounded border border-bone/10 bg-void/60 px-3.5 py-2.5"
            >
              <span className="text-xs text-bone/80">{item.description}</span>
              <kbd className="shrink-0 rounded border border-amber-projector/40 bg-charcoal px-2.5 py-1 font-mono text-[11px] text-amber-projector">
                {item.key}
              </kbd>
            </li>
          ))}
        </ul>
      </div>
    </FocusTrapModal>
  );
};
