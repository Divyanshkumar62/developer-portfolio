import React, { useEffect, useRef } from 'react';
import { loadMotion } from '../lib/motion';

const marqueeLogos = [
  { src: '/assets/skills/java.svg', label: 'Java' },
  { src: '/assets/skills/springboot.svg', label: 'Spring Boot' },
  { src: '/assets/skills/postgresql.svg', label: 'PostgreSQL' },
  { src: '/assets/skills/redis.svg', label: 'Redis' },
  { src: '/assets/skills/docker.svg', label: 'Docker' },
  { src: '/assets/skills/typescript.svg', label: 'TypeScript' },
  { src: '/assets/skills/javascript.svg', label: 'JavaScript' },
  { src: '/assets/skills/nodedotjs.svg', label: 'Node.js' },
  { src: '/assets/skills/react.svg', label: 'React' },
  { src: '/assets/skills/mongodb.svg', label: 'MongoDB' },
  { src: '/assets/skills/mysql.svg', label: 'MySQL' },
  { src: '/assets/skills/githubactions.svg', label: 'GitHub Actions' },
  { src: '/assets/skills/git.svg', label: 'Git' },
  { src: '/assets/skills/linux.svg', label: 'Linux' },
  { src: '/assets/skills/postman.svg', label: 'Postman' },
  { src: '/assets/skills/tailwindcss.svg', label: 'Tailwind CSS' },
  { src: '/assets/skills/cplusplus.svg', label: 'C++' },
];

const skillCards = [
  {
    kicker: '01 / Languages',
    title: 'Programming',
    description: 'Java, JavaScript, TypeScript, SQL, and C++.',
    icon: (
      <svg className="skill-card-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="m8 5-6 7 6 7M16 5l6 7-6 7M14 3l-4 18"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    kicker: '02 / Backend',
    title: 'APIs & Systems',
    description: 'Spring Boot, Spring Data JPA, Hibernate, REST APIs, Microservices, Node.js, Express.js, and Socket.io.',
    icon: (
      <svg className="skill-card-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="7" rx="2" stroke="currentColor" strokeWidth="1.7" />
        <rect x="3" y="14" width="18" height="7" rx="2" stroke="currentColor" strokeWidth="1.7" />
        <path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    kicker: '03 / Frontend',
    title: 'Web',
    description: 'React.js, Redux, React Query, Tailwind CSS, and HTML/CSS.',
    icon: (
      <svg className="skill-card-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M3 9h18M7 6.5h.01M10 6.5h.01M9 13l-2 2 2 2M15 13l2 2-2 2"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    kicker: '04 / Data',
    title: 'Databases',
    description: 'PostgreSQL, MySQL, MongoDB, Redis, and Flyway.',
    icon: (
      <svg className="skill-card-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="8" ry="3" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    kicker: '05 / DevOps & Cloud',
    title: 'Infrastructure',
    description: 'Git, GitHub Actions, Docker, Linux, Nginx, Cloudflare, and AWS S3.',
    icon: (
      <svg className="skill-card-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 18a4.5 4.5 0 0 1-.4-8.98A5.5 5.5 0 0 1 17.3 7.8 4 4 0 0 1 18 15.7V18H7Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    kicker: '06 / Workflow',
    title: 'Testing & Tools',
    description: 'JUnit 5, Mockito, Testcontainers, k6, Maestro, Jest, and Postman.',
    icon: (
      <svg className="skill-card-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.7" />
        <path d="m7 9 3 3-3 3m6 0h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const Skills: React.FC = () => {
  const gridRef = useRef<HTMLDivElement | null>(null);

  // Phones only, and only once: each card slides in from alternating sides as it scrolls into view.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    let cancelled = false;
    let revert = () => {};
    loadMotion().then(({ gsap }) => {
      if (cancelled) return;
      const mm = gsap.matchMedia();
      mm.add('(max-width: 700px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.skill-card', grid).forEach((card, i) => {
          gsap.from(card, {
            x: i % 2 === 0 ? -56 : 56,
            autoAlpha: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 90%', once: true },
          });
        });
      });
      revert = () => mm.revert();
    });
    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="skills-inner">
        <p className="section-kicker">What I work with</p>
        <h2 id="skills-title">Skills</h2>
        <p className="skills-intro">
          The tools I use in production and in my own projects.
        </p>

        <div className="skills-marquee" aria-label="Programming languages and technologies">
          <div className="skills-marquee-track">
            <div className="skills-marquee-group">
              {marqueeLogos.map((logo) => (
                <img
                  key={`a-${logo.label}`}
                  className="skill-logo"
                  src={logo.src}
                  alt={logo.label}
                  title={logo.label}
                />
              ))}
            </div>
            <div className="skills-marquee-group" aria-hidden="true">
              {marqueeLogos.map((logo) => (
                <img key={`b-${logo.label}`} className="skill-logo" src={logo.src} alt="" />
              ))}
            </div>
          </div>
        </div>

        <div className="skill-grid" ref={gridRef}>
          {skillCards.map((card) => (
            <article key={card.kicker} className="skill-card">
              <div className="skill-card-top">
                <span>{card.kicker}</span>
                {card.icon}
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
