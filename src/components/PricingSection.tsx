import React from 'react';
import { Check } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackDownloadCta } from '../lib/analytics';
import { Button } from './ui/Button';

export interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-b border-[#EAEAEA] bg-[#F7F7F8] py-16 sm:py-24 dark:border-[#262626] dark:bg-[#111111]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-[#FAFAFA]"
            style={{ textWrap: 'balance' }}
          >
            {siteConfig.pricing.heading}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {siteConfig.pricing.tiers.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-lg border p-6 sm:p-8 ${
                tier.highlighted
                  ? 'border-[#E83330] bg-[#FFFFFF] dark:border-[#E83330] dark:bg-[#141414]'
                  : 'border-[#EAEAEA] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#141414]'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#111111] dark:text-[#FAFAFA]">
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span
                      className={`text-xs font-semibold ${
                        tier.highlighted
                          ? 'text-[#E83330]'
                          : 'text-[#52525B] dark:text-[#A1A1AA]'
                      }`}
                    >
                      {tier.badge}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm text-[#52525B] md:min-h-[2.5rem] dark:text-[#A1A1AA]">
                  {tier.tagline}
                </p>

                <div className="mt-6 border-b border-[#EAEAEA] pb-6 dark:border-[#262626]">
                  <div className="font-display text-4xl font-bold tracking-[-0.015em] text-[#111111] tabular-nums dark:text-[#FAFAFA]">
                    {tier.price}
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                    {tier.billingNote}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-[#111111] dark:text-[#E4E4E7]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E83330]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  variant={tier.highlighted ? 'primary' : 'outline'}
                  className="w-full"
                  onClick={() => {
                    if (tier.id === 'free-core') {
                      trackDownloadCta('pricing_free_core', siteConfig.product.version);
                    }
                    onSelectPlan(tier.name);
                  }}
                >
                  {tier.ctaLabel}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
