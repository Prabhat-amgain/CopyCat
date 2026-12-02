import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export interface HowItWorksProps {
  onOpenGuide?: () => void;
}

export function HowItWorks({ onOpenGuide }: HowItWorksProps) {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-b border-[#EAEAEA] bg-[#FFFFFF] py-16 sm:py-24 dark:border-[#262626] dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2
              className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-[#FAFAFA]"
              style={{ textWrap: 'balance' }}
            >
              {siteConfig.howItWorks.heading}
            </h2>
          </div>

          {onOpenGuide && (
            <button
              type="button"
              onClick={onOpenGuide}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xs text-sm font-semibold text-[#E83330] transition-colors hover:text-[#C82320] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] sm:self-auto cursor-pointer"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Read User Guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Open 3-Column Editorial Workflow */}
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {siteConfig.howItWorks.steps.map((step) => (
            <div
              key={step.number}
              className="border-t border-[#EAEAEA] pt-6 dark:border-[#262626]"
            >
              <span className="font-display text-3xl font-bold tracking-[-0.014em] text-[#E83330] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-[#111111] dark:text-[#FAFAFA]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#52525B] dark:text-[#A1A1AA]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
