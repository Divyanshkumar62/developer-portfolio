import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import SoundToggle from './SoundToggle';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'contact', label: 'Contact' },
];

// Drawn icons instead of the ☾ / ☼ characters: text glyphs carry uneven built-in spacing, so they never centre.
const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
  </svg>
);

const SunIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
    <path
      d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> };
};

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  // index.html sets body.dark before first paint (saved choice, else the OS preference); start from that.
  const [isDark, setIsDark] = useState(() => document.body.classList.contains('dark'));
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.body.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      /* private mode: just don't remember */
    }
  }, [isDark]);

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.42;
      let current = 'home';
      navItems.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= marker) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    updateActiveSection();

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  // Phone menu: close on Escape or a tap outside the header.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menuOpen]);

  /*
   * Theme switch as a circle that grows from the button over the whole page (View Transitions API: the browser
   * snapshots the old page, applies the change, and we animate the new snapshot's clip-path). Browsers without the
   * API, and reduced-motion users, get an instant switch; either way no colour transitions flicker mid-way.
   */
  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = !isDark;
    const doc = document as ViewTransitionDocument;
    // Per-element colour transitions (0.3-0.7 s each) are what flickered: switch them off for the change.
    const root = document.documentElement;
    root.classList.add('theme-switching');
    const done = () => requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')));
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      flushSync(() => setIsDark(next));
      document.body.classList.toggle('dark', next);
      done();
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = doc.startViewTransition(() => {
      document.body.classList.toggle('dark', next);
      flushSync(() => setIsDark(next));
    });
    transition.finished.finally(done);
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    });
  };

  const activeLabel = navItems.find((item) => item.id === activeSection)?.label ?? 'Home';

  return (
    <header ref={headerRef} className={menuOpen ? 'is-menu-open' : undefined}>
      {/* Phone only: one pill with the current section; tapping it lists every section. */}
      <button
        className="nav-menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="nav-menu-current">{activeLabel}</span>
        <svg className="nav-menu-chevron" viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
          <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
      </button>

      <nav className="top-nav" id="main-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={activeSection === item.id ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <SoundToggle />
      <button
        className="toggle"
        id="theme"
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title="Switch theme"
      >
        {isDark ? <SunIcon /> : <MoonIcon />}
      </button>
    </header>
  );
};

export default Navbar;
