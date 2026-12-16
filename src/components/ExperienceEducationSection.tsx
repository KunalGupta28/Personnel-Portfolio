import { useRef, useState } from "react";

type NotebookPage = {
  id: string;
  tag: string;
  headline: string;
  title: string;
  detail: string;
  actionLabel?: string;
  actionHref?: string;
  isBlankNext?: boolean;
};

const pages: NotebookPage[] = [
  {
    id: "intern",
    tag: "Internship",
    headline: "Data Analyst Intern",
    title: "Analytics & Data Engineering",
    detail:
      "Processed 50,000+ financial records across 10+ datasets using Python and SQL. Built Power BI dashboards and collaborated in an Agile development environment.",
    actionLabel: "See analytics skills",
    actionHref: "#skills",
  },
  {
    id: "thapar",
    tag: "Education",
    headline: "August 2023 – June 2027",
    title: "Thapar Institute of Engineering and Technology",
    detail: "Bachelor of Engineering (B.E.) in Computer Science · Patiala, India",
    actionLabel: "See capstone work",
    actionHref: "#work",
  },
  {
    id: "school",
    tag: "Education",
    headline: "April 2022 – March 2023",
    title: "Spring Dale Public School",
    detail: "Class 12 · Ludhiana, India",
  },
  {
    id: "next",
    tag: "Next",
    headline: "Class of 2027",
    title: "Your team",
    detail: "This page is still blank. Ready to write the next chapter together.",
    isBlankNext: true,
  },
];

