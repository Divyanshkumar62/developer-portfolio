import React, { useEffect, useRef } from 'react';
import { loadMotion } from '../lib/motion';

interface Link {
  label: string;
  url: string;
}

interface Feature {
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  outcomes: string[];
  tech: string[];
  image: string;
  imageFit?: 'contain';
  primary: Link;
  source: Link;
}

interface MoreProject {
  title: string;
  summary: string;
  tech: string[];
  primary: Link;
  source: Link;
}

// Every claim below is taken from the master resume, the repo READMEs or the code.
const features: Feature[] = [
  {
    title: 'LedgerLine',
    tagline: 'A payments ledger built to stay correct when requests race, retry, and fail halfway.',
    problem:
      'Money systems break in the gaps: two transfers hitting the same account at once, a client retrying a request that already went through, a crash between writing the ledger and telling the rest of the system.',
    solution:
      'A double-entry ledger in Java 21 and Spring Boot on PostgreSQL. Zero-sum and append-only rules are enforced twice, in code and by database triggers; idempotency keys make retries safe; a transactional outbox publishes every transfer to Kafka.',
    outcomes: [
      '500 concurrent duplicate requests produce exactly 1 ledger entry.',
      'Benchmarked 3 locking strategies on a hot account: optimistic retries rejected 61–64% of transfers, ordered pessimistic locks 0%.',
      'All 36,550 transfers delivered through the outbox with 0 audit discrepancies; k6 at 200 req/s with 0 failures.',
    ],
    tech: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'Kafka', 'Testcontainers'],
    image: '/projects/ledgerline.svg',
    imageFit: 'contain',
    primary: { label: 'Read the docs', url: 'https://github.com/Divyanshkumar62/ledgerline#readme' },
    source: { label: 'Source', url: 'https://github.com/Divyanshkumar62/ledgerline' },
  },
  {
    title: 'ProjectFlow',
    tagline: 'Project management for small teams, with boards that update for everyone at once.',
    problem:
      'Small teams juggle tasks, comments, files and time logs across separate tools, and a board that only refreshes on reload goes stale the moment two people work on it.',
    solution:
      'A React front end over a Node.js and Express API with 10 MongoDB models covering projects, tasks, comments, time entries, templates and invites. JWT auth with role-based permissions; Socket.io pushes every change to the boards people have open.',
    outcomes: [
      'Real-time updates to every open board over Socket.io.',
      'Role-based permissions across projects, tasks and invites.',
      'Email invites, file uploads, rate limiting and input sanitization.',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'JWT'],
    image: '/projects/project-pilot.png',
    primary: { label: 'View live site', url: 'https://project-pilot-wine.vercel.app/' },
    source: { label: 'Source', url: 'https://github.com/Divyanshkumar62/project-pilot' },
  },
  {
    title: 'CmdMentor',
    tagline: 'The right terminal command, without leaving the terminal.',
    problem:
      'Developers move between dozens of CLIs whose flags differ by tool and by shell, so they leave the terminal to search and paste commands they don’t fully understand.',
    solution:
      'An offline-first TypeScript CLI and interactive TUI, published on npm. It searches a local command knowledge base, adapts each command to the shell it is running in, and puts execution behind a three-tier safety gate.',
    outcomes: [
      'Shell-aware routing across PowerShell, CMD, Git Bash, Bash and Zsh.',
      'Destructive commands need a deliberate confirmation before they run.',
      'No network requests and no telemetry; 145 automated tests.',
    ],
    tech: ['TypeScript', 'Node.js', 'Ink', 'React', 'Vitest'],
    image: '/projects/cmdmentor.png',
    primary: { label: 'View on npm', url: 'https://www.npmjs.com/package/cmdmentor' },
    source: { label: 'Source', url: 'https://github.com/Divyanshkumar62/cmd-mentor' },
  },
];

const moreProjects: MoreProject[] = [
  {
    title: 'Pulse',
    summary:
      'Cross-platform desktop API testing client (TypeScript, Tauri) with JWT, API key, Digest and AWS SigV4 auth, cURL import, mock servers and load testing; 5 releases via GitHub Actions.',
    tech: ['TypeScript', 'Tauri', 'React'],
    primary: { label: 'Releases', url: 'https://github.com/Divyanshkumar62/pulse/releases' },
    source: { label: 'Source', url: 'https://github.com/Divyanshkumar62/pulse' },
  },
  {
    title: 'Skill Forge',
    summary:
      'Full-stack TypeScript habit and skill tracker that turns goals into daily quests, with JWT auth, rate limiting and scheduled streak jobs.',
    tech: ['React', 'Zustand', 'Express', 'MongoDB'],
    primary: { label: 'View live site', url: 'https://skill-forge-gamma.vercel.app/' },
    source: { label: 'Source', url: 'https://github.com/Divyanshkumar62/Skill_Forge' },
  },
];

const ExternalLink: React.FC<{ link: Link; className: string }> = ({ link, className }) => (
  <a className={className} href={link.url} target="_blank" rel="noopener noreferrer">
    {link.label} <span aria-hidden="true">↗</span>
  </a>
);

