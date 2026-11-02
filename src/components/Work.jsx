import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { asset } from "../asset.js";
import { Enter, LayoutPing, SPRING_SOFT } from "../motion/ui.jsx";

function Preview({ file }) {
  return <img className="site-preview" src={asset("previews/" + file)} alt="" width="1280" height="800" />;
}

function CardMore({ show, href, host, copy, tools }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.div
          className="card-details"
          initial={reduce ? false : { height: 0, opacity: 0, filter: "blur(4px)" }}
          animate={{ height: "auto", opacity: 1, filter: "none" }}
          exit={reduce ? undefined : { height: 0, opacity: 0, filter: "blur(4px)" }}
          transition={reduce ? { duration: 0 } : SPRING_SOFT}
          style={{ overflow: "hidden" }}
        >
          <p className="card-copy">{copy}</p>
          <p className="tools-label">Tools and features</p>
          <p className="tools">{tools}</p>
          <p className="card-link">
            <a href={href} target="_blank" rel="noopener noreferrer">
              <span>{host}</span>
              <i className="ext" aria-hidden="true">↗</i>
            </a>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Work() {
  const [fine, setFine] = useState(false);
  const [open, setOpen] = useState(null);
  const [shown, setShown] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setShown(true);
      return undefined;
    }
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setShown(true);
      watch.disconnect();
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.01 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const tap = (id) => (event) => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    event.preventDefault();
    setOpen((cur) => (cur === id ? null : id));
  };

  return (
    <section ref={ref} className={"section work-section is-pinned" + (shown ? " is-in" : "")} id="work" data-motion>
      <LayoutPing />
      <div className="work-sticky">
      <Enter className="inner section-head">
        <h2>My <span className="grad">work</span></h2>
        <span className="hint">05</span>
      </Enter>
      <div className="work-bleed">
        <div className="work-row is-track" tabIndex={0} aria-label="Selected work. Scroll sideways.">
          <article className={"card card-wide" + (open === "dj" ? " is-open" : "")} style={{ "--i": 0 }}>
            <a className="card-face" href="https://devjoint.dev" target="_blank" rel="noopener noreferrer" onClick={tap("dj")}>
              <i className="spot" aria-hidden="true"></i>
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
            </a>
            <CardMore show={fine || open === "dj"} href="https://devjoint.dev" host="devjoint.dev" copy="Co-founder and CEO. Mentor-led and self-paced training, a team of 10+, and scholarships up to 100%." tools="Leadership, curriculum, six learning tracks" />
          </article>

          <article className={"card" + (open === "s17" ? " is-open" : "")} style={{ "--i": 1 }}>
            <a className="card-face" href="https://stage17.me" target="_blank" rel="noopener noreferrer" onClick={tap("s17")}>
              <i className="spot" aria-hidden="true"></i>
              <div className="visual visual-cover">
                <Preview file="stage17.jpg" />
              </div>
              <div className="card-meta"><span className="num">02</span><div><h3>Stage17</h3><p>Fullstack developer</p></div></div>
            </a>
            <CardMore show={fine || open === "s17"} href="https://stage17.me" host="stage17.me" copy="Web application features, from the interface through to the backend. Apr 2026 – Present." tools="Frontend, backend, product features" />
          </article>

          <article className={"card" + (open === "dx" ? " is-open" : "")} style={{ "--i": 2 }}>
            <a className="card-face" href="https://deyerx.tech" target="_blank" rel="noopener noreferrer" onClick={tap("dx")}>
              <i className="spot" aria-hidden="true"></i>
              <div className="visual visual-cover">
                <Preview file="deyerx.jpg" />
              </div>
              <div className="card-meta"><span className="num">03</span><div><h3>DeyerX</h3><p>SMM landing page</p></div></div>
            </a>
            <CardMore show={fine || open === "dx"} href="https://deyerx.tech" host="deyerx.tech" copy="Digital SMM and performance marketing site. Social content, Meta ads, and a consultation path built around sales." tools="Landing page, social content, performance ads" />
          </article>

          <article className={"card" + (open === "fly" ? " is-open" : "")} style={{ "--i": 3 }}>
            <a className="card-face" href="https://flyrank.ai" target="_blank" rel="noopener noreferrer" onClick={tap("fly")}>
              <i className="spot" aria-hidden="true"></i>
              <div className="visual visual-cover">
                <Preview file="flyrank.jpg" />
              </div>
              <div className="card-meta"><span className="num">04</span><div><h3>FlyRank AI</h3><p>Front-end AI engineer intern</p></div></div>
            </a>
            <CardMore show={fine || open === "fly"} href="https://flyrank.ai" host="flyrank.ai" copy="Frontend development for AI-driven products. Jul 2026 – Aug 2026. Remote." tools="Frontend, AI product interfaces" />
          </article>

          <article className={"card" + (open === "code" ? " is-open" : "")} style={{ "--i": 4 }}>
            <a className="card-face" href="https://codealpha.tech" target="_blank" rel="noopener noreferrer" onClick={tap("code")}>
              <i className="spot" aria-hidden="true"></i>
              <div className="visual visual-cover">
                <Preview file="codealpha.jpg" />
              </div>
              <div className="card-meta"><span className="num">05</span><div><h3>CodeAlpha</h3><p>Frontend developer intern</p></div></div>
            </a>
            <CardMore show={fine || open === "code"} href="https://codealpha.tech" host="codealpha.tech" copy="Frontend development tasks in HTML, CSS, and JavaScript. Jul 2026 – Aug 2026. Remote." tools="HTML, CSS, JavaScript" />
          </article>
        </div>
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
          <span key={word} data-tip={word} style={{ "--d": drifts[index] }}><i>{word}</i></span>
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
