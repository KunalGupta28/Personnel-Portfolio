import type { WorkProject } from "../data/projects";

type VisualProps = {
  project: WorkProject;
  activeStep: number;
};

/**
 * Interactive data/system visualization inside each 3D project card.
 * Reacts visually to the currently selected project step (0, 1, or 2).
 */
export function WorkCardVisual({ project, activeStep }: VisualProps) {
  if (project.id === "rdt") {
    // 40-commit evaluation grid from eval/results/evaluation_report.md
    const cells = [
      0, 0, 1, 0, 1, 1, 0, 1,
      1, 0, 0, 0, 0, 1, 1, 1,
      0, 0, 0, 1, 1, 1, 1, 0,
      0, 0, 0, 0, 1, 0, 0, 1,
      1, 0, 0, 0, 0, 0, 0, 0,
    ];

    return (
      <div className="card-visual">
        <div className="cv-graph-strip">
          <div className={`cv-node${activeStep === 0 ? " is-lit" : ""}`}>
            <span>AST + Git</span>
            <small>76 files · 200 commits</small>
          </div>
          <span className="cv-pipe" aria-hidden="true">→</span>
          <div className={`cv-node${activeStep === 1 ? " is-lit" : ""}`}>
            <span>Neo4j + Qdrant</span>
            <small>Cypher + MiniLM</small>
          </div>
          <span className="cv-pipe" aria-hidden="true">→</span>
          <div className={`cv-node${activeStep === 2 ? " is-lit" : ""}`}>
            <span>Impact Score</span>
            <small>40-commit eval</small>
          </div>
        </div>

        <p className="cv-subhead">
          {activeStep === 0
            ? "Structural edges: CALLS, IMPORTS, CO_CHANGED_WITH"
            : activeStep === 1
              ? "Hybrid retrieval merging graph paths & embeddings"
              : "Direct AST targets vs dynamic dispatch (40 commits)"}
        </p>

        <div className="cv-matrix" aria-hidden="true">
          {cells.map((hit, idx) => (
            <span
              key={idx}
              className={`cv-cell${hit ? " is-hit" : ""}${activeStep === 2 && hit ? " is-pulse" : ""}`}
            />
          ))}
        </div>

        <div className="cv-kpi-row">
          <div>
            <strong>0.50</strong>
            <span>F1 on direct AST targets (Path, Choice, Argument)</span>
          </div>
          <span className="cv-pill-note">Click repo</span>
        </div>
      </div>
    );
  }

  if (project.id === "vectube") {
    return (
      <div className="card-visual">
        <div className="cv-video-frame">
          <div className="cv-video-screen">
            <span className="cv-play-dot" />
            <span className="cv-video-label">
              {activeStep === 0
                ? "yt-navigate-finish · Faster-Whisper STT"
                : activeStep === 1
                  ? "5 parallel ChromaDB queries · SHA-256 dedup"
                  : "Chrome MV3 Side Panel + Nuxt 3 ready"}
            </span>
          </div>
        </div>

        <div className="cv-channels">
          {[
            { name: "Whisper STT", pct: activeStep === 0 ? "96%" : "82%", lit: activeStep === 0 },
            { name: "5× Query RAG", pct: activeStep === 1 ? "100%" : "88%", lit: activeStep === 1 },
            { name: "Dedup Context", pct: activeStep === 2 ? "94%" : "78%", lit: activeStep === 2 },
          ].map((ch) => (
            <div className={`cv-channel-row${ch.lit ? " is-lit" : ""}`} key={ch.name}>
              <span>{ch.name}</span>
              <div className="cv-bar-track">
                <div className="cv-bar-fill" style={{ width: ch.pct }} />
              </div>
            </div>
          ))}
        </div>

        <div className="cv-kpi-row">
          <div>
            <strong>5×</strong>
            <span>query expansion · local Ollama or cloud LLMs</span>
          </div>
          <span className="cv-pill-note">MV3 + Sanic</span>
        </div>
      </div>
    );
  }

  // Capstone EEG Assistive BCI
  const accuracyPct = activeStep === 0 ? 78 : activeStep === 1 ? 86 : 93.5;
  const gaugeRotation = -90 + (accuracyPct / 100) * 180;

  return (
    <div className="card-visual">
      <div className="cv-eeg-header">
        <div className={`cv-eeg-chip${activeStep === 0 ? " is-lit" : ""}`}>
          <strong>118 ch</strong>
          <span>Raw cap</span>
        </div>
        <span className="cv-pipe" aria-hidden="true">→</span>
        <div className={`cv-eeg-chip${activeStep === 1 ? " is-lit" : ""}`}>
          <strong>65.9 ch</strong>
          <span>GC_PageRank</span>
        </div>
        <span className="cv-pipe" aria-hidden="true">→</span>
        <div className={`cv-eeg-chip${activeStep === 2 ? " is-lit" : ""}`}>
          <strong>93.50%</strong>
          <span>Ensemble CV</span>
        </div>
      </div>

      <div className="cv-gauge-wrap">
        <svg className="cv-gauge-svg" viewBox="0 0 200 112" fill="none" aria-hidden="true">
          <path
            d="M 24 98 A 76 76 0 0 1 176 98"
            stroke="rgba(121, 11, 19, 0.16)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="3 5"
          />
          <path
            d="M 24 98 A 76 76 0 0 1 169 68"
            stroke="#790B13"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="3 5"
          />
          <g transform={`rotate(${gaugeRotation} 100 98)`}>
            <line x1="100" y1="98" x2="100" y2="34" stroke="#2A1718" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <circle cx="100" cy="98" r="5.5" fill="#790B13" />
          <text x="16" y="109" fill="#70585A" fontSize="9" fontFamily="IBM Plex Mono, monospace">0%</text>
          <text x="92" y="14" fill="#70585A" fontSize="9" fontFamily="IBM Plex Mono, monospace">50%</text>
          <text x="168" y="109" fill="#70585A" fontSize="9" fontFamily="IBM Plex Mono, monospace">100%</text>
        </svg>
      </div>

      <div className="cv-kpi-row">
        <div>
          <strong>~44.2%</strong>
          <span>channel reduction · zero-leakage 10-fold CV</span>
        </div>
        <span className="cv-pill-note">21 subjects</span>
      </div>
    </div>
  );
}
