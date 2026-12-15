import { useEffect, useRef } from "react";
import { useIsLensClone } from "../context/LensContext";
import { HeroBackground } from "./HeroBackground";
import { PortraitVisual } from "./PortraitVisual";

type Notify = (message: string) => void;

const specializations = ["LLM Systems", "RAG & Agents", "Applied ML", "MLOps"];

const focusIndex = [
  { num: "01", label: "LLM Systems & Evaluation" },
  { num: "02", label: "RAG & Agentic Workflows" },
  { num: "03", label: "Applied Machine Learning" },
  { num: "04", label: "Production MLOps" },
];

export function HeroSection({ notify }: { notify: Notify }) {
  const isClone = useIsLensClone();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isClone) return;
    const hero = sectionRef.current;
    if (!hero) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    let parallaxFrame = 0;
    let pointerFrame = 0;
    let targetPx = 0;
    let targetPy = 0;
    let currentPx = 0;
    let currentPy = 0;

    const updateScroll = () => {
      cancelAnimationFrame(parallaxFrame);
      parallaxFrame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(1, rect.height)));
        document.documentElement.style.setProperty("--hero-scroll", `${(progress * 28).toFixed(2)}px`);
      });
    };

    const tickPointer = () => {
      currentPx += (targetPx - currentPx) * 0.08;
      currentPy += (targetPy - currentPy) * 0.08;
      document.documentElement.style.setProperty("--px", currentPx.toFixed(4));
      document.documentElement.style.setProperty("--py", currentPy.toFixed(4));

      if (Math.abs(targetPx - currentPx) > 0.002 || Math.abs(targetPy - currentPy) > 0.002) {
        pointerFrame = requestAnimationFrame(tickPointer);
      } else {
        pointerFrame = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || coarsePointer.matches || reducedMotion.matches) return;
      const rect = hero.getBoundingClientRect();
      targetPx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      targetPy = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(tickPointer);
    };

    const onPointerLeave = () => {
      targetPx = 0;
      targetPy = 0;
      if (!pointerFrame && !reducedMotion.matches) pointerFrame = requestAnimationFrame(tickPointer);
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", onPointerLeave);
    updateScroll();

    return () => {
      window.removeEventListener("scroll", updateScroll);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      cancelAnimationFrame(parallaxFrame);
      cancelAnimationFrame(pointerFrame);
    };
  }, [isClone]);

  return (
    <section
      ref={sectionRef}
      className="hero"
      id={isClone ? undefined : "about"}
      aria-labelledby={isClone ? undefined : "hero-title"}
    >
      <HeroBackground />

      <div className="hero-inner hero-container">
        {/* Zone 1: Introduction & Identity */}
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span>Thapar Institute</span>
            <i aria-hidden="true" />
            <span>B.Tech CSE</span>
            <i aria-hidden="true" />
            <span>Class of 2027</span>
          </p>

          <h1 id={isClone ? undefined : "hero-title"} className="hero-name">
            <span>Kunal</span>
            <span>Gupta</span>
          </h1>

          <h2 className="hero-headline">
            I build AI that works <br className="desktop-break" />
            beyond the demo.
          </h2>

          <p className="hero-description">
            LLM-powered systems, RAG pipelines and applied machine learning — engineered with clear thinking, measurable outcomes, and a bias toward shipping.
          </p>

          <ul className="hero-tags" aria-label="Technical specializations">
            {specializations.map((item, index) => (
              <li key={item} style={{ "--delay": `${index * 65}ms` } as React.CSSProperties}>
                {item}
              </li>
            ))}
          </ul>

          <div className="hero-actions">
            <button
              type="button"
              className="button button-light magnetic"
              data-cursor="Work"
              onClick={() => notify("The Work page is coming in the next portfolio phase.")}
            >
              <span>Explore My Work</span>
              <span className="button-arrow" aria-hidden="true">↗</span>
            </button>

            <a
              className="button button-outline magnetic"
              data-cursor="Contact"
              href="#contact"
            >
              <span>Get in Touch</span>
              <span className="button-arrow" aria-hidden="true">↘</span>
            </a>
          </div>

          <div className="hero-footer-cue">
            <p className="hero-note">
              <span className="note-rule" aria-hidden="true" />
              Practical AI, thoughtfully engineered.
            </p>
            <a className="scroll-cue" href="#what-i-do" data-cursor="Scroll">
              <span className="scroll-mouse" aria-hidden="true" />
              <span>Scroll to explore</span>
            </a>
          </div>
        </div>

        {/* Zone 2: Portrait & Visual Centerpiece */}
        <PortraitVisual />

        {/* Zone 3: Editorial Supporting Information */}
        <aside className="hero-profile" aria-label="Profile overview">
          <div className="profile-header">
            <span className="profile-index">
              PROFILE <i aria-hidden="true" /> 01
            </span>
            <span className="profile-status">
              <span className="availability-dot" aria-hidden="true" />
              Open to roles
            </span>
          </div>

          <h3 className="profile-role">AI / ML Engineer</h3>

          <p className="profile-bio">
            B.Tech CSE undergraduate at <strong>Thapar Institute</strong> (Class of 2027). Open to AI/ML, Applied AI, and LLM engineering internships and collaborations.
          </p>

          <div className="profile-rule" aria-hidden="true" />

          <span className="profile-label">CORE FOCUS AREAS</span>
          <ol className="profile-focus-list">
            {focusIndex.map((item) => (
              <li key={item.num}>
                <span className="focus-num">{item.num}</span>
                <span className="focus-name">{item.label}</span>
              </li>
            ))}
          </ol>

          <div className="profile-rule" aria-hidden="true" />

          <a className="profile-contact" href="#contact" data-cursor="Connect">
            <span>Connect with me</span>
            <span className="profile-arrow" aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>
    </section>
  );
}
