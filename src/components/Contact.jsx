import { asset } from "../asset.js";
import { CopyEmail, Enter } from "../motion/ui.jsx";
import { IconGitHub, IconLinkedIn, IconWhatsApp } from "./icons.jsx";

export function Contact() {
  return (
    <footer className="contact" id="contact" data-motion>
      <div className="inner">
        <Enter>
          <p className="eyebrow">Contact</p>
        </Enter>
        <Enter delay={0.06}>
          <h2 className="display">Get in <span className="grad">touch</span></h2>
        </Enter>
        <dl className="contact-list">
          <Enter tag="div" delay={0.12}>
            <dt>Email</dt>
            <dd><CopyEmail /></dd>
          </Enter>
          <Enter tag="div" delay={0.18}>
            <dt>Phone</dt>
            <dd><a href="tel:+994993327202">+994 99 332 72 02</a></dd>
          </Enter>
          <Enter tag="div" delay={0.24}>
            <dt>Location</dt>
            <dd>Baku, Azerbaijan</dd>
          </Enter>
          <Enter tag="div" delay={0.3}>
            <dt>Social</dt>
            <dd className="social-links">
              <a href="https://www.linkedin.com/in/huseyn--huseynov" target="_blank" rel="noopener noreferrer"><IconLinkedIn />LinkedIn <i className="ext" aria-hidden="true">↗</i></a>
              <a href="https://github.com/huseynhuseynov02" target="_blank" rel="noopener noreferrer"><IconGitHub />GitHub <i className="ext" aria-hidden="true">↗</i></a>
              <a href="https://wa.me/994993327202" target="_blank" rel="noopener noreferrer"><IconWhatsApp />WhatsApp <i className="ext" aria-hidden="true">↗</i></a>
            </dd>
          </Enter>
          <Enter tag="div" delay={0.36}>
            <dt>CV</dt>
            <dd><a href={asset("Huseyn-Huseynov-CV.pdf")} download>Download PDF</a></dd>
          </Enter>
        </dl>
        <Enter className="legal" delay={0.42}>
          <span>© <span data-year>2026</span> Huseyn Huseynov</span>
          <span>Baku, Azerbaijan</span>
          <a href="#top">Back to top</a>
        </Enter>
      </div>
    </footer>
  );
}