function Experience3DStage({ pageIndex, teamName }: { pageIndex: number; teamName: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 18).toFixed(2)),
      ry: Number((nx * 22).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const stageLabel =
    pageIndex === 0
      ? "01 // ANALYTICS & ETL STACK"
      : pageIndex === 1
        ? "02 // THAPAR · B.E. CSE"
        : pageIndex === 2
          ? "03 // ACADEMIC FOUNDATION"
          : "04 // READY TO SHIP · 2027";

  return (
    <div
      ref={stageRef}
      className="exp-3d-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={
        {
          "--tilt-rx": `${tilt.rx}deg`,
          "--tilt-ry": `${tilt.ry}deg`,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <div className="exp-3d-ambient-floor" />
      <div className="exp-3d-tilt-rig">
        <div className="exp-3d-gyro-outer" />
        <div className="exp-3d-gyro-inner" />

        {pageIndex === 0 && (
          <div className="exp-3d-stack" key="stack-0">
            <div className="exp-3d-slab exp-3d-slab--back">
              <span>SQL · ETL PIPELINE</span>
              <strong>10+ DATASETS</strong>
            </div>
            <div className="exp-3d-slab exp-3d-slab--mid">
              <span>RECORDS PROCESSED</span>
              <strong>50,000+</strong>
            </div>
            <div className="exp-3d-slab exp-3d-slab--front">
              <svg viewBox="0 0 180 70" fill="none">
                <path
                  d="M12 52L50 32L86 42L126 16L168 24"
                  stroke="#FFF0DC"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="50" cy="32" r="4.5" fill="#B77B58" />
                <circle cx="126" cy="16" r="5.5" fill="#FFF0DC" />
                <circle cx="168" cy="24" r="4" fill="#B77B58" />
              </svg>
              <div className="exp-3d-slab-foot">
                <span>POWER BI</span>
                <span>PYTHON</span>
              </div>
            </div>
          </div>
        )}

        {pageIndex === 1 && (
          <div className="exp-3d-cube-scene" key="cube-1">
            <div className="exp-3d-cube">
              <div className="exp-3d-face exp-3d-face--front">
                <span>TIET</span>
                <strong>B.E. CSE</strong>
                <small>2023 — 2027</small>
              </div>
              <div className="exp-3d-face exp-3d-face--back">
                <span>THAPAR</span>
                <strong>AI / ML</strong>
                <small>SYSTEMS</small>
              </div>
              <div className="exp-3d-face exp-3d-face--right">
                <span>PATIALA</span>
                <strong>CORE CS</strong>
                <small>INDIA</small>
              </div>
              <div className="exp-3d-face exp-3d-face--left">
                <span>RAG</span>
                <strong>AGENTS</strong>
                <small>MLOPS</small>
              </div>
              <div className="exp-3d-face exp-3d-face--top" />
              <div className="exp-3d-face exp-3d-face--bottom" />
            </div>
          </div>
        )}

        {pageIndex === 2 && (
          <div className="exp-3d-prism" key="prism-2">
            <div className="exp-3d-diamond exp-3d-diamond--a">
              <span>CLASS 12</span>
              <strong>2022–23</strong>
            </div>
            <div className="exp-3d-diamond exp-3d-diamond--b" />
            <div className="exp-3d-diamond exp-3d-diamond--c">
              <small>LUDHIANA</small>
            </div>
          </div>
        )}

        {pageIndex === 3 && (
          <div className="exp-3d-beacon" key="beacon-3">
            <div className="exp-3d-beacon-card">
              <span className="exp-3d-beacon-kicker">NEXT CHAPTER</span>
              <strong>{teamName.trim() ? teamName.trim().toUpperCase() : "YOUR TEAM"}</strong>
              <small>CLASS OF 2027 · AI / ML</small>
            </div>
            <span className="exp-3d-orbit-dot exp-3d-orbit-dot--a" />
            <span className="exp-3d-orbit-dot exp-3d-orbit-dot--b" />
          </div>
        )}
      </div>

      <div className="exp-3d-caption">
        <span className="exp-3d-pulse-dot" />
        <span>{stageLabel}</span>
      </div>
    </div>
  );
}

export function ExperienceEducationSection({ notify }: { notify: (msg: string) => void }) {
  const [pageIndex, setPageIndex] = useState(0);
  const [teamName, setTeamName] = useState("");
  const [cardCursor, setCardCursor] = useState<{
    active: boolean;
    x: number;
    y: number;
    pressed: boolean;
  }>({ active: false, x: 0, y: 0, pressed: false });

  const current = pages[pageIndex];

  const prevPage = () => setPageIndex((i) => (i > 0 ? i - 1 : pages.length - 1));
  const nextPage = () => setPageIndex((i) => (i < pages.length - 1 ? i + 1 : 0));

  const isInteractiveTarget = (target: EventTarget | null): boolean => {
    if (!(target instanceof Element)) return false;
    return Boolean(target.closest("a, button, input, form, label, textarea, select"));
  };

  const handleCardMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (isInteractiveTarget(event.target)) {
      if (cardCursor.active) {
        setCardCursor((prev) => ({ ...prev, active: false, pressed: false }));
      }
      return;
    }
    setCardCursor((prev) => ({
      ...prev,
      active: true,
      x: event.clientX,
      y: event.clientY,
    }));
  };

  const handleCardMouseLeave = () => {
    setCardCursor((prev) => ({ ...prev, active: false, pressed: false }));
  };

  const handleCardMouseDown = (event: React.MouseEvent<HTMLElement>) => {
    if (isInteractiveTarget(event.target)) return;
    setCardCursor((prev) => ({ ...prev, pressed: true }));
  };

  const handleCardMouseUp = () => {
    setCardCursor((prev) => ({ ...prev, pressed: false }));
  };

  const handleCardClick = (event: React.MouseEvent<HTMLElement>) => {
    if (isInteractiveTarget(event.target)) return;
    const selection = window.getSelection()?.toString();
    if (selection && selection.length > 0) return;
    nextPage();
  };

  const handleNextSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const target = document.getElementById("contact");
    target?.scrollIntoView({ behavior: "smooth" });
    if (teamName.trim()) {
      notify(`Excited to connect with ${teamName.trim()} — reach out below!`);
    }
  };

  return (
    <section className="exp-edu-section" id="experience" aria-labelledby="exp-edu-heading">
      <div className="hero-container exp-edu-inner">
        <div className="exp-edu-head">
          <h2 id="exp-edu-heading" className="exp-edu-title">
            Experience and education
          </h2>

          <div className="exp-edu-controls">
            <div className="exp-page-tabs" role="tablist" aria-label="Experience and education pages">
              {pages.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === pageIndex}
                  className={`exp-tab-dot${idx === pageIndex ? " is-active" : ""}`}
                  onClick={() => setPageIndex(idx)}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
            <div className="exp-arrows">
              <button type="button" className="work-arrow-btn" onClick={prevPage} aria-label="Previous page">
                ←
              </button>
              <button type="button" className="work-arrow-btn" onClick={nextPage} aria-label="Next page">
                →
              </button>
            </div>
          </div>
        </div>

        <div className="exp-stage">
          <div className="notebook-wrap">
            {/* Turned pages stack peeking on the left when pageIndex > 0 */}
            {pageIndex > 0 ? (
              <button
                type="button"
                className="notebook-turned-stack"
                onClick={prevPage}
                aria-label="Turn back to previous page"
              />
            ) : null}

            <article
              className={`notebook-card${cardCursor.active ? " has-turn-cursor" : ""}`}
              key={current.id}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              onMouseDown={handleCardMouseDown}
              onMouseUp={handleCardMouseUp}
              onClick={handleCardClick}
            >
              <div className="notebook-rings" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5].map((ring) => (
                  <span className="notebook-ring" key={ring} />
                ))}
              </div>

              <div className="notebook-content">
                <span className="notebook-tag">{current.tag}</span>
                <h3 className="notebook-headline">{current.headline}</h3>
                <p className="notebook-org">{current.title}</p>
                <p className="notebook-detail">{current.detail}</p>

                {current.actionLabel && current.actionHref ? (
                  <a className="notebook-pill-btn" href={current.actionHref}>
                    {current.actionLabel}
                  </a>
                ) : null}

                {current.isBlankNext ? (
                  <form className="notebook-next-form" onSubmit={handleNextSubmit}>
                    <input
                      type="text"
                      className="notebook-input"
                      placeholder="YOUR NAME HERE"
                      aria-label="Your team or name"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                    />
                    <button type="submit" className="notebook-cta-btn">
                      Let’s fill it in
                    </button>
                  </form>
                ) : null}
              </div>

              <div className="notebook-footer">
                <button
                  type="button"
                  className="notebook-page-turn"
                  onClick={nextPage}
                  aria-label="Turn to next page"
                >
                  {pageIndex === pages.length - 1 ? "Start over ↻" : "Next page →"}
                </button>
                <span className="notebook-folio">
                  {pageIndex + 1} / {pages.length}
                </span>
              </div>
            </article>
          </div>

          <div className="exp-companion-stage">
            <Experience3DStage pageIndex={pageIndex} teamName={teamName} />
          </div>
        </div>
      </div>

      {/* Floating clickable button cursor when hovering over notebook details */}
      <div
        className={`notebook-cursor-btn${cardCursor.active ? " is-visible" : ""}${cardCursor.pressed ? " is-pressed" : ""}`}
        style={{
          transform: `translate3d(${cardCursor.x}px, ${cardCursor.y}px, 0) translate(-50%, -50%)`,
        }}
        aria-hidden="true"
      >
        <span>{pageIndex === pages.length - 1 ? "First page ↻" : "Next page →"}</span>
      </div>
    </section>
  );
}
