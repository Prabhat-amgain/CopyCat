import confetti from 'canvas-confetti';
import { computeConfettiOrigin } from './waitlist';

const COPYCAT_CONFETTI_COLORS = ['#E83330', '#111111', '#2196F3', '#FAFAFA'];

/**
 * Triggers a concise, brand-colored canvas-confetti burst anchored near the
 * waitlist submit button and elevated above modals (zIndex: 100).
 */
export function triggerWaitlistConfetti(anchorEl?: HTMLElement | null): boolean {
  if (typeof window === 'undefined') return false;

  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }

  const origin = computeConfettiOrigin(
    anchorEl?.getBoundingClientRect(),
    { width: window.innerWidth, height: window.innerHeight }
  );

  try {
    confetti({
      particleCount: 55,
      spread: 65,
      startVelocity: 36,
      scalar: 0.9,
      ticks: 160,
      zIndex: 100,
      origin,
      colors: COPYCAT_CONFETTI_COLORS,
      disableForReducedMotion: true,
    });

    window.setTimeout(() => {
      try {
        confetti({
          particleCount: 28,
          angle: 60,
          spread: 50,
          startVelocity: 30,
          scalar: 0.85,
          zIndex: 100,
          origin: { x: Math.max(0.1, origin.x - 0.08), y: origin.y },
          colors: COPYCAT_CONFETTI_COLORS,
          disableForReducedMotion: true,
        });
        confetti({
          particleCount: 28,
          angle: 120,
          spread: 50,
          startVelocity: 30,
          scalar: 0.85,
          zIndex: 100,
          origin: { x: Math.min(0.9, origin.x + 0.08), y: origin.y },
          colors: COPYCAT_CONFETTI_COLORS,
          disableForReducedMotion: true,
        });
      } catch {
        // Ignore late-burst errors if canvas was torn down
      }
    }, 140);

    return true;
  } catch {
    return false;
  }
}
