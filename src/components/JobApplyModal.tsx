import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { buildCareerFormUrl, siteConfig } from '../config/siteConfig';
import { trackGoogleFormRedirect } from '../lib/analytics';
import type { CareerRole } from '../types/site';
import { Modal } from './ui/Modal';

export interface JobApplyModalProps {
  isOpen: boolean;
  role: CareerRole | null;
  onClose: () => void;
}

export function JobApplyModal({ isOpen, role, onClose }: JobApplyModalProps) {
  if (!role) return null;

  const careersEmail = siteConfig.careers.contactEmail;
  const applyUrl = buildCareerFormUrl(role.title);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={role.title}
      subtitle={`${role.department} · ${role.location} · ${role.type}`}
    >
      <div className="space-y-6">
        <p className="text-sm leading-relaxed text-[#111111] dark:text-[#FAFAFA]">
          {role.summary}
        </p>

        <div>
          <h3 className="text-xs font-semibold tracking-wide text-[#111111] dark:text-[#FAFAFA]">
            Responsibilities
          </h3>
          <ul className="mt-2.5 space-y-2 text-sm text-[#52525B] dark:text-[#A1A1AA]">
            {role.responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E83330]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-wide text-[#111111] dark:text-[#FAFAFA]">
            Requirements
          </h3>
          <ul className="mt-2.5 space-y-2 text-sm text-[#52525B] dark:text-[#A1A1AA]">
            {role.requirements.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111] dark:bg-[#FAFAFA]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Action Bar — Live Pre-filled Google Forms Redirect */}
        <div className="border-t border-[#EAEAEA] pt-5 dark:border-[#262626]">
          <a
            href={applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackGoogleFormRedirect({
                formType: 'careers',
                source: 'careers_role_modal',
                roleTitle: role.title,
                url: applyUrl,
              })
            }
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#E83330] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#C82320] active:bg-[#B01D1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] sm:w-auto dark:focus-visible:ring-offset-[#141414]"
          >
            <span>Apply on Google Forms</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <p className="mt-2.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
            Opens Google Forms with this role pre-filled. Questions?{' '}
            <a
              href={`mailto:${careersEmail}`}
              className="font-semibold text-[#111111] underline underline-offset-2 hover:text-[#E83330] dark:text-[#FAFAFA] dark:hover:text-[#E83330]"
            >
              {careersEmail}
            </a>
          </p>
        </div>
      </div>
    </Modal>
  );
}
