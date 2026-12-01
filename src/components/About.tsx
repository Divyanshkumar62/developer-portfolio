import React from 'react';

const About: React.FC = () => {
  return (
    <section className="content-section" id="about" aria-labelledby="about-title">
      <div className="content-inner about-layout">
        <div className="about-copy">
          <p className="section-kicker">Who I am</p>
          <h2 id="about-title">About</h2>
          <p className="content-intro">
            I’m a backend developer working mostly in Java and Spring Boot. At StapuBox, a sports platform, I build and test production services: payments and tournament registration, notification channels, and the performance work that made slow APIs fast.
            <br />
            <br />
            What I care about most is correctness under pressure: concurrency, retries and partial failure. Ledgerline, my double-entry payments ledger, is where I go deep on that, and I contribute fixes to open-source Java projects such as Spring Cloud, WireMock and Kroxylicious.
          </p>
        </div>

        <aside className="code-window" aria-label="Sample Spring Boot REST controller code">
          <div className="editor-bar">
            <span className="editor-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="editor-file">DeveloperController.java</span>
            <span className="editor-language">JAVA 21</span>
          </div>
          <div className="code-content" aria-hidden="true">
            <span className="code-line">
              <span className="line-number">01</span>
              <span className="token-variable">@RestController</span>
            </span>
            <span className="code-line">
              <span className="line-number">02</span>
              <span className="token-variable">@RequestMapping</span>(<span className="token-string">"/api/v1/profile"</span>)
            </span>
            <span className="code-line">
              <span className="line-number">03</span>
              <span className="token-keyword">public class</span> <span className="token-module">DeveloperController</span> {'{'}
            </span>
            <span className="code-line">
              <span className="line-number">04</span>
            </span>
            <span className="code-line">
              <span className="line-number">05</span>    <span className="token-variable">@GetMapping</span>
            </span>
            <span className="code-line">
              <span className="line-number">06</span>    <span className="token-keyword">public</span> <span className="token-module">Map</span>&lt;<span className="token-module">String</span>, <span className="token-module">Object</span>&gt; <span className="token-function">about</span>() {'{'}
            </span>
            <span className="code-line">
              <span className="line-number">07</span>        <span className="token-keyword">return</span> <span className="token-module">Map</span>.<span className="token-function">of</span>(
            </span>
            <span className="code-line">
              <span className="line-number">08</span>            <span className="token-string">"name"</span>, <span className="token-string">"Divyansh Kumar"</span>,
            </span>
            <span className="code-line">
              <span className="line-number">09</span>            <span className="token-string">"focus"</span>, <span className="token-module">List</span>.<span className="token-function">of</span>(<span className="token-string">"Java"</span>, <span className="token-string">"Spring Boot"</span>),
            </span>
            <span className="code-line">
              <span className="line-number">10</span>            <span className="token-string">"mindset"</span>, <span className="token-string">"Correctness under concurrency"</span>
            </span>
            <span className="code-line">
              <span className="line-number">11</span>        );
            </span>
            <span className="code-line">
              <span className="line-number">12</span>    {'}'}
            </span>
            <span className="code-line">
              <span className="line-number">13</span>{'}'}
            </span>
          </div>
          <div className="editor-footer">
            <span>Spring Boot · Java 21</span>
            <span className="editor-state">
              <i /> API design
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default About;
