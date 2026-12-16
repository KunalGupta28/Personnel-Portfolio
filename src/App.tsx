import { useEffect, useState } from "react";
import { CustomCursor } from "./components/CustomCursor";
import { CvSection } from "./components/CvSection";
import { ExperienceEducationSection } from "./components/ExperienceEducationSection";
import { FloatingDepthLayer } from "./components/FloatingDepthLayer";
import { HeroSection } from "./components/HeroSection";
import { Navigation } from "./components/Navigation";
import { RolesSection } from "./components/RolesSection";
import { ScrollProgress } from "./components/ScrollProgress";
import { ContactSection, Footer } from "./components/Sections";
import { SkillsSection } from "./components/SkillsSection";
import { WhatIDoSection } from "./components/WhatIDoSection";
import { WorkSection } from "./components/WorkSection";
import { LensCloneBoundary, LensStateProvider } from "./context/LensContext";

export default function App() {
  const [toast, setToast] = useState("");
  const notify = (message: string) => setToast(message);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );
    revealItems.forEach((item) => revealObserver.observe(item));

    return () => {
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const futureMessage = (name: string) => notify(`${name} is coming in the next portfolio phase.`);

  return (
    <LensStateProvider>
      <ScrollProgress />
      <LensCloneBoundary isClone={false}>
        <div id="top" />
        <Navigation onFuturePage={futureMessage} />
        <main className="main-depth-canvas">
          <FloatingDepthLayer />
          <HeroSection notify={notify} />
          <WhatIDoSection />
          <WorkSection />
          <SkillsSection />
          <RolesSection />
          <ExperienceEducationSection notify={notify} />
          <CvSection notify={notify} />
          <ContactSection notify={notify} />
        </main>
        <Footer onFuturePage={futureMessage} />
      </LensCloneBoundary>
      <CustomCursor
        renderNav={() => <Navigation onFuturePage={futureMessage} />}
        renderHero={() => <HeroSection notify={notify} />}
      />
      <div className={`toast${toast ? " is-visible" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </LensStateProvider>
  );
}
