export function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="hello hero-anim d1">Hello! I'm</p>
        <h1>
          <span className="hero-anim d2">Huseyn</span>
          <span className="hero-anim d3">Huseynov</span>
        </h1>
        <p className="hero-meta hero-anim d4">
          <span>Baku, Azerbaijan</span>
          <span data-clock>--:--</span>
        </p>
      </div>
      <div className="portrait hero-anim d2">
        <div className="glow" aria-hidden="true"></div>
        <canvas id="hero3d" aria-label="Stylized 3D portrait of Huseyn Huseynov"></canvas>
      </div>
      <div className="hero-role hero-anim d3">
        <p className="role-kicker">A</p>
        <div className="role-slot">
          <p className="role-word" data-role-word>Co-founder</p>
        </div>
        <p className="role-place" data-role-place>of DevJoint</p>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="inner about-grid">
        <div data-reveal>
          <p className="eyebrow">About me</p>
          <h2>I lead an IT education platform and build fullstack products.</h2>
          <div className="prose">
            <p>I’m a computer science student at Azerbaijan Technical University, SABAH Groups, through 2029. I co-founded DevJoint in Baku: mentor-led and self-paced training across six tracks, a team of 10+, and a previous cohort of 500+.</p>
            <p>I work as a fullstack developer at Stage17. I interned on the frontend at FlyRank AI and CodeAlpha. Since July 2026 I have been training in governance, risk, compliance, and IT audit at MilliSec.</p>
            <p>In 2026 I also finished a semester in entrepreneurship at IE Business School, an entrepreneurship program at SABAH.HUB, and a five-month fullstack program at Peerstack Academy.</p>
          </div>
          <dl className="facts">
            <div><dt>Based</dt><dd>Baku, Azerbaijan</dd></div>
            <div><dt>Languages</dt><dd>Azerbaijani, native<br />English, upper-intermediate (B2)</dd></div>
            <div><dt>Focus</dt><dd>Fullstack product, IT education, GRC</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Practice() {
  return (
    <section className="section what-section" id="practice">
      <div className="inner">
        <h2 data-reveal>What <span className="grad">I do</span></h2>
        <div className="what-layout">
          <div className="switch" role="tablist" aria-label="What I do">
            <button type="button" role="tab" id="tab-develop" aria-controls="panel-develop" aria-selected="true">Develop</button>
            <button type="button" role="tab" id="tab-found" aria-controls="panel-found" aria-selected="false" tabIndex={-1}>Found</button>
            <button type="button" role="tab" id="tab-audit" aria-controls="panel-audit" aria-selected="false" tabIndex={-1}>Audit</button>
          </div>
          <div className="panel" data-reveal>
            <div id="panel-develop" role="tabpanel" aria-labelledby="tab-develop">
              <p className="panel-kicker">Description</p>
              <p>I build and maintain web application features across the frontend and the backend. That includes fullstack work at Stage17 and frontend internships at FlyRank AI and CodeAlpha.</p>
              <p className="panel-kicker">Skillset and tools</p>
              <ul className="tags">
                <li>HTML5</li><li>CSS3</li><li>JavaScript</li><li>React.js</li>
                <li>Java</li><li>Python</li><li>C</li><li>OOP</li><li>Data structures</li>
              </ul>
            </div>
            <div id="panel-found" role="tabpanel" aria-labelledby="tab-found" hidden>
              <p className="panel-kicker">Description</p>
              <p>DevJoint is an IT education platform in Baku. I lead a team of 10+. The previous cohort reached 500+ participants across Frontend, Backend, Fullstack, Data Science, Data Analytics, and AI Engineering. The free, self-paced, and mentor-led tiers include scholarships up to 100%.</p>
              <p className="panel-kicker">Skillset and tools</p>
              <ul className="tags">
                <li>Team leadership</li><li>Partnerships</li><li>Entrepreneurship</li><li>Mentorship</li><li>Curriculum</li>
              </ul>
            </div>
            <div id="panel-audit" role="tabpanel" aria-labelledby="tab-audit" hidden>
              <p className="panel-kicker">Description</p>
              <p>At MilliSec I train in governance, risk, compliance, and IT audit. I hold ISC2’s Foundations of Governance, Risk, and Compliance certificate.</p>
              <p className="panel-kicker">Skillset and tools</p>
              <ul className="tags">
                <li>Governance</li><li>Risk assessment</li><li>Security controls</li><li>Security auditing</li><li>Regulatory compliance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Career() {
  return (
    <section className="section" id="career">
      <div className="inner">
        <div className="section-head" data-reveal>
          <h2>My career & <span className="grad">experience</span></h2>
        </div>
        <ol className="timeline">
          <li className="job is-now" data-reveal>
            <div>
              <h3>Co-founder & CEO</h3>
              <p className="org"><a href="https://devjoint.dev" target="_blank" rel="noopener noreferrer">DevJoint</a></p>
              <p className="dates">Jan 2026 – Present · Baku</p>
            </div>
            <p className="year"><span>Now</span></p>
            <p className="job-copy">Co-founded and lead an IT education platform. Six tracks, a team of 10+, and a previous cohort of 500+.</p>
          </li>
          <li className="job is-now" data-reveal>
            <div>
              <h3>Fullstack Developer</h3>
              <p className="org"><a href="https://stage17.me" target="_blank" rel="noopener noreferrer">Stage17</a></p>
              <p className="dates">Apr 2026 – Present · Baku</p>
            </div>
            <p className="year"><span>Now</span></p>
            <p className="job-copy">Develop and maintain web application features across the frontend and the backend.</p>
          </li>
          <li className="job" data-reveal>
            <div>
              <h3>Front-end AI Engineer Intern</h3>
              <p className="org">FlyRank AI</p>
              <p className="dates">Jul 2026 – Aug 2026 · Remote</p>
            </div>
            <p className="year"><span>2026</span></p>
            <p className="job-copy">Worked on frontend development for AI-driven products.</p>
          </li>
          <li className="job" data-reveal>
            <div>
              <h3>Frontend Developer Intern</h3>
              <p className="org">CodeAlpha</p>
              <p className="dates">Jul 2026 – Aug 2026 · Remote</p>
            </div>
            <p className="year"><span>2026</span></p>
            <p className="job-copy">Completed frontend development tasks using HTML, CSS, and JavaScript.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
