import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { buildCareerFormUrl, siteConfig } from '../config/siteConfig';
import { trackGoogleFormRedirect } from '../lib/analytics';
import { filterCareerRoles } from '../lib/careersFilter';
import type {
  CareerDepartment,
  CareerEmploymentType,
  CareerRole,
} from '../types/site';
import { JobApplyModal } from './JobApplyModal';

export interface CareersPageProps {
  onBackHome: () => void;
}

export function CareersPage({ onBackHome }: CareersPageProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<
    'All' | CareerDepartment
  >('All');
  const [selectedType, setSelectedType] = useState<'All' | CareerEmploymentType>(
    'All'
  );
  const [activeRole, setActiveRole] = useState<CareerRole | null>(null);
  const [copiedCareersEmail, setCopiedCareersEmail] = useState(false);

  const careersEmail = siteConfig.careers.contactEmail;

  const filteredRoles = useMemo(
    () =>
      filterCareerRoles(
        siteConfig.careers.roles,
        selectedDepartment,
        selectedType
      ),
    [selectedDepartment, selectedType]
  );

  const handleCopyCareersEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(careersEmail);
      }
    } catch {
      // Clipboard fallback
    }
    setCopiedCareersEmail(true);
    setTimeout(() => setCopiedCareersEmail(false), 2000);
  };

  return (
    <div className="bg-[#FFFFFF] text-[#111111] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]">
      {/* 1. Minimal Header */}
      <section className="border-b border-[#EAEAEA] py-12 sm:py-16 dark:border-[#262626]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#52525B] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] rounded-xs dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {siteConfig.brand.name}</span>
          </button>

          <h1
            className="mt-8 font-display font-bold tracking-[-0.018em] text-[#111111] dark:text-[#FAFAFA]"
            style={{
              fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
              lineHeight: 1.08,
            }}
          >
            {siteConfig.careers.headline}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#52525B] sm:text-lg dark:text-[#A1A1AA]">
            {siteConfig.careers.subheadline}
          </p>
        </div>
      </section>

      {/* 2. Open Roles List */}
      <section className="border-b border-[#EAEAEA] bg-[#F7F7F8] py-14 sm:py-20 dark:border-[#262626] dark:bg-[#111111]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#EAEAEA] pb-6 sm:flex-row sm:items-center dark:border-[#262626]">
            {/* Department Filter */}
            <div
              role="group"
              aria-label="Filter by department"
              className="flex flex-wrap items-center gap-1.5"
            >
              {siteConfig.careers.departments.map((dept) => {
                const active = selectedDepartment === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedDepartment(dept)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#111111] text-white dark:bg-[#FAFAFA] dark:text-[#111111]'
                        : 'bg-[#FFFFFF] text-[#52525B] border border-[#EAEAEA] hover:text-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>

            {/* Employment Type Filter */}
            <div
              role="group"
              aria-label="Filter by role type"
              className="flex flex-wrap items-center gap-1.5"
            >
              {siteConfig.careers.employmentTypes.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedType(type)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#E83330] text-white'
                        : 'bg-[#FFFFFF] text-[#52525B] border border-[#EAEAEA] hover:text-[#111111] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crisp Horizontal Role Rows */}
          <div className="divide-y divide-[#EAEAEA] border-b border-[#EAEAEA] dark:divide-[#262626] dark:border-[#262626]">
            {filteredRoles.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]">
                  No open roles match this filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDepartment('All');
                    setSelectedType('All');
                  }}
                  className="mt-3 text-xs font-semibold text-[#E83330] hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredRoles.map((role) => (
                <div
                  key={role.id}
                  className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <h2 className="font-display text-base font-bold text-[#111111] sm:text-lg dark:text-[#FAFAFA]">
                      {role.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                      {role.type} · {role.location}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-4 self-start sm:self-center">
                    <button
                      type="button"
                      onClick={() => setActiveRole(role)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#E83330] transition-colors hover:text-[#C82320] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] rounded-xs cursor-pointer"
                    >
                      <span>View Role</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={buildCareerFormUrl(role.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackGoogleFormRedirect({
                          formType: 'careers',
                          source: 'careers_role_row',
                          roleTitle: role.title,
                          url: buildCareerFormUrl(role.title),
                        })
                      }
                      className="inline-flex h-8 items-center gap-1 rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#111111] whitespace-nowrap transition-colors hover:border-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#262626] dark:bg-[#141414] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]"
                    >
                      <span>Apply</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* 3. General Application Row */}
          <div className="mt-10 flex flex-col justify-between gap-5 rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] p-6 sm:flex-row sm:items-center dark:border-[#262626] dark:bg-[#141414]">
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold text-[#111111] dark:text-[#FAFAFA]">
                {siteConfig.careers.generalRole.title}
              </h3>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <span>{siteConfig.careers.generalRole.description}</span>
                <span aria-hidden="true">·</span>
                <a
                  href={`mailto:${careersEmail}`}
                  className="font-semibold text-[#111111] underline underline-offset-2 hover:text-[#E83330] dark:text-[#FAFAFA] dark:hover:text-[#E83330]"
                >
                  {careersEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyCareersEmail}
                  aria-label="Copy hiring email address"
                  className="inline-flex items-center gap-1 font-semibold text-[#111111] hover:text-[#E83330] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] rounded-xs dark:text-[#FAFAFA] dark:hover:text-[#E83330] cursor-pointer"
                >
                  {copiedCareersEmail ? (
                    <>
                      <Check className="h-3 w-3 text-[#E83330]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={buildCareerFormUrl('General Application')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackGoogleFormRedirect({
                  formType: 'careers',
                  source: 'careers_general_row',
                  roleTitle: 'General Application',
                  url: buildCareerFormUrl('General Application'),
                })
              }
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-md border border-[#111111] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#111111] whitespace-nowrap transition-colors duration-150 hover:bg-[#111111] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#FAFAFA] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#111111]"
            >
              <span>{siteConfig.careers.generalRole.ctaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <JobApplyModal
        isOpen={Boolean(activeRole)}
        role={activeRole}
        onClose={() => setActiveRole(null)}
      />
    </div>
  );
}
