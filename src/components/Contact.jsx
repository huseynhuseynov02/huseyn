import { asset } from "../asset.js";
import { IconGitHub, IconLinkedIn, IconWhatsApp } from "./icons.jsx";

export function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="inner">
        <p className="eyebrow">Contact</p>
        <h2 className="display" data-reveal>Get in <span className="grad">touch</span></h2>
        <dl className="contact-list">
          <div data-reveal>
            <dt>Email</dt>
            <dd><a href="mailto:huseynhuseynov.contact@gmail.com">huseynhuseynov.contact@gmail.com</a></dd>
          </div>
          <div data-reveal>
            <dt>Phone</dt>
            <dd><a href="tel:+994993327202">+994 99 332 72 02</a></dd>
          </div>
          <div data-reveal>
            <dt>Location</dt>
            <dd>Baku, Azerbaijan</dd>
          </div>
          <div data-reveal>
            <dt>Social</dt>
            <dd className="social-links">
              <a href="https://www.linkedin.com/in/huseyn--huseynov" target="_blank" rel="noopener noreferrer"><IconLinkedIn />LinkedIn</a>
              <a href="https://github.com/huseynhuseynov02" target="_blank" rel="noopener noreferrer"><IconGitHub />GitHub</a>
              <a href="https://wa.me/994993327202" target="_blank" rel="noopener noreferrer"><IconWhatsApp />WhatsApp</a>
            </dd>
          </div>
          <div data-reveal>
            <dt>CV</dt>
            <dd><a href={asset("Huseyn-Huseynov-CV.pdf")} download>Download PDF</a></dd>
          </div>
        </dl>
        <div className="legal">
          <span>© <span data-year>2026</span> Huseyn Huseynov</span>
          <span>Baku, Azerbaijan</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
