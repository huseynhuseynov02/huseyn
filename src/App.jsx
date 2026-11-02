import { useEffect } from "react";
import { asset } from "./asset.js";
import { Loader, Rail, SiteChrome } from "./components/Chrome.jsx";
import { About, Career, Hero, Practice } from "./components/Sections.jsx";
import { Stack, Study, Work } from "./components/Work.jsx";
import { Contact } from "./components/Contact.jsx";
import { boot } from "./motion/boot.js";
import { mountPortrait } from "./hero/portrait.js";

export default function App() {
  useEffect(() => {
    const canvas = document.getElementById("hero3d");
    mountPortrait(canvas);
    boot();
  }, []);

  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <div className="atmosphere" aria-hidden="true">
        <div className="atmosphere-glow"></div>
        <div className="atmosphere-grain"></div>
      </div>
      <div className="scroll-line" aria-hidden="true"></div>
      <div className="jump-line" aria-hidden="true"></div>
      <Loader />
      <SiteChrome />
      <Rail />
      <a className="cv-edge" href={asset("Huseyn-Huseynov-CV.pdf")} download>CV</a>
      <div className="cursor" aria-hidden="true"></div>
      <main>
        <Hero />
        <About />
        <Practice />
        <Career />
        <Work />
        <Stack />
        <Study />
      </main>
      <Contact />
    </>
  );
}
