import React, { useId } from 'react';
import { siteConfig } from '../config/siteConfig';

export interface BrandLogoProps {
  className?: string;
}

export function BrandLogoMark() {
  const clipId = useId();

  return (
    <svg
      width="30"
      height="30"
      viewBox="107 365 294 294"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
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

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <BrandLogoMark />
      <span className="font-display text-lg font-bold tracking-[-0.012em] text-[#111111] dark:text-[#FAFAFA]">
        {siteConfig.brand.name}
        <span className="text-[#E83330]">.</span>
      </span>
    </span>
  );
}
