import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Info,
  Mail,
  Play,
  Search,
  X,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  filterGuideSections,
  userGuideMeta,
  userGuideSections,
} from '../config/userGuide';

export interface UserGuidePageProps {
  onBackHome: () => void;
  onTryDemo: () => void;
}

export function UserGuidePage({ onBackHome, onTryDemo }: UserGuidePageProps) {
  const [query, setQuery] = useState('');

  const filteredSections = useMemo(
    () => filterGuideSections(userGuideSections, query),
    [query]
  );

  const contactEmail = siteConfig.brand.contactEmail;

  const scrollToChapter = (sectionId: string) => {
    const el = document.getElementById(`guide-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FFFFFF] text-[#111111] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]">
      {/* 1. Editorial Header */}
      <section className="border-b border-[#EAEAEA] py-12 sm:py-16 dark:border-[#262626]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-xs text-[13px] font-semibold text-[#52525B] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to {siteConfig.brand.name}</span>
          </button>

          <div className="mt-7 flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-wide">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#E83330]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{userGuideMeta.eyebrow}</span>
            </span>
            <span className="text-[#52525B]/50 dark:text-[#A1A1AA]/50" aria-hidden="true">
              ·
            </span>
            <span className="text-[#52525B] dark:text-[#A1A1AA]">
              {userGuideMeta.androidSupport}
            </span>
          </div>

          <h1
            className="mt-3 font-display font-bold tracking-[-0.022em] text-[#111111] dark:text-[#FAFAFA]"
            style={{
              fontSize: 'clamp(2.35rem, 4.2vw, 3.6rem)',
              lineHeight: 1.08,
            }}
          >
            {userGuideMeta.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-[1.75] text-[#52525B] sm:text-[1.125rem] dark:text-[#A1A1AA]">
            {userGuideMeta.subtitle}
          </p>

          {/* Instant Search Filter */}
          <div className="mt-8 max-w-md">
            <label htmlFor="guide-search" className="sr-only">
              Search User Guide topics
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
                aria-hidden="true"
              />
              <input
                id="guide-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search setup, Xiaomi, OCR, Smart Chips, Lens..."
                className="h-11 w-full rounded-md border border-[#D4D4D8] bg-[#FFFFFF] pl-10 pr-9 text-[15px] text-[#111111] placeholder:text-[#71717A] transition-colors focus:border-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#333333] dark:bg-[#141414] dark:text-[#FAFAFA] dark:placeholder:text-[#71717A] dark:focus:border-[#FAFAFA]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear guide search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#71717A] hover:text-[#111111] dark:hover:text-[#FAFAFA] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Two-Column Documentation Body */}
      <section className="border-b border-[#EAEAEA] bg-[#F7F7F8] py-14 sm:py-20 dark:border-[#262626] dark:bg-[#111111]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Sticky Table of Contents (Desktop) */}
            <aside className="lg:sticky lg:top-24 lg:col-span-3">
              <div className="rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] p-4 sm:p-5 dark:border-[#262626] dark:bg-[#141414]">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#52525B] uppercase dark:text-[#A1A1AA]">
                  On this page
                </p>
                <nav aria-label="User Guide chapters" className="mt-3.5 space-y-1">
                  {userGuideSections.map((section) => {
                    const isVisible = filteredSections.some((s) => s.id === section.id);
                    return (
                      <button
                        key={section.id}
                        type="button"
                        disabled={!isVisible}
                        onClick={() => scrollToChapter(section.id)}
                        className={`flex w-full items-baseline gap-2.5 rounded-md px-2.5 py-2 text-left text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] ${
                          isVisible
                            ? 'text-[#111111] hover:bg-[#F7F7F8] hover:text-[#E83330] dark:text-[#E4E4E7] dark:hover:bg-[#1C1C21] dark:hover:text-[#E83330] cursor-pointer'
                            : 'text-[#A1A1AA] opacity-45 cursor-not-allowed dark:text-[#52525B]'
                        }`}
                      >
                        <span className="font-mono text-[11px] font-semibold text-[#E83330] tabular-nums">
                          {section.number}
                        </span>
                        <span className="leading-[1.45]">{section.title}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Main Chapters Column */}
            <div className="min-w-0 space-y-8 lg:col-span-9">
              {filteredSections.length === 0 ? (
                <div className="rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] p-10 text-center dark:border-[#262626] dark:bg-[#141414]">
                  <p className="text-[15px] font-medium text-[#52525B] dark:text-[#A1A1AA]">
                    No guide sections match &ldquo;{query}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-3 text-sm font-semibold text-[#E83330] hover:underline cursor-pointer"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                filteredSections.map((section) => (
                  <article
                    key={section.id}
                    id={`guide-${section.id}`}
                    className="scroll-mt-24 rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] p-6 sm:p-9 dark:border-[#262626] dark:bg-[#141414]"
                  >
                    <div className="border-b border-[#EAEAEA] pb-6 dark:border-[#262626]">
                      <span className="font-mono text-xs font-bold tracking-wider text-[#E83330] tabular-nums">
                        CHAPTER {section.number}
                      </span>
                      <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] leading-[1.2] text-[#111111] sm:text-[1.8rem] dark:text-[#FAFAFA]">
                        {section.title}
                      </h2>
                      <p className="mt-3 max-w-[65ch] text-[15.5px] leading-[1.75] text-[#52525B] sm:text-base dark:text-[#A1A1AA]">
                        {section.summary}
                      </p>
                    </div>

                    <div className="mt-7 space-y-8">
                      {section.subsections.map((sub) => (
                        <div key={sub.title} className="space-y-4">
                          <h3 className="font-display text-[1.0625rem] font-semibold tracking-[-0.012em] leading-[1.3] text-[#111111] sm:text-[1.1875rem] dark:text-[#FAFAFA]">
                            {sub.title}
                          </h3>

                          {sub.intro && (
                            <p className="max-w-[65ch] text-[15.5px] leading-[1.75] text-[#52525B] sm:text-base dark:text-[#A1A1AA]">
                              {sub.intro}
                            </p>
                          )}

                          {sub.orderedSteps && (
                            <ol className="max-w-[65ch] space-y-3">
                              {sub.orderedSteps.map((step, idx) => (
                                <li
                                  key={step}
                                  className="flex items-start gap-3.5 text-[15.5px] leading-[1.75] text-[#111111] sm:text-base dark:text-[#E4E4E7]"
                                >
                                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#111111] font-mono text-[11px] font-bold text-white tabular-nums dark:bg-[#FAFAFA] dark:text-[#111111]">
                                    {idx + 1}
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ol>
                          )}

                          {sub.colorPresets && (
                            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                              {sub.colorPresets.map((preset) => (
                                <div
                                  key={preset.name}
                                  className="flex items-center gap-2.5 rounded-md border border-[#EAEAEA] bg-[#F7F7F8] px-3 py-2.5 dark:border-[#262626] dark:bg-[#0A0A0A]"
                                >
                                  <span
                                    className="h-4 w-4 shrink-0 rounded-full border border-black/15 dark:border-white/20"
                                    style={{ backgroundColor: preset.hex }}
                                    aria-hidden="true"
                                  />
                                  <div className="min-w-0">
                                    <p className="truncate text-[13px] font-semibold text-[#111111] dark:text-[#FAFAFA]">
                                      {preset.name}
                                    </p>
                                    {preset.note && (
                                      <p className="truncate text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                                        {preset.note}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {sub.bullets && (
                            <ul className="max-w-[65ch] space-y-3 text-[15.5px] leading-[1.75] text-[#52525B] sm:text-base dark:text-[#A1A1AA]">
                              {sub.bullets.map((bullet) => (
                                <li key={bullet.text} className="flex items-start gap-3">
                                  <span
                                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E83330]"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    {bullet.label && (
                                      <strong className="font-semibold text-[#111111] dark:text-[#FAFAFA]">
                                        {bullet.label}:{' '}
                                      </strong>
                                    )}
                                    {bullet.text}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {sub.table && (
                            <div className="overflow-x-auto rounded-md border border-[#EAEAEA] dark:border-[#262626]">
                              <table className="w-full min-w-[520px] border-collapse text-left text-[14px] sm:text-[15px]">
                                <thead>
                                  <tr className="border-b border-[#EAEAEA] bg-[#F7F7F8] dark:border-[#262626] dark:bg-[#0A0A0A]">
                                    <th className="px-4 py-3.5 font-display text-xs font-semibold tracking-wide text-[#52525B] uppercase dark:text-[#A1A1AA]">
                                      Setting
                                    </th>
                                    <th className="px-4 py-3.5 font-display text-xs font-semibold tracking-wide text-[#52525B] uppercase dark:text-[#A1A1AA]">
                                      Default
                                    </th>
                                    <th className="px-4 py-3.5 font-display text-xs font-semibold tracking-wide text-[#52525B] uppercase dark:text-[#A1A1AA]">
                                      What It Does
                                    </th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-[#EAEAEA] dark:divide-[#262626]">
                                  {sub.table.map((row) => (
                                    <tr key={row.setting}>
                                      <td className="px-4 py-3.5 font-semibold text-[#111111] whitespace-nowrap dark:text-[#FAFAFA]">
                                        {row.setting}
                                      </td>
                                      <td className="px-4 py-3.5 font-mono text-[13px] font-semibold text-[#E83330] whitespace-nowrap">
                                        {row.defaultValue}
                                      </td>
                                      <td className="px-4 py-3.5 leading-[1.65] text-[#52525B] dark:text-[#A1A1AA]">
                                        {row.description}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}

                          {sub.callout && (
                            <div className="flex items-start gap-3.5 rounded-md border border-[#EAEAEA] bg-[#F7F7F8] p-4 sm:p-5 dark:border-[#262626] dark:bg-[#0A0A0A]">
                              <Info
                                className="mt-1 h-4 w-4 shrink-0 text-[#E83330]"
                                aria-hidden="true"
                              />
                              <div className="min-w-0 max-w-[62ch] text-[14.5px] leading-[1.7] sm:text-[15px]">
                                <p className="font-display font-semibold text-[#111111] dark:text-[#FAFAFA]">
                                  {sub.callout.title}
                                </p>
                                <p className="mt-1 text-[#52525B] dark:text-[#A1A1AA]">
                                  {sub.callout.body}
                                </p>
                              </div>
                            </div>
                          )}

                          {sub.faqs && (
                            <div className="divide-y divide-[#EAEAEA] rounded-md border border-[#EAEAEA] dark:divide-[#262626] dark:border-[#262626]">
                              {sub.faqs.map((faq) => (
                                <div key={faq.question} className="p-5 sm:p-6">
                                  <h4 className="font-display text-[15.5px] font-semibold tracking-[-0.01em] leading-[1.4] text-[#111111] sm:text-[1.0625rem] dark:text-[#FAFAFA]">
                                    {faq.question}
                                  </h4>
                                  <p className="mt-2 max-w-[65ch] text-[15px] leading-[1.75] text-[#52525B] sm:text-[15.5px] dark:text-[#A1A1AA]">
                                    {faq.answer}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </article>
                ))
              )}

              {/* Bottom Action Card */}
              <div className="flex flex-col justify-between gap-5 rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] p-6 sm:flex-row sm:items-center sm:p-7 dark:border-[#262626] dark:bg-[#141414]">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold tracking-[-0.012em] text-[#111111] dark:text-[#FAFAFA]">
                    Want to try these gestures right now?
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-[1.7] text-[#52525B] dark:text-[#A1A1AA]">
                    Test the floating dot, top/bottom toolbar, OCR toggle, and Partial Text Selection in our interactive simulator, or email{' '}
                    <a
                      href={`mailto:${contactEmail}`}
                      className="font-semibold text-[#111111] underline underline-offset-2 hover:text-[#E83330] dark:text-[#FAFAFA] dark:hover:text-[#E83330]"
                    >
                      {contactEmail}
                    </a>
                    .
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onTryDemo}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md bg-[#E83330] px-4 text-[13px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#C82320] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Try Live Demo</span>
                  </button>
                  <a
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent('CopyCat Support Question')}`}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#111111] bg-[#FFFFFF] px-4 text-[13px] font-semibold text-[#111111] whitespace-nowrap transition-colors hover:bg-[#111111] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#FAFAFA] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#111111]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email Support</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
