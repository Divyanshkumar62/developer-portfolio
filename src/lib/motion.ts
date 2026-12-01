/**
 * GSAP, ScrollTrigger and Lenis are only needed below the fold, so they are loaded after first paint instead of
 * sitting in the critical bundle (Lighthouse: ~35 KiB of unused JS at load, and a slower mobile LCP).
 * One shared promise, so App (smooth scroll) and Projects (3D sequence) get the same instances.
 */
let motion: Promise<{
  gsap: typeof import('gsap').gsap;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
  Lenis: typeof import('lenis').default;
}> | null = null;

export function loadMotion() {
  motion ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(
    ([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
      gsap.registerPlugin(ScrollTrigger);
      return { gsap, ScrollTrigger, Lenis };
    }
  );
  return motion;
}
