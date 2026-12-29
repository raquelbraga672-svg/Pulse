import React from 'react';

interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
  label?: string;
}

export const Icon: React.FC<IconProps> = ({ name, className = '', filled = false, label }) => {
  return (
    <span
      className={`material-symbols-outlined ${filled ? 'is-filled' : ''} ${className}`}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    >
      {name}
    </span>
  );
};
