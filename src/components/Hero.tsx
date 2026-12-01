import React from 'react';
import Navbar from './Navbar';

const Hero: React.FC = () => {
  const resumeUrl = (import.meta.env.VITE_RESUME_URL as string) || '#';
  const githubUrl = (import.meta.env.VITE_GITHUB_URL as string) || 'https://github.com/Divyanshkumar62/';
  const linkedinUrl = (import.meta.env.VITE_LINKEDIN_URL as string) || 'https://www.linkedin.com/in/divyansh-1-kumar/';

  return (
    <div className="page" id="home">
      <Navbar />
      <main>
        <div className="landscape" aria-hidden="true" />
        <section className="copy" aria-labelledby="title">
          <h1 id="title">
            Divyansh <span>Kumar</span>
          </h1>
          <p className="role">Backend Developer · Java &amp; Spring Boot</p>
          <p className="summary">
            Building reliable Spring Boot microservices, developer tools, and full-stack web applications with a focus on performance and clean architecture.
          </p>
          <div className="actions">
            <a className="cta" href={resumeUrl} target="_blank" rel="noopener noreferrer">
              <svg className="action-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 3.75h8l4.25 4.3v12.2H6z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                <path d="M14 3.75v4.5h4.25M9 13h6M9 16.5h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              View Resume
            </a>
            <a className="outline-cta" href={githubUrl} target="_blank" rel="noopener noreferrer">
              <svg className="action-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.68-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.76 2.53 3.66 1.93.1-.73.39-1.23.7-1.51-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.06-1.15 3.06-1.15.61 1.55.23 2.69.11 2.98.72.78 1.16 1.78 1.16 3 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a className="outline-cta" href={linkedinUrl} target="_blank" rel="noopener noreferrer">
              <svg className="action-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94c0 .85.69 1.53 1.55 1.53h16.9c.86 0 1.55-.68 1.55-1.53V3.53c0-.85-.69-1.53-1.55-1.53ZM7.93 18.45H4.98V9h2.95v9.45ZM6.46 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12 10.74h-2.94v-4.6c0-1.1-.02-2.51-1.53-2.51-1.54 0-1.78 1.2-1.78 2.43v4.68H9.27V9h2.82v1.29h.04c.39-.74 1.35-1.53 2.78-1.53 2.97 0 3.55 1.95 3.55 4.49v5.2Z" />
              </svg>
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Hero;
