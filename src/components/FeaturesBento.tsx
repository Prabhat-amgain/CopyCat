import React, { useState } from 'react';
import {
  BatteryCharging,
  CircleDot,
  ScanText,
  Scissors,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import type { IconKey } from '../types/site';

const iconMap: Record<IconKey, React.ComponentType<{ className?: string }>> = {
  zap: Zap,
  scan: ScanText,
  scissors: Scissors,
  shield: ShieldCheck,
  circleDot: CircleDot,
  batteryCharging: BatteryCharging,
};

export function FeaturesBento() {
  const [activeTabId, setActiveTabId] = useState(
    siteConfig.features.tabs[0]?.id ?? 'native-ui'
  );

  const activeTab =
    siteConfig.features.tabs.find((t) => t.id === activeTabId) ??
    siteConfig.features.tabs[0];
  const ActiveIcon = iconMap[activeTab.icon];

  return (
    <section
      id="features"
      className="scroll-mt-20 border-b border-[#EAEAEA] bg-[#F7F7F8] py-16 sm:py-24 dark:border-[#262626] dark:bg-[#111111]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-[#FAFAFA]"
            style={{ textWrap: 'balance' }}
          >
            {siteConfig.features.heading}
          </h2>
        </div>

        {/* Horizontal Tab Bar with 2px Signal Red Active Underline */}
        <div
          role="tablist"
          aria-label="CopyCat capabilities"
          className="mt-10 flex items-center gap-6 overflow-x-auto border-b border-[#EAEAEA] dark:border-[#262626]"
        >
          {siteConfig.features.tabs.map((tab) => {
            const isSelected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTabId(tab.id)}
                className={`relative shrink-0 whitespace-nowrap pb-3.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] cursor-pointer ${
                  isSelected
                    ? 'text-[#111111] dark:text-[#FAFAFA]'
                    : 'text-[#52525B] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                }`}
              >
                {tab.tabLabel}
                {isSelected && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#E83330]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Two-Column Tab Detail Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeTab.id}`}
          aria-labelledby={`tab-${activeTab.id}`}
          className="mt-10 grid items-center gap-10 lg:grid-cols-12"
        >
          <div className="min-w-0 lg:col-span-6">
            <h3
              className="font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#FAFAFA]"
              style={{ textWrap: 'balance' }}
            >
              {activeTab.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {activeTab.description}
            </p>
          </div>

          {/* Clean Technical Schematic Card */}
          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] p-6 dark:border-[#262626] dark:bg-[#141414]">
              <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-4 dark:border-[#262626]">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#111111] text-white dark:bg-[#FAFAFA] dark:text-[#111111]">
                    <ActiveIcon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#111111] dark:text-[#FAFAFA]">
                    {activeTab.schematicTitle}
                  </span>
                </div>
                <span
                  className="inline-block h-2 w-2 rounded-full bg-[#E83330]"
                  aria-hidden="true"
                />
              </div>

              <dl className="mt-4 divide-y divide-[#EAEAEA] dark:divide-[#262626]">
                {activeTab.schematicRows.map((row) => (
                  <div
                    key={row.key}
                    className="flex items-center justify-between gap-4 py-3 text-xs sm:text-sm"
                  >
                    <dt className="text-[#52525B] dark:text-[#A1A1AA]">{row.key}</dt>
                    <dd className="font-mono font-medium text-[#111111] text-right tabular-nums dark:text-[#FAFAFA]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
