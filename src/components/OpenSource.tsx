import React from 'react';

const ALL_MERGED_URL =
  'https://github.com/search?q=author%3ADivyanshkumar62+is%3Apr+is%3Amerged&type=pullrequests';

const highlights = [
  {
    project: 'Spring Cloud Zookeeper',
    number: 476,
    url: 'https://github.com/spring-cloud/spring-cloud-zookeeper/pull/476',
    title: 'Implemented reactiveProbe in ZookeeperReactiveDiscoveryClient.',
  },
  {
    project: 'WireMock',
    number: 3623,
    url: 'https://github.com/wiremock/wiremock/pull/3623',
    title: 'Removed duplicate date-parser calls in AbstractDateTimePattern.',
  },
  {
    project: 'Kroxylicious',
    number: 5296,
    url: 'https://github.com/kroxylicious/kroxylicious/pull/5296',
    title: 'Fixed DescribeConfigs to translate topic and group resources.',
  },
  {
    project: 'Kroxylicious',
    number: 5328,
    url: 'https://github.com/kroxylicious/kroxylicious/pull/5328',
    title: 'Detect a missing PKCS12 keystore password and unrecoverable key entries at load time.',
  },
];

const OpenSource: React.FC = () => {
  return (
    <section className="content-section" id="open-source" aria-labelledby="open-source-title">
      <div className="content-inner">
        <p className="section-kicker">Upstream work</p>
        <h2 id="open-source-title">Open Source</h2>
        <p className="content-intro">
          12+ merged pull requests to open-source Java projects: Spring Cloud Zookeeper, WireMock, and Kroxylicious, an
          open-source Java proxy where most of my contributions have landed.
        </p>

        <div className="skill-grid oss-grid">
          {highlights.map((pr) => (
            <article key={pr.url} className="skill-card">
              <div className="skill-card-top">
                <span>
                  {pr.project} · #{pr.number}
                </span>
              </div>
              <p>{pr.title}</p>
              <a className="project-link" href={pr.url} target="_blank" rel="noopener noreferrer">
                View merged PR <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
        <p className="oss-all">
          <a className="project-link" href={ALL_MERGED_URL} target="_blank" rel="noopener noreferrer">
            All merged pull requests <span aria-hidden="true">↗</span>
          </a>
        </p>
      </div>
    </section>
  );
};

export default OpenSource;
