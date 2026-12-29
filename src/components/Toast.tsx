import React from 'react';

interface ToastProps {
  message: string | null;
  hasBottomNav?: boolean;
}

export const Toast: React.FC<ToastProps> = ({ message, hasBottomNav = false }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed left-1/2 -translate-x-1/2 z-50 w-max max-w-[calc(100vw-2rem)] sm:max-w-md px-4 py-2.5 rounded-full bg-surface-container-high border border-primary text-on-surface font-label text-label-sm shadow-lg animate-surface-enter ${
        hasBottomNav ? 'bottom-24 lg:bottom-8' : 'bottom-6'
      }`}
    >
      {message}
    </div>
  );
};
