import { useEffect, useRef } from 'react';
import { loadMotion } from './lib/motion';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import OpenSource from './components/OpenSource';
import Contact from './components/Contact';

// Duration of a nav scroll that crosses the pinned projects section (seconds). Tuning knob.
const FAST_NAV_SECONDS = 0.9;

function App() {
  const cursorGlowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    const navigationEntry = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (navigationEntry?.type === 'reload') {
      if (location.hash) {
        history.replaceState(null, '', location.href.slice(0, location.href.indexOf('#')));
      }
      window.scrollTo(0, 0);
    }
  }, []);

  // Smooth scrolling for the whole page. One clock (GSAP's ticker) drives both Lenis and ScrollTrigger, so the
  // pinned projects sequence and the scroll stay in step. Skipped for reduced-motion users; touch keeps native.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let teardown = () => {};
    // Until the motion libraries arrive (a moment after first paint), nav links use the browser's default jump.
    loadMotion().then(({ gsap, ScrollTrigger, Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ lerp: 0.085 });
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      // Nav links glide smoothly, except when the path crosses the pinned projects sequence: gliding through it
      // would play all three project animations in a split second (visible flicker), so that jump is instant.
      const onAnchorClick = (event: MouseEvent) => {
        const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
        const target = link && document.querySelector<HTMLElement>(link.getAttribute('href') || '');
        if (!link || !target) return;
        event.preventDefault();
        const from = window.scrollY;
        const to = target.getBoundingClientRect().top + from;
        const crossesPin = ScrollTrigger.getAll().some(
          (st) => st.pin && Math.min(from, to) < st.end && Math.max(from, to) > st.start - window.innerHeight
        );
        if (!crossesPin) {
          lenis.scrollTo(target);
        } else {
          // A fast scroll instead of the normal glide. The project stage is faded out while it passes, so none of
          // the three project animations flashes by; on arrival the scrub catch-up is finished at once and the
          // stage fades back in showing the right frame.
          const stage = document.querySelector('.scene-stage');
          stage?.classList.add('is-passing');
          lenis.scrollTo(target, {
            duration: FAST_NAV_SECONDS,
            easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), // ease-in-out cubic
            lock: true,
            onComplete: () => {
              ScrollTrigger.update();
              ScrollTrigger.getAll().forEach((st) => st.getTween()?.progress(1));
              requestAnimationFrame(() => stage?.classList.remove('is-passing'));
            },
          });
        }
        history.replaceState(null, '', link.hash);
      };
      document.addEventListener('click', onAnchorClick);

      teardown = () => {
        document.removeEventListener('click', onAnchorClick);
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    });
    return () => {
      cancelled = true;
      teardown();
    };
  }, []);

  useEffect(() => {
    const cursorGlow = cursorGlowRef.current;
    if (!cursorGlow) return;

    const pointerGlowEnabled =
      matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!pointerGlowEnabled) return;

    const handlePointerMove = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('.scene-media')) {
        cursorGlow.classList.remove('is-visible');
        return;
      }
      cursorGlow.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0) translate(-50%,-50%)`;
      cursorGlow.classList.add('is-visible');
    };

    const handlePointerLeave = () => cursorGlow.classList.remove('is-visible');
    const handlePointerEnter = () => cursorGlow.classList.add('is-visible');

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    document.documentElement.addEventListener('pointerenter', handlePointerEnter);

    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      document.documentElement.removeEventListener('pointerenter', handlePointerEnter);
    };
  }, []);

  return (
    <>
      <div className="cursor-glow" ref={cursorGlowRef} aria-hidden="true" />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <OpenSource />
      <Contact />
      <footer className="site-footer">Designed &amp; Built by Divyansh Kumar</footer>
    </>
  );
}

export default App;
