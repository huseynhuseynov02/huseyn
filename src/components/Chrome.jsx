import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { asset } from "../asset.js";
import { CopyEmail, SPRING_NAV, SPRING_SOFT } from "../motion/ui.jsx";
import { IconGitHub, IconLinkedIn, IconMail, IconMenu, IconPhone, IconWhatsApp } from "./icons.jsx";

const LINKS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "study", label: "Study" },
  { id: "contact", label: "Contact" },
];

export function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading portfolio">
      <div className="loader-marquee" aria-hidden="true">
        <div className="loader-track">
          <span>A co-founder · A fullstack developer · A GRC trainee ·&nbsp;</span>
          <span>A co-founder · A fullstack developer · A GRC trainee ·&nbsp;</span>
        </div>
      </div>
      <div className="loader-pill" data-load-pill aria-hidden="true">
        <span className="loader-glow"></span>
        <span className="loader-text">
          <span data-load-label>Loading</span>
          <span data-load-pct>0%</span>
          <i data-load-bar></i>
        </span>
      </div>
    </div>
  );
}

function PillLink({ id, label, current, pillId, delay = 0, onNavigate }) {
  const on = current === id;
  return (
    <a
      href={"#" + id}
      className="blur-enter"
      style={{ "--enter": delay }}
      aria-current={on ? "true" : undefined}
      data-cursor="disable"
      onClick={onNavigate}
    >
      {on && (
        <motion.span
          layoutId={pillId}
          className="nav-pill"
          transition={SPRING_NAV}
          aria-hidden="true"
        />
      )}
      <span>{label}</span>
      <span aria-hidden="true">{label}</span>
    </a>
  );
}

export function SiteChrome() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("about");
  const reduce = useReducedMotion();
  const buttonRef = useRef(null);
  const opened = useRef(false);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("portfolio:close-menu", close);
    return () => window.removeEventListener("portfolio:close-menu", close);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    [main, footer].forEach((el) => {
      if (el) el.inert = open;
    });
    if (open) {
      opened.current = true;
      const first = document.querySelector(".menu-nav a");
      if (first) first.focus({ preventScroll: true });
    } else if (opened.current && buttonRef.current) {
      buttonRef.current.focus({ preventScroll: true });
    }
    return () => {
      document.body.classList.remove("menu-open");
      [main, footer].forEach((el) => {
        if (el) el.inert = false;
      });
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return undefined;
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setCurrent((prev) => (prev === entry.target.id ? prev : entry.target.id));
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
    return () => spy.disconnect();
  }, []);

  const shut = () => setOpen(false);

  return (
    <div data-react-chrome="">
      <header className="header">
        <a className="brand blur-enter" style={{ "--enter": 0 }} href="#top" data-cursor="disable">Huseyn</a>
        <CopyEmail className="header-mail copy-email blur-enter" style={{ "--enter": 2 }} data-cursor="disable" />
        <nav className="nav" aria-label="Primary">
          {LINKS.map((link, index) => (
            <PillLink key={link.id} id={link.id} label={link.label} current={current} pillId="active-nav-pill" delay={index + 1} />
          ))}
        </nav>
        <button
          ref={buttonRef}
          className="menu-btn blur-enter"
          style={{ "--enter": 5 }}
          type="button"
          aria-expanded={open ? "true" : "false"}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <IconMenu />
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            id="menu"
            initial={reduce ? false : { height: 0, opacity: 0, filter: "blur(4px)" }}
            animate={{ height: "auto", opacity: 1, filter: "none" }}
            exit={reduce ? undefined : { height: 0, opacity: 0, filter: "blur(4px)" }}
            transition={reduce ? { duration: 0 } : SPRING_SOFT}
          >
            <div className="menu-clip">
              <div className="menu-top">
                <span>Huseyn Huseynov</span>
                <button className="menu-close" type="button" onClick={shut}>Close</button>
              </div>
              <nav className="menu-nav" aria-label="Mobile">
                {LINKS.map((link) => (
                  <PillLink key={link.id} id={link.id} label={link.label} current={current} pillId="active-menu-pill" onNavigate={shut} />
                ))}
                <a href={asset("Huseyn-Huseynov-CV.pdf")} download onClick={shut}>CV</a>
              </nav>
              <div className="menu-bottom">
                <a href="mailto:huseynhuseynov.contact@gmail.com"><IconMail />Email</a>
                <a href="https://github.com/huseynhuseynov02" target="_blank" rel="noopener noreferrer"><IconGitHub />GitHub</a>
                <a href="https://wa.me/994993327202" target="_blank" rel="noopener noreferrer"><IconWhatsApp />WhatsApp</a>
                <a href="https://www.linkedin.com/in/huseyn--huseynov" target="_blank" rel="noopener noreferrer"><IconLinkedIn />LinkedIn</a>
              </div>
              <CopyEmail className="copy-email menu-copy" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Rail() {
  return (
    <aside className="rail" aria-label="Contact links" data-cursor="dock">
      <a href="mailto:huseynhuseynov.contact@gmail.com" aria-label="Email"><IconMail /></a>
      <a href="https://www.linkedin.com/in/huseyn--huseynov" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><IconLinkedIn /></a>
      <a href="https://github.com/huseynhuseynov02" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><IconGitHub /></a>
      <a href="https://wa.me/994993327202" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><IconWhatsApp /></a>
      <a href="tel:+994993327202" aria-label="Phone"><IconPhone /></a>
    </aside>
  );
}
