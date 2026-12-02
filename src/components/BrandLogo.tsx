import React, { useId } from 'react';
import { siteConfig } from '../config/siteConfig';

export interface BrandLogoProps {
  className?: string;
  size?: 'md' | 'lg';
}

export function BrandLogoMark({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const clipId = useId();
  const sizeClass =
    size === 'lg' ? 'h-11 w-11' : 'h-9 w-9 sm:h-10 sm:w-10';

  return (
    <svg
      width={size === 'lg' ? 44 : 40}
      height={size === 'lg' ? 44 : 40}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${sizeClass}`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="2" y="2" width="60" height="60" rx="15" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="2" y="2" width="60" height="60" fill="#111111" />
        <path d="M2 52 L20 14 L27 28 L33.5 18 L34.5 31 L29 62 L2 62 Z" fill="#52525B" />
        <path
          d="M5 62 L26.5 13 L31.5 24.5 L40.5 27.5 L43.5 34.5 L41.5 36.5 L44.5 39 L36.5 44.5 L32 44.5 L37.5 62 Z"
          fill="#FFFFFF"
        />
        <path d="M20 40 L32 44.5 L37.5 62 L29 62 Z" fill="#E4E4E7" />
        <path
          d="M29.5 28.8 L38.2 32.5 L36.2 34.8 C33.2 34.8 30.6 32.8 29.5 28.8 Z"
          fill="#111111"
        />
        <circle cx="52" cy="33.5" r="4.2" fill="#E83330" />
      </g>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        strokeWidth="1.5"
        className="stroke-transparent dark:stroke-[#262626]"
      />
    </svg>
  );
}

export function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const textClass =
    size === 'lg' ? 'text-2xl' : 'text-xl sm:text-[1.375rem]';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <BrandLogoMark size={size} />
      <span
        className={`font-display ${textClass} font-bold tracking-[-0.014em] text-[#111111] dark:text-[#FAFAFA]`}
      >
        {siteConfig.brand.name}
        <span className="text-[#E83330]">.</span>
      </span>
    </span>
  );
}
