import React from 'react';

interface MicroLabelProps {
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}

export const MicroLabel: React.FC<MicroLabelProps> = ({
  children,
  dot = false,
  className = '',
}) => {
  return (
    <span className={`rx-micro-label inline-flex items-center gap-2 ${className}`}>
      {dot && (
        <span
          className="h-1.5 w-1.5 rounded-full bg-rx-ember animate-pulse"
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </span>
  );
};
