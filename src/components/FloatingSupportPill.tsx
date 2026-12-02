import React, { useState } from 'react';
import { Heart, X } from 'lucide-react';

const DISMISS_STORAGE_KEY = 'copycat-support-pill-dismissed';

function getInitialDismissed(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(DISMISS_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export interface FloatingSupportPillProps {
  visible: boolean;
  onOpenSupport: () => void;
}

/**
 * Unobtrusive bottom-right floating pill helping visitors discover the Support / Donate
 * page from anywhere on mobile or desktop. Automatically hides on #support or open modals,
 * and can be dismissed for the session with one tap.
 */
export function FloatingSupportPill({
  visible,
  onOpenSupport,
}: FloatingSupportPillProps) {
  const [dismissed, setDismissed] = useState<boolean>(getInitialDismissed);

  if (!visible || dismissed) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  };

  return (
    <div
      role="region"
      aria-label="Support CopyCat"
      className="fixed right-4 bottom-4 z-30 flex items-center rounded-full border border-[#EAEAEA] bg-[#FFFFFF]/95 p-1 pl-3.5 shadow-[0_8px_28px_rgba(17,17,17,0.12)] backdrop-blur-md transition-transform duration-150 hover:-translate-y-0.5 sm:right-6 sm:bottom-6 dark:border-[#2A2A2E] dark:bg-[#141417]/95 dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
    >
      <button
        type="button"
        onClick={onOpenSupport}
        className="inline-flex items-center gap-2 py-1.5 pr-2 text-xs font-semibold text-[#111111] transition-colors hover:text-[#E83330] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] rounded-full cursor-pointer sm:text-[13px] dark:text-[#FAFAFA] dark:hover:text-[#FF6B68]"
      >
        <Heart
          className="h-3.5 w-3.5 fill-[#E83330] text-[#E83330]"
          aria-hidden="true"
        />
        <span className="whitespace-nowrap">Support us</span>
      </button>

      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss support button"
        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#71717A] transition-colors hover:bg-[#F4F4F5] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] cursor-pointer dark:text-[#A1A1AA] dark:hover:bg-[#232328] dark:hover:text-[#FAFAFA]"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
