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
      viewBox="107 365 294 294"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${sizeClass}`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="110" y="368" width="288" height="288" rx="68" />
        </clipPath>
      </defs>
      <image
        href="/assets/aistudio/image_5962eaca.png"
        x="0"
        y="0"
        width="1024"
        height="1024"
        clipPath={`url(#${clipId})`}
      />
      <rect
        x="110"
        y="368"
        width="288"
        height="288"
        rx="68"
        strokeWidth="6"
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
