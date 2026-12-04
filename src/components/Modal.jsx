import React from 'react';
import { useModal } from '../context/ModalContext';

export default function Modal() {
  const { modalConfig, hideModal } = useModal();

  if (!modalConfig) return null;

  const { type, message, onConfirm, onCancel, confirmText = 'OK', cancelText = 'Cancel' } = modalConfig;

  const handleConfirm = () => {
    if (onConfirm) onConfirm();
    hideModal();
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
    hideModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
      <div className="retro-card p-6 sm:p-8 max-w-md w-full animate-in zoom-in-95 duration-200">
        <div className="mb-5 sm:mb-6">
          <h3 className="text-lg sm:text-xl font-black uppercase tracking-widest text-[var(--color-fin-text)] mb-2">
            {type === 'confirm' ? 'Confirm Action' : 'Alert'}
          </h3>
          <p className="text-sm sm:text-base text-[var(--color-fin-muted)] leading-relaxed">
            {message}
          </p>
        </div>
        
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-6 sm:mt-8">
          {type === 'confirm' && (
            <button
              onClick={handleCancel}
              className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg border border-[var(--color-fin-border)] text-[var(--color-fin-muted)] hover:text-[var(--color-fin-text)] hover:border-[var(--color-fin-accent)] font-bold uppercase tracking-wider text-xs sm:text-sm transition-colors"
            >
              {cancelText}
            </button>
          )}
          <button
            onClick={handleConfirm}
            className="retro-btn text-xs sm:text-sm"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
