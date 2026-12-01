import React from 'react';

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  badge: string;
  period: string;
  summary: string;
  highlights: string[];
  link?: { label: string; url: string };
}

const experiences: ExperienceItem[] = [
  {
    id: 'stapubox',
    company: 'StapuBox',
    link: { label: 'Check it out on Play Store', url: 'https://play.google.com/store/apps/details?id=com.stapubox.stapubox' },
    role: 'Backend + QA Intern',
    badge: 'Internship',
    period: 'Oct 2025 – Present',
    summary:
      'Production backend and QA for a sports platform: Spring Boot microservices, performance fixes, and the tests that keep them fixed.',
    highlights: [
      'Cut p95 latency of a high-traffic write API by 4x in production and took its load-test failure rate from 80% to 0% by moving a slow fan-out onto a guarded async thread pool.',
      'Made a chat membership API over 100x faster in production (median ~14s to ~0.1s) and eliminated the service’s most frequent recurring error.',
      'Designed an asynchronous share-preview image service spanning 4 microservices with caching and backfill; parallel fetching cut worst-case render time by more than half.',
      'Built tournament registration and payments, integrating the Razorpay payment gateway, with early-bird pricing and pass-based entry.',
      'Built a WhatsApp Business notification channel across two providers: templates, delivery-status webhooks, opt-outs, and segmented bulk campaigns.',
      'Covered the features I shipped with JUnit 5 and Mockito tests, k6 load tests, and Maestro mobile end-to-end flows.',
    ],
  },
  {
    id: 'swednet',
    company: 'Swednet',
    role: 'Software Developer Intern',
    badge: 'Internship',
    period: 'May 2025 – Jul 2025',
    summary: 'Built Beautify, a salon-booking product for web and Android, from first screen to release.',
    highlights: [
      'Built Beautify, a salon-booking app for web and Android, with React, TypeScript, Supabase, and Node.js.',
      'Shipped the web and Android versions within a 6-week timeline.',
      'Integrated Supabase authentication with the Node.js API layer.',
    ],
  },
];

const Experience: React.FC = () => {
  return (
    <section className="content-section" id="experience" aria-labelledby="experience-title">
      <div className="content-inner">
        <p className="section-kicker">Where I’ve worked</p>
        <h2 id="experience-title">Experience</h2>
        <p className="content-intro">
          Production backend work at a sports platform, and a full product shipped end to end.
        </p>

        {experiences.map((exp) => (
          <details
            key={exp.id}
            className="experience-feature"
            aria-label={`${exp.company} internship details`}
            open
          >
            <summary className="experience-card-summary">
              <div className="experience-content">
                <div className="experience-heading">
                  <div>
                    <h3 className="experience-company" id={exp.id}>
                      {exp.company}
                    </h3>
                    <p className="experience-role">{exp.role}</p>
                  </div>
                  <span className="experience-badge">{exp.badge}</span>
                </div>
                <p className="experience-dates">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M16 3v4M8 3v4M3 10h18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                  {exp.period}
                </p>
                <p className="experience-summary">{exp.summary}</p>
                <span className="experience-hint">
                  <span>View internship highlights</span>
                </span>
              </div>
              <svg className="experience-card-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="m9 5 7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </summary>
            <ol className="experience-points">
              {exp.highlights.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ol>
            {exp.link && (
              <a className="outline-cta experience-link" href={exp.link.url} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path d="M4.2 2.6 13.4 12l-9.2 9.4c-.3-.2-.5-.6-.5-1V3.6c0-.4.2-.8.5-1Zm10.6 10.8 2.4 2.4-10.7 6.1 8.3-8.5Zm3.8-3.1 2.4 1.4c.8.5.8 1.6 0 2.1l-2.4 1.4-2.6-2.7 2.6-2.2ZM6.5 2.1l10.7 6.1-2.4 2.4-8.3-8.5Z" />
                </svg>
                {exp.link.label} <span aria-hidden="true">↗</span>
              </a>
            )}
          </details>
        ))}
      </div>
    </section>
  );
};

export default Experience;
