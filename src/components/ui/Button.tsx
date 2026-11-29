import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-[#E83330] text-white hover:bg-[#C82320] active:bg-[#B01D1A] dark:bg-[#E83330] dark:text-white dark:hover:bg-[#C82320]',
  secondary:
    'bg-[#111111] text-white hover:bg-[#27272A] dark:bg-[#FAFAFA] dark:text-[#111111] dark:hover:bg-[#E4E4E7]',
  outline:
    'border border-[#111111] bg-[#FFFFFF] text-[#111111] hover:bg-[#111111] hover:text-white dark:border-[#FAFAFA] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#111111]',
  ghost:
    'text-[#52525B] hover:text-[#111111] hover:bg-[#F7F7F8] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] dark:hover:bg-[#141414]',
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'h-9 px-3.5 text-xs',
  md: 'h-10 px-5 text-sm',
  lg: 'h-12 px-6 text-sm',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-offset-[#0A0A0A] disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
