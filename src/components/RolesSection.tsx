import { useState } from "react";

type RoleCard = {
  id: string;
  badgeTag: string;
  title: string;
  summary: string;
  strapColor: string;
  tintBg: string;
  swayDuration: string;
  swayDelay: string;
  proofTitle: string;
  proofItems: string[];
  stack: string[];
};

const roles: RoleCard[] = [
  {
    id: "ai-engineer",
    badgeTag: "Best match",
    title: "AI Engineer",
    summary: "LLM agents and RAG that show their sources",
    strapColor: "#B77B58",
    tintBg: "#FBF0E4",
    swayDuration: "4.6s",
    swayDelay: "-0.4s",
    proofTitle: "Verified in MARIS, VecTube & RDT",
    proofItems: [
      "Multi-agent LangGraph research orchestration with grounded citations",
      "5× multi-query RAG expansion & SHA-256 deduplication in ChromaDB",
      "Hybrid Neo4j Cypher + Qdrant retrieval for codebase blast radius",
    ],
    stack: ["LangGraph", "Qdrant", "ChromaDB", "BM25 + RRF"],
  },
  {
    id: "ml-engineer",
    badgeTag: "02 / 05",
    title: "Machine Learning Engineer",
    summary: "Fine-tuned models, measured before and after",
    strapColor: "#A23B43",
    tintBg: "#F9EAEB",
    swayDuration: "5.3s",
    swayDelay: "-1.9s",
    proofTitle: "Verified in EEG BCI & Vision Pipelines",
    proofItems: [
      "93.50% 10-fold CV accuracy with GC_PageRank vs 92.43% full-channel",
      "Leakage-free in-fold feature & channel selection across 21 subjects",
      "YOLOv8 + Tesseract OCR, U-Net segmentation & Triplet-Loss Re-ID",
    ],
    stack: ["PyTorch", "Scikit-learn", "YOLOv8", "10-Fold CV"],
  },
  {
    id: "mlops-engineer",
    badgeTag: "03 / 05",
    title: "MLOps Engineer",
    summary: "Models that stay healthy after launch",
    strapColor: "#790B13",
    tintBg: "#F7ECE8",
    swayDuration: "4.9s",
    swayDelay: "-3.1s",
    proofTitle: "Verified in Containerized AI Services",
    proofItems: [
      "4-container Docker Compose orchestration (Neo4j, Qdrant, FastAPI, React)",
      "Async Sanic inference backend supporting local Ollama & cloud LLMs",
      "Automated 40-commit ground-truth evaluation & precision/recall reporting",
    ],
    stack: ["Docker", "FastAPI", "Sanic", "Git & Eval"],
  },
  {
    id: "data-scientist",
    badgeTag: "04 / 05",
    title: "Data Scientist",
    summary: "Raw data into decisions you can defend",
    strapColor: "#D49B6A",
    tintBg: "#FCF3E3",
    swayDuration: "5.7s",
    swayDelay: "-2.4s",
    proofTitle: "Verified in Mutual Fund & Risk Models",
    proofItems: [
      "Monte Carlo portfolio risk simulations & Mutual Fund scenario testing",
      "Exploratory statistical modeling, variance checks & trend validation",
      "50,000+ financial records modeled across 10+ datasets in Python & SQL",
    ],
    stack: ["Python", "Monte Carlo", "Pandas", "SciPy"],
  },
  {
    id: "data-analyst",
    badgeTag: "05 / 05",
    title: "Data Analyst",
    summary: "Clean KPIs, star schemas and decision-ready BI",
    strapColor: "#8D4B43",
    tintBg: "#F9EFE6",
    swayDuration: "5.1s",
    swayDelay: "-0.9s",
    proofTitle: "Verified in Financial Intelligence Platform",
    proofItems: [
      "Financial Intelligence Platform: ETL workflows, SQLite warehouse & Streamlit KPIs",
      "Star-schema data modeling & automated data quality checks across 10+ datasets",
      "Executive Power BI dashboards turning 50,000+ financial records into clarity",
    ],
    stack: ["Power BI", "SQL & ETL", "Streamlit", "SQLite"],
  },
];

