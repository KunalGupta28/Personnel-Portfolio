import { useEffect } from "react";
import type { WorkProject } from "../data/projects";

type CaseStudyModalProps = {
  project: WorkProject | null;
  onClose: () => void;
};

/** Accessible modal presenting verified architecture, benchmark results, and limitations. */
export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="case-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={onClose}
    >
      <div className="case-modal" onClick={(event) => event.stopPropagation()}>
        <div className="case-modal-header">
          <div>
            <span className="case-modal-index">CASE STUDY · {project.index}</span>
            <h3 id="case-modal-title">{project.title}</h3>
            <p className="case-modal-meta">{project.meta}</p>
          </div>
          <button type="button" className="case-modal-close" onClick={onClose} aria-label="Close case study">
            ✕
          </button>
        </div>

        <div className="case-modal-body">
          <section className="case-block">
            <h4>Problem</h4>
            <p>{project.caseStudy.problem}</p>
          </section>

          <section className="case-block">
            <h4>System Architecture</h4>
            <ul>
              {project.caseStudy.architecture.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="case-block">
            <h4>Evaluation & Results</h4>
            <p>{project.caseStudy.evaluation}</p>
            <div className="case-results-grid">
              {project.results.map((r) => (
                <div className="case-result-stat" key={r.text}>
                  <strong>{r.metric}</strong>
                  <span>{r.text}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="case-block case-block--muted">
            <h4>Documented Limitations</h4>
            <p>{project.caseStudy.limitation}</p>
          </section>
        </div>

        <div className="case-modal-footer">
          <div className="case-modal-stack">
            {project.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <a
            className="button button-light"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>View on GitHub</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
