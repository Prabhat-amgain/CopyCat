import React from 'react';
import { siteConfig } from '../config/siteConfig';
import type { LegalDocument, SiteRoute } from '../types/site';
import { BrandLogo } from './BrandLogo';

export interface FooterProps {
  onOpenLegalModal: (docId: LegalDocument['id']) => void;
  onOpenPressKit: () => void;
  onNavigate: (route: SiteRoute, href?: string) => void;
}

export function Footer({
  onOpenLegalModal,
  onOpenPressKit,
  onNavigate,
}: FooterProps) {
  return (
    <footer className="bg-[#FFFFFF] py-14 dark:bg-[#0A0A0A]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', '#top');
              }}
              className="inline-flex rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330]"
            >
              <BrandLogo size="lg" />
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {siteConfig.footer.description}
            </p>
            <p className="mt-4 text-xs text-[#52525B] dark:text-[#A1A1AA]">
              <a
                href={`mailto:${siteConfig.brand.contactEmail}`}
                className="hover:text-[#111111] hover:underline dark:hover:text-[#FAFAFA]"
              >
                {siteConfig.brand.contactEmail}
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {siteConfig.footer.columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-semibold tracking-wide text-[#111111] dark:text-[#FAFAFA]">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.modalId ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (link.modalId === 'press-kit') {
                              onOpenPressKit();
                            } else {
                              onOpenLegalModal(link.modalId!);
                            }
                          }}
                          className="text-left text-[#52525B] transition-colors hover:text-[#111111] hover:underline dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] cursor-pointer"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(link.route ?? 'home', link.href);
                          }}
                          className="text-[#52525B] transition-colors hover:text-[#111111] hover:underline dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-[#EAEAEA] pt-8 text-xs text-[#52525B] dark:border-[#262626] dark:text-[#A1A1AA]">
          <p>{siteConfig.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
