import React from 'react';
import { siteConfig } from '../config/siteConfig';
import type { LegalDocument } from '../types/site';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';

export interface LegalModalProps {
  docId: LegalDocument['id'] | null;
  onClose: () => void;
}

const EMAIL_TOKEN_REGEX = /(info\.copycat\.app@gmail\.com|careers\.copycat@gmail\.com)/g;

function renderTextWithEmailLinks(text: string): React.ReactNode {
  const parts = text.split(EMAIL_TOKEN_REGEX);
  return parts.map((part, idx) => {
    if (
      part === 'info.copycat.app@gmail.com' ||
      part === 'careers.copycat@gmail.com'
    ) {
      return (
        <a
          key={`${part}-${idx}`}
          href={`mailto:${part}`}
          className="font-medium text-[#111111] underline underline-offset-2 hover:text-[#E83330] dark:text-[#FAFAFA] dark:hover:text-[#E83330]"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function LegalModal({ docId, onClose }: LegalModalProps) {
  const doc = docId ? siteConfig.legalDocs[docId] : null;

  return (
    <Modal
      isOpen={Boolean(doc)}
      onClose={onClose}
      title={doc?.title ?? ''}
      subtitle={doc?.updatedAt}
    >
      {doc && (
        <div className="space-y-6">
          <p className="font-medium text-[#111111] dark:text-[#FAFAFA]">
            {doc.summary}
          </p>
          <div className="space-y-5">
            {doc.sections.map((section) => (
              <div key={section.heading}>
                <h3 className="text-sm font-bold text-[#111111] dark:text-[#FAFAFA]">
                  {section.heading}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {renderTextWithEmailLinks(section.body)}
                </p>
              </div>
            ))}
          </div>
          <div className="flex justify-end border-t border-[#EAEAEA] pt-4 dark:border-[#262626]">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