const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  /*
   * Desktop "3D" sequence: the stage pins for one screen while scrolling drives a timeline. Each project's
   * screenshot flies in from deep in the background (rotated, small, blurred) to the foreground, its story panel
   * rises in after it, both hold, then exit up and forward as the next project enters on the opposite side.
   * Phones, short screens and reduced-motion users get the stacked layout (gsap.matchMedia reverts cleanly).
   */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let cancelled = false;
    let revert = () => {};
    loadMotion().then(({ gsap }) => {
      if (cancelled) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px) and (min-height: 780px) and (prefers-reduced-motion: no-preference)', () => {
        stage.classList.add('is-3d');
        const scenes = gsap.utils.toArray<HTMLElement>('.scene', stage);
        gsap.set(scenes, { autoAlpha: 0 });
        gsap.set(gsap.utils.toArray('.scene-media', stage), { transformPerspective: 1400 });

        const mediaFrom = (side: number) => ({ z: -900, rotationY: 30 * side, rotationX: 8, xPercent: -12 * side, autoAlpha: 0, filter: 'blur(10px)' });
        const mediaTo = { z: 0, rotationY: 0, rotationX: 0, xPercent: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1 };

        // Only change from the original sequence: the FIRST screenshot flies in while the section scrolls into
        // view, so the screen isn't empty when it pins. Its panel still rises after it, inside the pinned timeline.
        const first = scenes[0];
        gsap.set(first, { autoAlpha: 1 });
        gsap.fromTo(first.querySelector('.scene-media'), mediaFrom(1), {
          ...mediaTo,
          ease: 'power2.out',
          immediateRender: true,
          scrollTrigger: { trigger: stage, start: 'top 85%', end: 'top 15%', scrub: 0.8 },
        });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: () => `+=${window.innerHeight * scenes.length * 1.5}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        scenes.forEach((scene, i) => {
          const media = scene.querySelector('.scene-media');
          const panel = scene.querySelector('.scene-panel');
          const side = scene.classList.contains('scene--flip') ? -1 : 1; // screenshot on the left = 1
          if (i === 0) {
            tl.fromTo(panel, { y: 180, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 });
          } else {
            tl.set(scene, { autoAlpha: 1 })
              .fromTo(media, mediaFrom(side), mediaTo)
              .fromTo(panel, { y: 180, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 }, '-=0.45');
          }
          tl.to({}, { duration: 0.9 }); // hold: time to read
          if (i < scenes.length - 1) {
            tl.to(panel, { y: -180, autoAlpha: 0, duration: 0.7, ease: 'power2.in' })
              .to(media, { z: 320, rotationY: -14 * side, autoAlpha: 0, filter: 'blur(6px)', duration: 0.8, ease: 'power2.in' }, '<0.1')
              .set(scene, { autoAlpha: 0 });
          }
        });
        return () => stage.classList.remove('is-3d');
      });
      revert = () => mm.revert();
    });
    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  // Stacked layout only: scenes fade in as they enter the viewport (no motion with prefers-reduced-motion).
  useEffect(() => {
    const scenes = sectionRef.current?.querySelectorAll('.scene') ?? [];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.18 }
    );
    scenes.forEach((scene) => observer.observe(scene));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="content-section" id="projects" aria-labelledby="projects-title" ref={sectionRef}>
      <div className="content-inner">
        <p className="section-kicker">Things I’ve built</p>
        <h2 id="projects-title">Projects</h2>
        <p className="content-intro">Three projects in depth, and a few more below.</p>

        <div className="scene-stage" ref={stageRef}>
        {features.map((f, i) => (
          <article key={f.title} className={`scene${i % 2 === 1 ? ' scene--flip' : ''}`} aria-labelledby={`scene-${i}`}>
            <div className={`scene-media${f.imageFit ? ' scene-media--contain' : ''}`}>
              <img src={f.image} alt={`${f.title} screenshot`} loading="lazy" />
            </div>
            <div className="scene-panel">
              <p className="scene-kicker">
                Feature {String(i + 1).padStart(2, '0')} / {String(features.length).padStart(2, '0')}
              </p>
              <h3 id={`scene-${i}`}>{f.title}</h3>
              <p className="scene-tagline">{f.tagline}</p>
              <dl className="scene-story">
                <dt>The problem</dt>
                <dd>{f.problem}</dd>
                <dt>The solution</dt>
                <dd>{f.solution}</dd>
                <dt>The outcome</dt>
                <dd>
                  <ol className="scene-outcomes">
                    {f.outcomes.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ol>
                </dd>
              </dl>
              <ul className="tech-list">
                {f.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="scene-actions">
                <ExternalLink link={f.primary} className="cta" />
                <ExternalLink link={f.source} className="outline-cta" />
              </div>
            </div>
          </article>
        ))}
        </div>

        <details className="more-work">
          <summary>
            See more work <span className="more-work-range">04–{String(3 + moreProjects.length).padStart(2, '0')}</span>
          </summary>
          <ul className="more-work-list">
            {moreProjects.map((p, i) => (
              <li key={p.title} className="more-work-row">
                <span className="more-work-index">{String(i + 4).padStart(2, '0')}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <ul className="tech-list">
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div className="more-work-links">
                  <ExternalLink link={p.primary} className="project-link" />
                  <ExternalLink link={p.source} className="project-link" />
                </div>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
};

export default Projects;
