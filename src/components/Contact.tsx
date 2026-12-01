import React, { useState } from 'react';

const Contact: React.FC = () => {
  const email = (import.meta.env.VITE_EMAIL_ADDRESS as string) || 'kumardivyansh62@gmail.com';
  const githubUrl = (import.meta.env.VITE_GITHUB_URL as string) || 'https://github.com/Divyanshkumar62/';
  const linkedinUrl = (import.meta.env.VITE_LINKEDIN_URL as string) || 'https://www.linkedin.com/in/divyansh-1-kumar/';

  const [copyFeedback, setCopyFeedback] = useState('');

  const handleCopyEmail = async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch {
      const temporary = document.createElement('textarea');
      temporary.value = email;
      temporary.setAttribute('readonly', '');
      temporary.style.position = 'fixed';
      temporary.style.opacity = '0';
      document.body.appendChild(temporary);
      temporary.select();
      copied = document.execCommand('copy');
      temporary.remove();
    }
    setCopyFeedback(
      copied
        ? 'Email address copied to clipboard.'
        : 'Could not copy email. Please select and copy it.'
    );
  };

  return (
    <section className="content-section" id="contact" aria-labelledby="contact-title">
      <div className="content-inner contact-layout">
        <div className="contact-heading">
          <p className="section-kicker">Get in touch</p>
          <h2 id="contact-title">Contact</h2>
          <p className="contact-lead">Have a project in mind or just want to chat?</p>
          <p className="contact-description">
            I’m always open to discussing backend engineering, open source, or developer tooling. Reach out directly below.
          </p>
        </div>

        <div className="contact-methods" aria-label="Contact links">
          <button
            className="contact-method contact-method--wide contact-copy"
            id="copy-email"
            type="button"
            onClick={handleCopyEmail}
            aria-label={copyFeedback ? 'Email address copied' : 'Copy email address'}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
              <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="contact-method-label">{email}</span>
            <svg className="contact-method-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <a className="contact-method" href={githubUrl} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.68-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.76 2.53 3.66 1.93.1-.73.39-1.23.7-1.51-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.06-1.15 3.06-1.15.61 1.55.23 2.69.11 2.98.72.78 1.16 1.78 1.16 3 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
            <span className="contact-method-label">GitHub</span>
            <svg className="contact-method-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <a className="contact-method" href={linkedinUrl} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94c0 .85.69 1.53 1.55 1.53h16.9c.86 0 1.55-.68 1.55-1.53V3.53c0-.85-.69-1.53-1.55-1.53ZM7.93 18.45H4.98V9h2.95v9.45ZM6.46 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12 10.74h-2.94v-4.6c0-1.1-.02-2.51-1.53-2.51-1.54 0-1.78 1.2-1.78 2.43v4.68H9.27V9h2.82v1.29h.04c.39-.74 1.35-1.53 2.78-1.53 2.97 0 3.55 1.95 3.55 4.49v5.2Z" />
            </svg>
            <span className="contact-method-label">LinkedIn</span>
            <svg className="contact-method-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>


          <span className="contact-copy-feedback" id="copy-feedback" role="status" aria-live="polite">
            {copyFeedback}
          </span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
