import { useEffect, useState } from "react";
import { workProjects, type WorkProject } from "../data/projects";
import { CaseStudyModal } from "./CaseStudyModal";
import { WorkCardVisual } from "./WorkCardVisual";

export function WorkSection() {
  // -1 = overview 3-card fan; 0..2 = focused project index
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [pausedAuto, setPausedAuto] = useState<boolean>(false);
  const [caseStudy, setCaseStudy] = useState<WorkProject | null>(null);

  const focusedProject = activeIndex >= 0 ? workProjects[activeIndex] : null;

  useEffect(() => {
    setActiveStep(0);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex < 0 || pausedAuto || caseStudy) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [activeIndex, pausedAuto, caseStudy]);

  const handleSelectProject = (index: number) => {
    setActiveIndex(index);
    setPausedAuto(false);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? -1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= workProjects.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="work-section" id="work" aria-labelledby="work-heading">
      <div className="hero-container work-shell">
        {activeIndex === -1 ? (
          /* Overview 3-Card Fan */
          <div className="work-overview">
            <div className="work-overview-head">
              <div>
                <span className="work-eyebrow">SELECTED WORK · 01 — 03</span>
                <h2 id="work-heading" className="work-title">
                  Selected work
                </h2>
                <p className="work-subtitle">Three systems, and the evidence that they work.</p>
              </div>

              <div className="work-overview-actions">
                <div className="sticky-note sticky-note--compact" aria-hidden="true">
                  <span className="sticky-pin" />
                  <span>Click a card to inspect</span>
                </div>
                <button
                  type="button"
                  className="button button-light"
                  onClick={() => handleSelectProject(0)}
                >
                  <span>Inspect projects</span>
                  <span className="button-arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            <div className="work-fan-grid">
              {workProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  className={`work-card work-card--fan work-card--slot-${idx}`}
                  style={{ "--card-accent": project.accent } as React.CSSProperties}
                  onClick={() => handleSelectProject(idx)}
                  aria-label={`Inspect ${project.title}`}
                >
                  <div className="work-card-head">
                    <strong>{project.title}</strong>
                    <span>{project.index}</span>
                  </div>

                  <WorkCardVisual project={project} activeStep={2} />

                  <div className="work-card-stack">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : focusedProject ? (
          /* Focused 3D Project Stage */
          <div
            className="work-stage"
            onMouseEnter={() => setPausedAuto(true)}
            onMouseLeave={() => setPausedAuto(false)}
          >
            <div className="work-stage-topbar">
              <div className="work-stage-crumbs">
                <span className="work-eyebrow">SELECTED WORK · {focusedProject.index}</span>
                <button
                  type="button"
                  className="work-back-pill"
                  onClick={() => setActiveIndex(-1)}
                >
                  ← All 3 projects
                </button>
              </div>

              <div className="work-dots" role="tablist" aria-label="Select project">
                {workProjects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={proj.title}
                    className={`work-dot${idx === activeIndex ? " is-active" : ""}`}
                    onClick={() => handleSelectProject(idx)}
                  />
                ))}
              </div>
            </div>

            <div className="work-stage-grid">
              {/* Left Editorial Info + Interactive Steps + Key Results Sticky Note */}
              <div className="work-stage-left">
                <h2 id="work-heading" className="work-project-title">
                  {focusedProject.title}
                </h2>
                <p className="work-project-tagline">{focusedProject.tagline}</p>
                <p className="work-project-meta">{focusedProject.meta}</p>

                <div className="work-steps" role="tablist" aria-label="System workflow steps">
                  {focusedProject.steps.map((step, sIdx) => {
                    const isActive = sIdx === activeStep;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`work-step-btn${isActive ? " is-active" : ""}`}
                        onClick={() => {
                          setPausedAuto(true);
                          setActiveStep(sIdx);
                        }}
                      >
                        <span className="work-step-num">{step.id}</span>
                        <span className="work-step-copy">
                          <strong>{step.label}</strong>
                          {isActive ? <small>{step.detail}</small> : null}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="sticky-note sticky-note--results">
                  <span className="sticky-pin" aria-hidden="true" />
                  <span className="sticky-title">Key results</span>
                  <ul className="sticky-list">
                    {focusedProject.results.map((item) => (
                      <li key={item.text}>
                        <strong>{item.metric}</strong>
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right 3D Card Deck + Controls */}
              <div className="work-stage-right">
                <div className="work-deck">
                  {workProjects.map((project, idx) => {
                    const rel = (idx - activeIndex + workProjects.length) % workProjects.length;
                    const roleClass = rel === 0 ? "is-front" : rel === 1 ? "is-next" : "is-back";
                    return (
                      <div
                        key={project.id}
                        className={`work-card work-card--deck ${roleClass}`}
                        style={{ "--card-accent": project.accent } as React.CSSProperties}
                        onClick={rel !== 0 ? () => handleSelectProject(idx) : undefined}
                        role={rel !== 0 ? "button" : undefined}
                        tabIndex={rel !== 0 ? 0 : undefined}
                        aria-label={rel !== 0 ? `Switch to ${project.title}` : undefined}
                        onKeyDown={
                          rel !== 0
                            ? (event) => {
                                if (event.key === "Enter" || event.key === " ") {
                                  event.preventDefault();
                                  handleSelectProject(idx);
                                }
                              }
                            : undefined
                        }
                      >
                        <div className="work-card-head">
                          <strong>{project.title}</strong>
                          <span>{project.index}</span>
                        </div>

                        <WorkCardVisual
                          project={project}
                          activeStep={rel === 0 ? activeStep : 2}
                        />

                        <div className="work-card-stack">
                          {project.stack.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="work-stage-controls">
                  <button
                    type="button"
                    className="button button-light"
                    onClick={() => setCaseStudy(focusedProject)}
                  >
                    <span>Read the case study</span>
                    <span className="button-arrow" aria-hidden="true">↗</span>
                  </button>

                  <a
                    className="button button-outline"
                    href={focusedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>GitHub</span>
                    <span className="button-arrow" aria-hidden="true">↗</span>
                  </a>

                  <div className="work-arrows">
                    <button
                      type="button"
                      className="work-arrow-btn"
                      onClick={handlePrev}
                      aria-label="Previous project"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="work-arrow-btn"
                      onClick={handleNext}
                      aria-label="Next project"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <CaseStudyModal project={caseStudy} onClose={() => setCaseStudy(null)} />
    </section>
  );
}
