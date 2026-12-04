let activeScrollRaf: number | null = null;
let cleanupInterruptListeners: (() => void) | null = null;

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

export function cancelActiveSmoothScroll(): void {
  if (activeScrollRaf !== null) {
    cancelAnimationFrame(activeScrollRaf);
    activeScrollRaf = null;
  }
  if (cleanupInterruptListeners) {
    cleanupInterruptListeners();
    cleanupInterruptListeners = null;
  }
  document.documentElement.style.scrollBehavior = '';
}

/**
 * Glides smoothly to target Y position using requestAnimationFrame easing,
 * avoiding sluggish/abrupt jumps across pinned ScrollTrigger sections.
 */
export function smoothScrollToY(targetY: number, durationMs?: number): void {
  cancelActiveSmoothScroll();

  const startY = window.scrollY;
  const maxY = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const clampedTargetY = Math.min(Math.max(0, targetY), maxY);
  const delta = clampedTargetY - startY;

  if (Math.abs(delta) < 2) {
    return;
  }

  const resolvedDuration =
    durationMs ?? Math.min(1050, Math.max(600, Math.abs(delta) * 0.42));

  document.documentElement.style.scrollBehavior = 'auto';

  const onInterrupt = () => cancelActiveSmoothScroll();
  window.addEventListener('wheel', onInterrupt, { passive: true, once: true });
  window.addEventListener('touchstart', onInterrupt, { passive: true, once: true });
  cleanupInterruptListeners = () => {
    window.removeEventListener('wheel', onInterrupt);
    window.removeEventListener('touchstart', onInterrupt);
  };

  let startTime: number | null = null;

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(1, elapsed / resolvedDuration);
    const eased = easeInOutQuart(progress);

    window.scrollTo(0, startY + delta * eased);

    if (progress < 1) {
      activeScrollRaf = requestAnimationFrame(step);
    } else {
      cancelActiveSmoothScroll();
    }
  };

  activeScrollRaf = requestAnimationFrame(step);
}

/**
 * Scrolls smoothly to an element by ID with section-aware top offset.
 */
export function smoothScrollToSectionId(sectionId: string): boolean {
  const el = document.getElementById(sectionId);
  if (!el) return false;

  const flushSections = sectionId === 'hero' || sectionId === 'selected-work';
  const offset = flushSections ? 0 : 20;
  const targetTop = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - offset
  );

  smoothScrollToY(targetTop);
  return true;
}

export function smoothScrollToTop(): void {
  smoothScrollToY(0);
}
