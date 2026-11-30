import React from 'react';
import { siteConfig } from '../config/siteConfig';

export function Changelog() {
  const { heading, subheading, entries } = siteConfig.changelog;

  return (
    <section
      id="changelog"
      className="scroll-mt-16 border-b border-[#EAEAEA] bg-[#F7F7F8] py-16 sm:py-24 dark:border-[#262626] dark:bg-[#111111]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky-Free Header */}
          <div className="min-w-0 lg:col-span-4">
            <h2
              className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-[#FAFAFA]"
              style={{ textWrap: 'balance' }}
            >
              {heading}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#52525B] dark:text-[#A1A1AA]">
              {subheading}
            </p>
          </div>

          {/* Right Vertical Version Timeline */}
          <div className="min-w-0 lg:col-span-8">
            <ol className="relative border-l border-[#EAEAEA] pl-6 sm:pl-8 dark:border-[#262626]">
              {entries.map((entry, idx) => {
                const isUpcoming = entry.status === 'Upcoming';
                const isLast = idx === entries.length - 1;

                return (
                  <li
                    key={entry.version}
                    className={`relative ${isLast ? 'pb-0' : 'pb-10'}`}
                  >
                    {/* Timeline Node Marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[30px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2 sm:-left-[38px] ${
                        isUpcoming
                          ? 'border-[#E83330] bg-[#E83330]'
                          : 'border-[#111111] bg-[#FFFFFF] dark:border-[#FAFAFA] dark:bg-[#111111]'
                      }`}
                    />

                    {/* Unboxed Typographic Version & Status Metadata */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs tabular-nums">
                      <span className="font-semibold text-[#111111] dark:text-[#FAFAFA]">
                        {entry.version}
                      </span>
                      <span
                        className="text-[#52525B]/50 dark:text-[#A1A1AA]/50"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                      <span
                        className={
                          isUpcoming
                            ? 'font-semibold text-[#E83330]'
                            : 'font-medium text-[#52525B] dark:text-[#A1A1AA]'
                        }
                      >
                        {entry.status}
                      </span>
                      <span
                        className="text-[#52525B]/50 dark:text-[#A1A1AA]/50"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                      <span className="text-[#52525B] dark:text-[#A1A1AA]">
                        {entry.date}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-[#111111] sm:text-xl dark:text-[#FAFAFA]">
                      {entry.title}
                    </h3>

                    <p className="mt-1.5 text-[15px] leading-[1.65] text-[#52525B] dark:text-[#A1A1AA]">
                      {entry.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-sm leading-[1.6] text-[#52525B] dark:text-[#A1A1AA]">
                      {entry.changes.map((change) => (
                        <li key={change} className="flex items-start gap-2.5">
                          <span
                            className="mt-2.5 h-px w-3 shrink-0 bg-[#52525B]/60 dark:bg-[#A1A1AA]/60"
                            aria-hidden="true"
                          />
                          <span>{change}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
