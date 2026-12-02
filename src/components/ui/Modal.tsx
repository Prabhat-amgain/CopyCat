import React, { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-2xl',
  children,
}: ModalProps) {
  const headingId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    window.requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
    >
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        tabIndex={-1}
        className={`relative z-10 flex max-h-[88vh] w-full ${maxWidthClass} flex-col rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] shadow-xl focus:outline-none dark:border-[#262626] dark:bg-[#141414]`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#EAEAEA] px-6 py-5 dark:border-[#262626]">
          <div>
            <h2
              id={headingId}
              className="font-display text-lg font-bold text-[#111111] dark:text-[#FAFAFA]"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#52525B] transition-colors hover:bg-[#F7F7F8] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:text-[#A1A1AA] dark:hover:bg-[#1F1F1F] dark:hover:text-[#FAFAFA] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
          {children}
        </div>
      </div>
    </div>
  );
}
