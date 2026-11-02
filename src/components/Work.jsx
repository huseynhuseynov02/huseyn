import { asset } from "../asset.js";

function Preview({ file }) {
  return <img className="site-preview" src={asset("previews/" + file)} alt="" width="1280" height="800" />;
}

export function Work() {
  return (
    <section className="section work-section" id="work">
      <div className="inner section-head" data-reveal>
        <h2>My <span className="grad">work</span></h2>
        <span className="hint">05</span>
      </div>
      <div className="work-bleed">
        <div className="work-row" tabIndex={0} aria-label="Selected work. Scroll sideways.">
          <article className="card card-wide">
            <a className="card-face" href="https://devjoint.dev" target="_blank" rel="noopener noreferrer">
              <div className="visual visual-dj">
                <div className="visual-top"><span>01 — Platform</span><span>Baku</span></div>
                <div className="zoom">
                  <p className="visual-stat">500+</p>
                  <p className="visual-caption">participants in the previous cohort</p>
                  <ul className="mini-stats">
                    <li><strong>10+</strong><span>team</span></li>
                    <li><strong>6</strong><span>tracks</span></li>
                  </ul>
                </div>
                <ul className="pills">
                  <li>Frontend</li><li>Backend</li><li>Fullstack</li>
                  <li>Data Science</li><li>Data Analytics</li><li>AI Engineering</li>
                </ul>
                <Preview file="devjoint.jpg" />
                <span className="preview-note">Open site</span>
              </div>
              <div className="card-meta"><span className="num">01</span><div><h3>DevJoint</h3><p>IT education platform</p></div></div>
              <p className="card-copy">Co-founder and CEO. Mentor-led and self-paced training, a team of 10+, and scholarships up to 100%.</p>
              <p className="tools-label">Tools and features</p>
              <p className="tools">Leadership, curriculum, six learning tracks</p>
              <p className="card-link"><span>devjoint.dev</span></p>
            </a>
          </article>

          <article className="card">
            <a className="card-face" href="https://stage17.me" target="_blank" rel="noopener noreferrer">
              <div className="visual visual-s17">
                <div className="visual-top"><span>02 — Product</span><span>Baku</span></div>
                <div className="window zoom">
                  <div className="window-bar"><i></i><i></i><i></i></div>
                  <div className="window-body">
                    <div className="window-side"><span></span><span></span><span></span><span></span></div>
                    <div className="window-main">
                      <b></b><em></em><em className="short"></em>
                      <div className="cells"><i></i><i></i><i></i></div>
                    </div>
                  </div>
                </div>
                <div className="visual-top"><span>Frontend & backend</span><span>Stage17</span></div>
                <Preview file="stage17.jpg" />
                <span className="preview-note">Open site</span>
              </div>
              <div className="card-meta"><span className="num">02</span><div><h3>Stage17</h3><p>Fullstack developer</p></div></div>
              <p className="card-copy">Web application features, from the interface through to the backend. Apr 2026 – Present.</p>
              <p className="tools-label">Tools and features</p>
              <p className="tools">Frontend, backend, product features</p>
              <p className="card-link"><span>stage17.me</span></p>
            </a>
          </article>

          <article className="card">
            <a className="card-face" href="https://deyerx.tech" target="_blank" rel="noopener noreferrer">
              <div className="visual visual-dx">
                <div className="visual-top"><span>03 — Product</span><span>Baku</span></div>
                <div className="zoom">
                  <p className="visual-stat">3.5×</p>
                  <p className="visual-caption">sales-focused SMM and Meta ads</p>
                </div>
                <ul className="pills"><li>Landing</li><li>SMM</li><li>Meta ads</li><li>Content</li></ul>
                <Preview file="deyerx.jpg" />
                <span className="preview-note">Open site</span>
              </div>
              <div className="card-meta"><span className="num">03</span><div><h3>DeyerX</h3><p>SMM landing page</p></div></div>
              <p className="card-copy">Digital SMM and performance marketing site. Social content, Meta ads, and a consultation path built around sales.</p>
              <p className="tools-label">Tools and features</p>
              <p className="tools">Landing page, social content, performance ads</p>
              <p className="card-link"><span>deyerx.tech</span></p>
            </a>
          </article>

          <article className="card">
            <a className="card-face" href="https://flyrank.ai" target="_blank" rel="noopener noreferrer">
              <div className="visual visual-fly">
                <svg className="net zoom" viewBox="0 0 800 420" fill="none" aria-hidden="true">
                  <g stroke="rgba(243,243,241,0.35)" strokeWidth="1.4">
                    <path d="M70 110 L230 170 L390 70 L560 180 L730 100" />
                    <path d="M110 320 L250 220 L430 350 L610 240 L740 360" />
                    <path d="M230 170 L250 220" />
                    <path d="M390 70 L430 350" />
                    <path d="M560 180 L610 240" />
                  </g>
                  <g fill="#f3f3f1">
                    <circle cx="70" cy="110" r="4" /><circle cx="230" cy="170" r="4" />
                    <circle cx="560" cy="180" r="4" /><circle cx="730" cy="100" r="4" />
                    <circle cx="110" cy="320" r="4" /><circle cx="250" cy="220" r="4" />
                    <circle cx="430" cy="350" r="4" /><circle cx="610" cy="240" r="4" />
                    <circle cx="740" cy="360" r="4" />
                  </g>
                  <circle cx="390" cy="70" r="8" fill="#3ec8ff" />
                </svg>
                <p className="fly-line zoom">AI products, on the front end.</p>
                <div className="visual-top"><span>04 — Interface</span><span>Remote</span></div>
                <Preview file="flyrank.jpg" />
                <span className="preview-note">Open site</span>
              </div>
              <div className="card-meta"><span className="num">04</span><div><h3>FlyRank AI</h3><p>Front-end AI engineer intern</p></div></div>
              <p className="card-copy">Frontend development for AI-driven products. Jul 2026 – Aug 2026. Remote.</p>
              <p className="tools-label">Tools and features</p>
              <p className="tools">Frontend, AI product interfaces</p>
              <p className="card-link"><span>flyrank.ai</span></p>
            </a>
          </article>

          <article className="card">
            <a className="card-face" href="https://codealpha.tech" target="_blank" rel="noopener noreferrer">
              <div className="visual visual-code">
                <div className="visual-top"><span>05 — Interface</span><span>Remote</span></div>
                <div className="stack zoom"><span>HTML</span><span className="outline">CSS</span><span>JS</span></div>
                <div className="visual-top"><span>CodeAlpha</span><span>2026</span></div>
                <Preview file="codealpha.jpg" />
                <span className="preview-note">Open site</span>
              </div>
              <div className="card-meta"><span className="num">05</span><div><h3>CodeAlpha</h3><p>Frontend developer intern</p></div></div>
              <p className="card-copy">Frontend development tasks in HTML, CSS, and JavaScript. Jul 2026 – Aug 2026. Remote.</p>
              <p className="tools-label">Tools and features</p>
              <p className="tools">HTML, CSS, JavaScript</p>
              <p className="card-link"><span>codealpha.tech</span></p>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

const words = ["HTML5", "CSS3", "JavaScript", "React.js", "Java", "Python", "C", "OOP", "Data structures", "Governance", "Risk", "Compliance", "Security auditing", "Leadership"];
const drifts = [-0.8, 0.45, 1, -0.35, 0.7, -1, 0.25, 0.85, -0.55, 0.6, -0.2, 0.9, -0.75, 0.4];

export function Stack() {
  const line = words.join(" — ") + " —\u00a0";
  return (
    <section className="section stack-section" id="stack">
      <div className="inner section-head" data-reveal>
        <h2>My <span className="grad">techstack</span></h2>
      </div>
      <div className="stack-field" data-stack>
        {words.map((word, index) => (
          <span key={word} style={{ "--d": drifts[index] }}>{word}</span>
        ))}
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <p>{line}</p>
          <p>{line}</p>
        </div>
      </div>
    </section>
  );
}

function Row({ name, detail, when }) {
  return (
    <div className="row">
      <b>{name}</b>
      <span>{detail}</span>
      <em>{when}</em>
    </div>
  );
}

export function Study() {
  return (
    <section className="section" id="study">
      <div className="inner">
        <div className="section-head" data-reveal>
          <h2>Education</h2>
        </div>
        <div className="block" data-reveal>
          <h3 className="block-title">Study</h3>
          <Row name="Azerbaijan Technical University" detail="BSc Computer Science, SABAH Groups" when="2025 – 2029" />
          <Row name="IE Business School" detail="Semester Program in Entrepreneurship" when="Jan 2026 – Jul 2026" />
        </div>
        <div className="block" data-reveal>
          <h3 className="block-title">Training</h3>
          <Row name="MilliSec" detail="GRC & IT Audit" when="Jul 2026 – Present" />
          <Row name="SABAH.HUB" detail="Entrepreneurship Program" when="Feb 2026 – Jun 2026" />
          <Row name="Peerstack Academy" detail="Fullstack Development, 5 months" when="2025 – 2026" />
        </div>
        <div className="block" data-reveal>
          <h3 className="block-title">Certifications</h3>
          <Row name="Foundations of Governance, Risk, and Compliance" detail="ISC2" when="Jul 2026" />
          <Row name="Entrepreneurship" detail="The Chinese University of Hong Kong" when="Jun 2026" />
          <Row name="Programming with JavaScript" detail="Meta" when="Mar 2026" />
          <Row name="Introduction to Front-End Development" detail="Meta" when="Mar 2026" />
          <Row name="Introduction to Software Engineering" detail="Qwasar Silicon Valley" when="Feb 2026" />
          <Row name="Generative AI: Introduction and Applications" detail="IBM" when="Jan 2026" />
        </div>
      </div>
    </section>
  );
}
