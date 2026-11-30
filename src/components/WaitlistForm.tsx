import React, { useEffect, useRef, useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackWaitlistSignup } from '../lib/analytics';
import { triggerWaitlistConfetti } from '../lib/confetti';
import {
  clearWaitlistEntry,
  extractEmailDomain,
  loadWaitlistEntry,
  saveWaitlistEntry,
  submitWaitlistSignup,
  type WaitlistEntry,
  type WaitlistSource,
  validateWaitlistEmail,
} from '../lib/waitlist';

export interface WaitlistFormProps {
  source: WaitlistSource;
  inputId: string;
  ctaLabel?: string;
  placeholder?: string;
  compact?: boolean;
}

const WAITLIST_SYNC_EVENT = 'copycat:waitlist-updated';

export function WaitlistForm({
  source,
  inputId,
  ctaLabel = 'Join Waitlist',
  placeholder = 'you@example.com',
  compact = false,
}: WaitlistFormProps) {
  const [emailInput, setEmailInput] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedEntry, setSubmittedEntry] = useState<WaitlistEntry | null>(
    () => loadWaitlistEntry()
  );

  const inputRef = useRef<HTMLInputElement | null>(null);
  const submitBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleSync = (event: Event) => {
      const customEvent = event as CustomEvent<WaitlistEntry | null>;
      setSubmittedEntry(customEvent.detail ?? null);
    };
    window.addEventListener(WAITLIST_SYNC_EVENT, handleSync);
    return () => window.removeEventListener(WAITLIST_SYNC_EVENT, handleSync);
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validation = validateWaitlistEmail(emailInput);
    if (!validation.valid) {
      setErrorMsg(validation.error);
      inputRef.current?.focus();
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    const delivery = await submitWaitlistSignup(
      siteConfig.contact.waitlistEndpoint,
      validation.email,
      source,
      honeypot
    );

    setIsSubmitting(false);

    if (!delivery.ok) {
      setErrorMsg(delivery.error);
      return;
    }

    const saved = saveWaitlistEntry(validation.email, source);
    setSubmittedEntry(saved);
    setEmailInput('');

    window.dispatchEvent(
      new CustomEvent<WaitlistEntry | null>(WAITLIST_SYNC_EVENT, {
        detail: saved,
      })
    );

    trackWaitlistSignup({
      source,
      emailDomain: extractEmailDomain(saved.email),
    });

    triggerWaitlistConfetti(submitBtnRef.current);
  };

  const handleReset = () => {
    clearWaitlistEntry();
    setSubmittedEntry(null);
    setErrorMsg(null);
    window.dispatchEvent(
      new CustomEvent<WaitlistEntry | null>(WAITLIST_SYNC_EVENT, {
        detail: null,
      })
    );
    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  if (submittedEntry) {
    return (
      <div
        role="status"
        data-testid={`waitlist-success-${source}`}
        className={`rounded-md border border-[#EAEAEA] bg-[#F7F7F8] ${
          compact ? 'p-3.5' : 'p-4'
        } dark:border-[#262626] dark:bg-[#0A0A0A]`}
      >
        <div className="flex items-start gap-3">
          <span
            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E83330] text-white"
            aria-hidden="true"
          >
            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#111111] dark:text-[#FAFAFA]">
              You&apos;re on the waitlist!
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              We&apos;ll notify{' '}
              <span className="font-medium text-[#111111] dark:text-[#FAFAFA]">
                {submittedEntry.email}
              </span>{' '}
              the moment CopyCat ships.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-2 text-xs font-medium text-[#52525B] underline underline-offset-2 transition-colors hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA] cursor-pointer"
            >
              Use a different email
            </button>
          </div>
        </div>
      </div>
    );
  }

  const errorId = `${inputId}-error`;

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <label htmlFor={inputId} className="sr-only">
        Email address for the CopyCat waitlist
      </label>

      {/* Honeypot field to filter automated bots without visible CAPTCHA friction */}
      <input
        type="text"
        name="_honey"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
        <input
          ref={inputRef}
          id={inputId}
          type="email"
          inputMode="email"
          autoComplete="email"
          disabled={isSubmitting}
          value={emailInput}
          onChange={(e) => {
            setEmailInput(e.target.value);
            if (errorMsg) setErrorMsg(null);
          }}
          placeholder={placeholder}
          aria-invalid={errorMsg ? 'true' : 'false'}
          aria-describedby={errorMsg ? errorId : undefined}
          className={`min-w-0 flex-1 rounded-md border bg-[#FFFFFF] px-3.5 text-sm text-[#111111] placeholder:text-[#71717A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] disabled:opacity-60 dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:placeholder:text-[#71717A] ${
            compact ? 'h-11' : 'h-12'
          } ${
            errorMsg
              ? 'border-[#E83330]'
              : 'border-[#D4D4D8] focus:border-[#111111] dark:border-[#333333] dark:focus:border-[#FAFAFA]'
          }`}
        />

        <button
          ref={submitBtnRef}
          type="submit"
          disabled={isSubmitting}
          className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#E83330] px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#C82320] active:bg-[#B01D1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] disabled:opacity-70 dark:focus-visible:ring-offset-[#141414] cursor-pointer ${
            compact ? 'h-11' : 'h-12'
          }`}
        >
          {isSubmitting && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}
          <span>{isSubmitting ? 'Sending...' : ctaLabel}</span>
        </button>
      </div>

      {errorMsg && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 text-xs font-medium leading-relaxed text-[#E83330]"
        >
          {errorMsg}
        </p>
      )}
    </form>
  );
}
