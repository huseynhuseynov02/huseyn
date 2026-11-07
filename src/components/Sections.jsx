import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Enter, SPRING_SOFT } from "../motion/ui.jsx";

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
        <canvas id="hero3d" aria-label="Animated particle sculpture"></canvas>
      </div>
      <div className="hero-role">
        <div className="hero-role-in hero-anim d3">
          <p className="role-kicker">A</p>
          <div className="role-slot">
            <p className="role-word" data-role-word>Co-founder</p>
          </div>
          <p className="role-place" data-role-place>of DevJoint</p>
        </div>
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

const practices = [
  {
    title: "Develop",
    copy: "I build and maintain web application features across the frontend and the backend. That includes fullstack work at Stage17 and frontend internships at FlyRank AI and CodeAlpha.",
    tools: ["HTML5", "CSS3", "JavaScript", "React.js", "Java", "Python", "C", "OOP", "Data structures"],
  },
  {
    title: "Found",
    copy: "DevJoint is an IT education platform in Baku. I lead a team of 10+. The previous cohort reached 500+ participants across Frontend, Backend, Fullstack, Data Science, Data Analytics, and AI Engineering. The free, self-paced, and mentor-led tiers include scholarships up to 100%.",
    tools: ["Team leadership", "Partnerships", "Entrepreneurship", "Mentorship", "Curriculum"],
  },
  {
    title: "Audit",
    copy: "At MilliSec I train in governance, risk, compliance, and IT audit. I hold ISC2’s Foundations of Governance, Risk, and Compliance certificate.",
    tools: ["Governance", "Risk assessment", "Security controls", "Security auditing", "Regulatory compliance"],
  },
];

export function Practice() {
  const [active, setActive] = useState(null);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const toggle = (title) => () => setActive((cur) => (cur === title ? null : title));

  return (
    <section className="section what-section" id="practice">
      <div className="inner">
        <h2 data-reveal>What <span className="grad">I do</span></h2>
        <div
          className={"what-cards" + (active ? " has-active" : "")}
          onMouseLeave={fine ? () => setActive(null) : undefined}
        >
          <span className="what-line what-line-top" aria-hidden="true"></span>
          <span className="what-line what-line-bottom" aria-hidden="true"></span>
          <span className="what-line what-line-left" aria-hidden="true"></span>
          <span className="what-line what-line-right" aria-hidden="true"></span>
          {practices.map((item, index) => {
            const on = active === item.title;
            return (
              <article
                className={"what-card" + (on ? " is-active" : "") + (active && !on ? " is-sibling" : "")}
                key={item.title}
                style={{ "--n": index }}
                onMouseEnter={fine ? () => setActive(item.title) : undefined}
              >
                {index > 0 && <span className="what-line what-line-split" aria-hidden="true"></span>}
                <i className="what-corner what-corner-tl" aria-hidden="true"></i>
                <i className="what-corner what-corner-tr" aria-hidden="true"></i>
                <i className="what-corner what-corner-bl" aria-hidden="true"></i>
                <i className="what-corner what-corner-br" aria-hidden="true"></i>
                <button
                  type="button"
                  className="what-head"
                  aria-expanded={on ? "true" : "false"}
                  onClick={fine ? undefined : toggle(item.title)}
                >
                  <h3>{item.title}</h3>
                  <span className="what-arrow" aria-hidden="true"></span>
                </button>
                <div className="what-body">
                  <p className="panel-kicker">Description</p>
                  <p className="what-copy">{item.copy}</p>
                  <div className="what-tools">
                    <p className="panel-kicker">Skillset and tools</p>
                    <ul className="tags">
                      {item.tools.map((tool) => <li key={tool}>{tool}</li>)}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const jobs = [
  {
    id: "dj",
    now: true,
    role: "Co-founder & CEO",
    org: "DevJoint",
    href: "https://devjoint.dev",
    dates: "Jan 2026 – Present · Baku",
    year: "Now",
    copy: "Co-founded and lead an IT education platform. Six tracks, a team of 10+, and a previous cohort of 500+.",
  },
  {
    id: "s17",
    now: true,
    role: "Fullstack Developer",
    org: "Stage17",
    href: "https://stage17.me",
    dates: "Apr 2026 – Present · Baku",
    year: "Now",
    copy: "Develop and maintain web application features across the frontend and the backend.",
  },
  {
    id: "fly",
    now: false,
    role: "Front-end AI Engineer Intern",
    org: "FlyRank AI",
    href: "",
    dates: "Jul 2026 – Aug 2026 · Remote",
    year: "2026",
    copy: "Worked on frontend development for AI-driven products.",
  },
  {
    id: "code",
    now: false,
    role: "Frontend Developer Intern",
    org: "CodeAlpha",
    href: "",
    dates: "Jul 2026 – Aug 2026 · Remote",
    year: "2026",
    copy: "Completed frontend development tasks using HTML, CSS, and JavaScript.",
  },
];

export function Career() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState({});

  useEffect(() => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setOpen({ dj: true, s17: true, fly: true, code: true });
    }
  }, []);

  return (
    <section className="section" id="career" data-motion>
      <div className="inner">
        <Enter className="section-head">
          <h2>My career & <span className="grad">experience</span></h2>
        </Enter>
        <ol className="timeline">
          <li className="timeline-rail" aria-hidden="true">
            <i className="timeline-dot"></i>
          </li>
          {jobs.map((job, index) => {
            const shown = Boolean(open[job.id]);
            return (
              <li key={job.id} className={"job" + (job.now ? " is-now" : "") + (shown ? " is-open" : "")}>
                <i className="spot" aria-hidden="true"></i>
                <span className="job-mark" aria-hidden="true"></span>
                <Enter className="job-main" delay={index * 0.06}>
                  <button
                    type="button"
                    className="job-toggle"
                    aria-expanded={shown ? "true" : "false"}
                    onClick={() => setOpen((cur) => ({ ...cur, [job.id]: !cur[job.id] }))}
                  >
                    <h3>{job.role}</h3>
                  </button>
                  <p className="org">
                    {job.href ? (
                      <a href={job.href} target="_blank" rel="noopener noreferrer">{job.org}</a>
                    ) : job.org}
                  </p>
                  <p className="dates">{job.dates}</p>
                </Enter>
                <Enter tag="p" className="year" delay={index * 0.06}><span>{job.year}</span></Enter>
                <AnimatePresence initial={false}>
                  {shown && (
                    <motion.div
                      key={job.id}
                      className="job-more"
                      initial={reduce ? false : { height: 0, opacity: 0, filter: "blur(4px)" }}
                      animate={{ height: "auto", opacity: 1, filter: "none" }}
                      exit={reduce ? undefined : { height: 0, opacity: 0, filter: "blur(4px)" }}
                      transition={reduce ? { duration: 0 } : SPRING_SOFT}
                      style={{ overflow: "hidden" }}
                    >
                      <p className="job-copy">{job.copy}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
