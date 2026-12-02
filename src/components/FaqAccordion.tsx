import React, { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export interface FaqAccordionProps {
  onOpenGuide?: () => void;
}

export function FaqAccordion({ onOpenGuide }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(
    siteConfig.faq.items[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-b border-[#EAEAEA] bg-[#F7F7F8] py-16 sm:py-24 dark:border-[#262626] dark:bg-[#111111]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2
            className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-[#FAFAFA]"
            style={{ textWrap: 'balance' }}
          >
            {siteConfig.faq.heading}
          </h2>

          {onOpenGuide && (
            <button
              type="button"
              onClick={onOpenGuide}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xs text-sm font-semibold text-[#E83330] transition-colors hover:text-[#C82320] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] sm:self-auto cursor-pointer"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Full User Guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-10 divide-y divide-[#EAEAEA] rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] dark:divide-[#262626] dark:border-[#262626] dark:bg-[#141414]">
          {siteConfig.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-sm font-semibold text-[#111111] transition-colors hover:bg-[#F7F7F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E83330] sm:px-6 sm:text-base dark:text-[#FAFAFA] dark:hover:bg-[#1A1A1A] cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#52525B] transition-transform duration-150 dark:text-[#A1A1AA] ${
                        isOpen ? 'rotate-180 text-[#E83330]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-5 text-[15px] leading-[1.7] text-[#52525B] sm:px-6 dark:text-[#A1A1AA]"
                  >
                    {item.answer.split(/(info\.copycat\.app@gmail\.com)/g).map((part, idx) =>
                      part === 'info.copycat.app@gmail.com' ? (
                        <a
                          key={idx}
                          href={`mailto:${part}`}
                          className="font-medium text-[#111111] underline underline-offset-2 hover:text-[#E83330] dark:text-[#FAFAFA] dark:hover:text-[#E83330]"
                        >
                          {part}
                        </a>
                      ) : (
                        <React.Fragment key={idx}>{part}</React.Fragment>
                      )
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
