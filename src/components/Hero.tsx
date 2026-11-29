import React from 'react';
import { ArrowDownToLine, Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackDownloadCta } from '../lib/analytics';
import { Button } from './ui/Button';
import { InteractivePhoneDemo } from './InteractivePhoneDemo';

export interface HeroProps {
  onDownloadClick: () => void;
  onTryDemoClick: () => void;
  demoTriggerCount: number;
}

export function Hero({
  onDownloadClick,
  onTryDemoClick,
  demoTriggerCount,
}: HeroProps) {
  const version = siteConfig.product.version;

  return (
    <section
      id="top"
      className="relative border-b border-[#EAEAEA] bg-[#FFFFFF] pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20 dark:border-[#262626] dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="min-w-0 lg:col-span-7">
            <h1
              className="max-w-2xl font-display font-bold tracking-[-0.018em] text-[#111111] dark:text-[#FAFAFA]"
              style={{
                fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52525B] sm:text-lg dark:text-[#A1A1AA]">
              {siteConfig.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                size="lg"
                onClick={() => {
                  trackDownloadCta('hero', version);
                  onDownloadClick();
                }}
              >
                <ArrowDownToLine className="h-4 w-4" />
                {siteConfig.hero.primaryCtaPrefix} ({version})
              </Button>
              <Button variant="outline" size="lg" onClick={onTryDemoClick}>
                <Play className="h-4 w-4" />
                {siteConfig.hero.secondaryCta}
              </Button>
            </div>
          </div>

          {/* Right Interactive Simulator Column (keeps authentic Android blue overlay) */}
          <div className="min-w-0 lg:col-span-5">
            <InteractivePhoneDemo externalTriggerCount={demoTriggerCount} />
          </div>
        </div>

        {/* Ultra-compact 3-column stat strip */}
        <div className="mt-14 grid grid-cols-3 gap-4 border-t border-[#EAEAEA] pt-8 sm:gap-8 dark:border-[#262626]">
          {siteConfig.hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col border-[#EAEAEA] sm:border-r sm:last:border-r-0 sm:pr-6 dark:border-[#262626]"
            >
              <span className="font-display text-2xl font-bold tracking-[-0.015em] text-[#111111] tabular-nums sm:text-4xl dark:text-[#FAFAFA]">
                {stat.value}
              </span>
              <span className="mt-1 text-xs font-medium text-[#52525B] sm:text-sm dark:text-[#A1A1AA]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