function RoleIcon({ id }: { id: string }) {
  if (id === "ai-engineer") {
    return (
      <svg className="role-svg role-svg--agents" viewBox="0 0 80 60" fill="none" aria-hidden="true">
        <line x1="40" y1="15" x2="20" y2="43" stroke="#790B13" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="40" y1="15" x2="40" y2="45" stroke="#790B13" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="40" y1="15" x2="60" y2="43" stroke="#790B13" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="33" y="8" width="14" height="10" rx="3" fill="#790B13" />
        <circle className="role-node-a" cx="20" cy="45" r="4.8" fill="#B77B58" />
        <circle className="role-node-b" cx="40" cy="47" r="4.8" fill="#790B13" />
        <circle className="role-node-c" cx="60" cy="45" r="4.8" fill="#B77B58" />
      </svg>
    );
  }
  if (id === "ml-engineer") {
    return (
      <svg className="role-svg role-svg--curve" viewBox="0 0 80 60" fill="none" aria-hidden="true">
        <path d="M16 12V47H66" stroke="#A23B43" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path className="role-loss-path" d="M20 17C26 39 39 44 61 44" stroke="#790B13" strokeWidth="2.6" strokeLinecap="round" />
        <circle className="role-loss-dot" cx="61" cy="44" r="4" fill="#B77B58" />
      </svg>
    );
  }
  if (id === "mlops-engineer") {
    return (
      <svg className="role-svg role-svg--loop" viewBox="0 0 80 60" fill="none" aria-hidden="true">
        <path
          d="M27 40C20 40 15 35.5 15 30C15 24.5 20 20 27 20C33.5 20 37.5 26 40 30C42.5 34 46.5 40 53 40C60 40 65 35.5 65 30C65 24.5 60 20 53 20C46.5 20 42.5 26 40 30C37.5 34 33.5 40 27 40Z"
          stroke="#790B13"
          strokeOpacity="0.32"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          className="role-loop-pulse"
          d="M27 40C20 40 15 35.5 15 30C15 24.5 20 20 27 20C33.5 20 37.5 26 40 30"
          stroke="#790B13"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle className="role-loop-dot" cx="53" cy="20" r="3.8" fill="#B77B58" />
      </svg>
    );
  }
  if (id === "data-analyst") {
    return (
      <svg className="role-svg role-svg--kpi" viewBox="0 0 80 60" fill="none" aria-hidden="true">
        <rect x="14" y="13" width="52" height="34" rx="6" stroke="#790B13" strokeOpacity="0.35" strokeWidth="2" />
        <path
          className="role-kpi-line"
          d="M22 37L33 28L44 33L58 20"
          stroke="#790B13"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle className="role-kpi-dot" cx="58" cy="20" r="4" fill="#B77B58" />
        <rect x="22" y="19" width="16" height="4" rx="2" fill="#A23B43" fillOpacity="0.6" />
      </svg>
    );
  }
  return (
    <svg className="role-svg role-svg--bars" viewBox="0 0 80 60" fill="none" aria-hidden="true">
      <rect className="role-bar role-bar-1" x="18" y="34" width="8" height="14" rx="2" fill="#B77B58" />
      <rect className="role-bar role-bar-2" x="30" y="25" width="8" height="23" rx="2" fill="#A23B43" />
      <rect className="role-bar role-bar-3" x="42" y="29" width="8" height="19" rx="2" fill="#B77B58" />
      <rect className="role-bar role-bar-4" x="54" y="16" width="8" height="32" rx="2" fill="#790B13" />
    </svg>
  );
}

export function RolesSection() {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [anyHovered, setAnyHovered] = useState(false);

  const toggleFlip = (id: string) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="roles-section" id="roles" aria-labelledby="roles-heading">
      <div className="hero-container roles-inner">
        <div className="roles-header">
          <h2 id="roles-heading" className="roles-title">
            Where I’d fit on your team
          </h2>

          <div className={`sticky-note roles-sticky-note${anyHovered ? " is-engaged" : ""}`} aria-hidden="true">
            <span className="sticky-pin" />
            <span>TURN ONE OVER</span>
          </div>
        </div>

        <div className="roles-rail-stage">
          <div className="roles-rail" aria-hidden="true" />

          <div className="roles-grid">
            {roles.map((role) => {
              const isFlipped = Boolean(flipped[role.id]);
              return (
                <div
                  key={role.id}
                  className={`role-lanyard-wrap${isFlipped ? " is-flipped" : ""}`}
                  style={
                    {
                      "--strap-color": role.strapColor,
                      "--tint-bg": role.tintBg,
                      "--sway-duration": role.swayDuration,
                      "--sway-delay": role.swayDelay,
                    } as React.CSSProperties
                  }
                  onMouseEnter={() => setAnyHovered(true)}
                  onMouseLeave={() => setAnyHovered(false)}
                >
                  <div className="role-pendulum">
                    <div className="role-strap" aria-hidden="true">
                      <span className="role-clip">
                        <span className="role-clip-rivet" />
                      </span>
                    </div>

                    <button
                      type="button"
                      className="role-card-3d"
                      aria-pressed={isFlipped}
                      aria-label={`${role.title}: ${isFlipped ? "show summary" : "turn card over to see proof"}`}
                      onClick={() => toggleFlip(role.id)}
                    >
                      {/* Front Face */}
                      <div className="role-face role-face--front">
                        <div className="role-slot" aria-hidden="true" />
                        <div className="role-visual-band">
                          <RoleIcon id={role.id} />
                        </div>
                        <div className="role-card-body">
                          <span className={`role-tag${role.badgeTag === "Best match" ? " is-best" : ""}`}>
                            {role.badgeTag}
                          </span>
                          <h3>{role.title}</h3>
                          <p>{role.summary}</p>
                          <span className="role-flip-cue">
                            See the proof <span aria-hidden="true">↻</span>
                          </span>
                        </div>
                      </div>

                      {/* Back Face (Proof) */}
                      <div className="role-face role-face--back">
                        <div className="role-slot" aria-hidden="true" />
                        <div className="role-back-body">
                          <span className="role-back-kicker">{role.proofTitle}</span>
                          <ul className="role-proof-list">
                            {role.proofItems.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          <div className="role-back-stack">
                            {role.stack.map((tech) => (
                              <span key={tech}>{tech}</span>
                            ))}
                          </div>
                          <span className="role-flip-cue">
                            ← Flip back
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
