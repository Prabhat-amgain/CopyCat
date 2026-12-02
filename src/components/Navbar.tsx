import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackDownloadCta } from '../lib/analytics';
import type { SiteRoute } from '../types/site';
import { BrandLogo } from './BrandLogo';
import { Button } from './ui/Button';

export interface NavbarProps {
  isDark: boolean;
  activeRoute: SiteRoute;
  onToggleTheme: () => void;
  onNavigate: (route: SiteRoute, href?: string) => void;
  onPrimaryAction: () => void;
}

export function Navbar({
  isDark,
  activeRoute,
  onToggleTheme,
  onNavigate,
  onPrimaryAction,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: SiteRoute,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route, href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAEAEA] bg-[#FFFFFF]/95 backdrop-blur-md dark:border-[#262626] dark:bg-[#0A0A0A]/95">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Black/White/Red Brand Logo */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'home', '#top')}
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330]"
        >
          <BrandLogo />
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]"
        >
          {siteConfig.navigation.links.map((link) => {
            const targetRoute = link.route ?? 'home';
            const isCurrentCareers =
              targetRoute === 'careers' && activeRoute === 'careers';

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, targetRoute, link.href)}
                aria-current={isCurrentCareers ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] rounded-xs dark:hover:text-[#FAFAFA] ${
                  isCurrentCareers
                    ? 'font-semibold text-[#111111] dark:text-[#FAFAFA]'
                    : ''
                }`}
              >
                <span>{link.label}</span>
                {link.hasLiveDot && (
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full bg-[#E83330]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle & Primary Signal Red CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#EAEAEA] bg-[#FFFFFF] text-[#111111] transition-colors hover:bg-[#F7F7F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#262626] dark:bg-[#141414] dark:text-[#FAFAFA] dark:hover:bg-[#1F1F1F] cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Button
            size="sm"
            onClick={() => {
              trackDownloadCta('navbar', siteConfig.product.version);
              setMobileMenuOpen(false);
              onPrimaryAction();
            }}
            className="hidden sm:inline-flex"
          >
            {siteConfig.navigation.primaryCta}
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#EAEAEA] bg-[#FFFFFF] text-[#111111] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#262626] dark:bg-[#141414] dark:text-[#FAFAFA] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#EAEAEA] bg-[#FFFFFF] px-4 py-4 md:hidden dark:border-[#262626] dark:bg-[#0A0A0A]">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {siteConfig.navigation.links.map((link) => {
              const targetRoute = link.route ?? 'home';
              const isCurrentCareers =
                targetRoute === 'careers' && activeRoute === 'careers';
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, targetRoute, link.href)}
                  className={`flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-[#F7F7F8] dark:hover:bg-[#141414] ${
                    isCurrentCareers
                      ? 'text-[#E83330] font-semibold'
                      : 'text-[#111111] dark:text-[#FAFAFA]'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.hasLiveDot && (
                    <span
                      className="inline-block h-1.5 w-1.5 rounded-full bg-[#E83330]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
            <div className="pt-3">
              <Button
                className="w-full"
                onClick={() => {
                  trackDownloadCta('navbar', siteConfig.product.version);
                  setMobileMenuOpen(false);
                  onPrimaryAction();
                }}
              >
                {siteConfig.navigation.primaryCta}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
