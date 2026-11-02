import { asset } from "../asset.js";
import { IconGitHub, IconLinkedIn, IconMail, IconMenu, IconPhone, IconWhatsApp } from "./icons.jsx";

export function Loader() {
  return (
    <div className="loader" role="status" aria-label="Loading portfolio">
      <div className="loader-marquee" aria-hidden="true">
        <div className="loader-track">
          <span>A co-founder · A fullstack developer · A GRC trainee ·&nbsp;</span>
          <span>A co-founder · A fullstack developer · A GRC trainee ·&nbsp;</span>
        </div>
      </div>
      <div className="loader-pill" aria-hidden="true">
        <span data-load-label>Loading</span>
        <span data-load-pct>0%</span>
        <i data-load-bar></i>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="header">
      <a className="brand" href="#top">Huseyn</a>
      <a className="header-mail" href="mailto:huseynhuseynov.contact@gmail.com">huseynhuseynov.contact@gmail.com</a>
      <nav className="nav" aria-label="Primary">
        <a href="#about" aria-label="About"><span>About</span><span aria-hidden="true">About</span></a>
        <a href="#work" aria-label="Work"><span>Work</span><span aria-hidden="true">Work</span></a>
        <a href="#study" aria-label="Study"><span>Study</span><span aria-hidden="true">Study</span></a>
        <a href="#contact" aria-label="Contact"><span>Contact</span><span aria-hidden="true">Contact</span></a>
      </nav>
      <button className="menu-btn" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu">
        <IconMenu />
      </button>
    </header>
  );
}

export function Rail() {
  return (
    <aside className="rail hero-anim d4" aria-label="Contact links">
      <a href="mailto:huseynhuseynov.contact@gmail.com" aria-label="Email"><IconMail /></a>
      <a href="https://www.linkedin.com/in/huseyn--huseynov" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><IconLinkedIn /></a>
      <a href="https://github.com/huseynhuseynov02" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><IconGitHub /></a>
      <a href="https://wa.me/994993327202" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><IconWhatsApp /></a>
      <a href="tel:+994993327202" aria-label="Phone"><IconPhone /></a>
    </aside>
  );
}

export function Menu() {
  return (
    <div className="menu" id="menu" hidden>
      <div className="menu-top">
        <span>Huseyn Huseynov</span>
        <button className="menu-close" type="button">Close</button>
      </div>
      <nav className="menu-nav" aria-label="Mobile">
        <a href="#about">About</a>
        <a href="#work">Work</a>
        <a href="#study">Study</a>
        <a href="#contact">Contact</a>
        <a href={asset("Huseyn-Huseynov-CV.pdf")} download>CV</a>
      </nav>
      <div className="menu-bottom">
        <a href="mailto:huseynhuseynov.contact@gmail.com">Email</a>
        <a href="https://github.com/huseynhuseynov02" target="_blank" rel="noopener noreferrer"><IconGitHub />GitHub</a>
        <a href="https://wa.me/994993327202" target="_blank" rel="noopener noreferrer"><IconWhatsApp />WhatsApp</a>
        <a href="https://www.linkedin.com/in/huseyn--huseynov" target="_blank" rel="noopener noreferrer"><IconLinkedIn />LinkedIn</a>
      </div>
    </div>
  );
}
