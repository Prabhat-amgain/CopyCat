import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  tone?: 'neutral' | 'accent';
  className?: string;
}

/**
 * Quiet typographic label primitive in monochrome + Signal Red.
 */
export function Badge({ children, tone = 'neutral', className = '' }: BadgeProps) {
  const toneClass =
    tone === 'accent'
      ? 'text-[#E83330]'
      : 'text-[#52525B] dark:text-[#A1A1AA]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium tabular-nums ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
