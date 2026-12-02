import React from 'react';
import { siteConfig } from '../config/siteConfig';

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-b border-[#EAEAEA] bg-[#FFFFFF] py-16 sm:py-24 dark:border-[#262626] dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-[#FAFAFA]"
            style={{ textWrap: 'balance' }}
          >
            {siteConfig.howItWorks.heading}
          </h2>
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
