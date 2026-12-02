export type WaitlistSource = 'contact_section' | 'download_modal';

export interface WaitlistEntry {
  email: string;
  source: WaitlistSource;
  submittedAt: string;
}

export type WaitlistValidationResult =
  | { valid: true; email: string }
  | { valid: false; error: string };

export interface FormSubmitPayload {
  email: string;
  source: string;
  _subject: string;
  _captcha: 'false';
  _template: 'table';
  _autoresponse: string;
  _honey: string;
}

export type WaitlistSubmissionResult =
  | { ok: true }
  | { ok: false; needsActivation: boolean; error: string };

export const WAITLIST_STORAGE_KEY = 'copycat-waitlist-entry';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeWaitlistEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function validateWaitlistEmail(raw: string): WaitlistValidationResult {
  const email = normalizeWaitlistEmail(raw);

  if (!email) {
    return { valid: false, error: 'Please enter your email address.' };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  return { valid: true, email };
}

export function extractEmailDomain(email: string): string {
  const atIndex = email.indexOf('@');
  if (atIndex === -1 || atIndex === email.length - 1) return '';
  return email.slice(atIndex + 1).toLowerCase();
}

export function buildWaitlistPayload(
  email: string,
  source: WaitlistSource,
  honeypot = ''
): FormSubmitPayload {
  return {
    email: normalizeWaitlistEmail(email),
    source: source === 'download_modal' ? 'APK Coming Soon Modal' : 'Website Waitlist Section',
    _subject: `New CopyCat Waitlist Signup: ${normalizeWaitlistEmail(email)}`,
    _captcha: 'false',
    _template: 'table',
    _autoresponse:
      "You're on the CopyCat waitlist! We'll email you when the first signed Android APK and Pro unlock launch.",
    _honey: honeypot,
  };
}

export function parseFormSubmitResponse(
  okStatus: boolean,
  body: unknown
): WaitlistSubmissionResult {
  const record =
    body && typeof body === 'object' ? (body as Record<string, unknown>) : null;
  const rawSuccess = record?.success;
  const message =
    typeof record?.message === 'string' ? record.message.trim() : '';

  const isSuccess =
    okStatus && (rawSuccess === true || rawSuccess === 'true');

  if (isSuccess) {
    return { ok: true };
  }

  const lowerMsg = message.toLowerCase();
  if (lowerMsg.includes('activation')) {
    return {
      ok: false,
      needsActivation: true,
      error:
        'Waitlist inbox activation is pending. A verification link was just sent to info.copycat.app@gmail.com. Once clicked, signups deliver immediately.',
    };
  }

  return {
    ok: false,
    needsActivation: false,
    error:
      message ||
      'Unable to deliver waitlist signup right now. Please try again or use the contact form link below.',
  };
}

export async function submitWaitlistSignup(
  endpoint: string,
  email: string,
  source: WaitlistSource,
  honeypot = ''
): Promise<WaitlistSubmissionResult> {
  if (honeypot.trim().length > 0) {
    return { ok: true };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(buildWaitlistPayload(email, source, honeypot)),
    });

    let json: unknown = null;
    try {
      json = await response.json();
    } catch {
      json = null;
    }

    return parseFormSubmitResponse(response.ok, json);
  } catch {
    return {
      ok: false,
      needsActivation: false,
      error:
        'Network error while sending your email. Please check your connection or use the contact form link below.',
    };
  }
}

export function computeConfettiOrigin(
  rect: { left: number; top: number; width: number; height: number } | null | undefined,
  viewport: { width: number; height: number }
): { x: number; y: number } {
  if (!rect || viewport.width <= 0 || viewport.height <= 0) {
    return { x: 0.5, y: 0.6 };
  }

  const rawX = (rect.left + rect.width / 2) / viewport.width;
  const rawY = (rect.top + rect.height / 2) / viewport.height;

  return {
    x: Math.min(0.9, Math.max(0.1, Number(rawX.toFixed(3)))),
    y: Math.min(0.85, Math.max(0.15, Number(rawY.toFixed(3)))),
  };
}

export function saveWaitlistEntry(
  email: string,
  source: WaitlistSource
): WaitlistEntry {
  const entry: WaitlistEntry = {
    email: normalizeWaitlistEmail(email),
    source,
    submittedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // Ignore storage failures in private or restricted browser contexts
    }
  }

  return entry;
}

export function loadWaitlistEntry(): WaitlistEntry | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(WAITLIST_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WaitlistEntry>;
    if (typeof parsed.email !== 'string') return null;
    const check = validateWaitlistEmail(parsed.email);
    if (!check.valid) return null;

    return {
      email: check.email,
      source:
        parsed.source === 'download_modal' ? 'download_modal' : 'contact_section',
      submittedAt:
        typeof parsed.submittedAt === 'string'
          ? parsed.submittedAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function clearWaitlistEntry(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(WAITLIST_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
