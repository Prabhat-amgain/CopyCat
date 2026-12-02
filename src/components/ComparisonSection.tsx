import React from 'react';
import { Check, Minus } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function ComparisonSection() {
  return (
    <section
      id="comparison"
      className="scroll-mt-20 border-b border-[#EAEAEA] bg-[#F7F7F8] py-16 sm:py-24 dark:border-[#262626] dark:bg-[#111111]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-[#FAFAFA]"
            style={{ textWrap: 'balance' }}
          >
            {siteConfig.comparison.heading}
          </h2>
        </div>

        <div className="mt-10 overflow-x-auto rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#141414]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#EAEAEA] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#0A0A0A]">
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold tracking-wide text-[#52525B] dark:text-[#A1A1AA]"
                >
                  {siteConfig.comparison.columns.criterion}
                </th>
                <th
                  scope="col"
                  className="bg-[#111111] px-5 py-4 text-xs font-bold text-white dark:bg-[#1F1F1F] dark:text-[#FAFAFA]"
                >
                  {siteConfig.comparison.columns.copyCat}
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]"
                >
                  {siteConfig.comparison.columns.screenshotOcr}
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]"
                >
                  {siteConfig.comparison.columns.manualRetype}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA] dark:divide-[#262626]">
              {siteConfig.comparison.rows.map((row) => (
                <tr key={row.criterion}>
                  <th
                    scope="row"
                    className="px-5 py-4 font-medium text-[#111111] dark:text-[#FAFAFA]"
                  >
                    {row.criterion}
                  </th>
                  <td className="bg-[#F7F7F8] px-5 py-4 font-semibold text-[#111111] tabular-nums dark:bg-[#1A1A1A] dark:text-[#FAFAFA]">
                    <span className="inline-flex items-center gap-2">
                      <Check
                        className="h-4 w-4 shrink-0 text-[#E83330]"
                        aria-hidden="true"
                      />
                      <span>{row.copyCat}</span>
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[#52525B] tabular-nums dark:text-[#A1A1AA]">
                    {row.screenshotOcr}
                  </td>
                  <td className="px-5 py-4 text-[#52525B] tabular-nums dark:text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-1.5">
                      <Minus className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
                      <span>{row.manualRetype}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
