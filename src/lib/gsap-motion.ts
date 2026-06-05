/**
 * GSAP + reduced-motion helpers.
 *
 * WCAG 2.3.3 (Animation from Interactions, AAA) requires that motion
 * triggered by user interaction be disable-able. We honor the
 * `prefers-reduced-motion` media query for all marketing animations.
 *
 * Usage:
 *   import { safeGsap, prefersReducedMotion } from "@/lib/gsap-motion";
 *
 *   useEffect(() => {
 *     safeGsap(() => {
 *       gsap.from(el, { y: 50, opacity: 0, ... });
 *     });
 *   }, []);
 *
 * Why a wrapper instead of just an early-return?
 * - Forces every callsite to be explicit and discoverable.
 * - Keeps a single place to add telemetry or feature-flag logic later.
 */

export const prefersReducedMotion = (): boolean => {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

/**
 * Run a GSAP setup function only when the user has not requested
 * reduced motion. On the server, in SSR, or when the user has
 * reduce-motion enabled, the setup is skipped — no tween, no
 * ScrollTrigger, no flash.
 */
export const safeGsap = (setup: () => void): void => {
  if (prefersReducedMotion()) return;
  setup();
};

/**
 * Subscribe to changes in the prefers-reduced-motion media query.
 * Returns an unsubscribe function. Safe to call during SSR.
 */
export const watchReducedMotion = (cb: (reduced: boolean) => void): (() => void) => {
  if (typeof window === "undefined") return () => undefined;
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  const handler = (event: MediaQueryListEvent) => cb(event.matches);
  // Modern API (Safari 14+, all evergreen browsers)
  if (typeof mql.addEventListener === "function") {
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }
  // Legacy fallback (Safari < 14, old Android)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  mql.addListener(handler as any);
  return () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mql.removeListener(handler as any);
  };
};
