import React, { useEffect, useState } from 'react';
import SoundToggle from './SoundToggle';

const navItems: { id: string; label: string; short?: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience', short: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'open-source', label: 'Open Source', short: 'OSS' },
  { id: 'contact', label: 'Contact' },
];

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  // index.html sets body.dark before first paint (saved choice, else the OS preference); start from that.
  const [isDark, setIsDark] = useState(() => document.body.classList.contains('dark'));

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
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

  return (
    <header>
      <nav className="top-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={activeSection === item.id ? 'page' : undefined}
            aria-label={item.short ? item.label : undefined}
          >
            {item.short ? (
              <>
                <span className="nav-label-full">{item.label}</span>
                <span className="nav-label-short" aria-hidden="true">{item.short}</span>
              </>
            ) : (
              item.label
            )}
          </a>
        ))}
      </nav>
      <SoundToggle />
      <button
        className="toggle"
        id="theme"
        type="button"
        onClick={() => setIsDark((prev) => !prev)}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title="Switch theme"
      >
        <span id="icon">{isDark ? '☼' : '☾'}</span>
      </button>
    </header>
  );
};

export default Navbar;
