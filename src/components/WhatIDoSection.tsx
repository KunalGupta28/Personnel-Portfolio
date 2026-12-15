import { useEffect, useRef, useState } from "react";
import { useIsLensClone } from "../context/LensContext";

const pillars = [
  {
    title: "Generative AI",
    description: "LLM applications, RAG pipelines and AI agents built for real-world reliability.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <line x1="20" y1="8" x2="10" y2="28" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="20" y1="8" x2="30" y2="28" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="10" y1="28" x2="30" y2="28" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="20" cy="8" r="3.4" fill="#B77B58" stroke="#FFF0DC" strokeWidth="1.1" />
        <circle cx="10" cy="28" r="2.6" fill="#4B0710" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="30" cy="28" r="2.6" fill="#4B0710" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    title: "Machine learning",
    description: "Models trained, evaluated and tuned for measurable production outcomes.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M8 8V31H33" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 27C16 26 19 15 31 12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="15" cy="23" r="2.2" fill="#B77B58" />
        <circle cx="20" cy="18" r="2.2" fill="#B77B58" />
        <circle cx="25" cy="17" r="2.2" fill="#B77B58" />
        <circle cx="29" cy="13" r="2.2" fill="#B77B58" />
      </svg>
    ),
  },
  {
    title: "Deep learning",
    description: "Representation learning, vector embeddings and applied NLP architectures.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <line x1="10" y1="12" x2="20" y2="10" stroke="currentColor" strokeWidth="1.2" opacity="0.85" />
        <line x1="10" y1="12" x2="20" y2="20" stroke="currentColor" strokeWidth="1.2" opacity="0.85" />
        <line x1="10" y1="12" x2="20" y2="30" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
        <line x1="10" y1="24" x2="20" y2="10" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
        <line x1="10" y1="24" x2="20" y2="20" stroke="currentColor" strokeWidth="1.2" opacity="0.85" />
        <line x1="10" y1="24" x2="20" y2="30" stroke="currentColor" strokeWidth="1.2" opacity="0.85" />
        <line x1="20" y1="10" x2="31" y2="20" stroke="currentColor" strokeWidth="1.35" />
        <line x1="20" y1="20" x2="31" y2="20" stroke="currentColor" strokeWidth="1.35" />
        <line x1="20" y1="30" x2="31" y2="20" stroke="currentColor" strokeWidth="1.35" />
        <circle cx="10" cy="12" r="2.3" fill="#4B0710" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="10" cy="24" r="2.3" fill="#4B0710" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="20" cy="10" r="2.3" fill="#4B0710" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="2.3" fill="#4B0710" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="20" cy="30" r="2.3" fill="#4B0710" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="31" cy="20" r="3.2" fill="#B77B58" stroke="#FFF0DC" strokeWidth="1" />
      </svg>
    ),
  },
  {
    title: "MLOps",
    description: "Containerized APIs, experiment tracking, monitoring and reproducible shipping.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M14.5 26C10.9 26 8 23.3 8 20C8 16.7 10.9 14 14.5 14C17.8 14 19.6 17.2 20 20C20.4 22.8 22.2 26 25.5 26C29.1 26 32 23.3 32 20C32 16.7 29.1 14 25.5 14C22.2 14 20.4 17.2 20 20C19.6 22.8 17.8 26 14.5 26Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="20" r="2.2" fill="#B77B58" />
      </svg>
    ),
  },
];

type ToolItem = {
  name: string;
  mark: React.ReactNode;
};

const tools: ToolItem[] = [
  {
    name: "Python",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 3C6.8 3 7 4.4 7 4.4V6.5H10.1V7.2H5.6C5.6 7.2 3.5 7 3.5 10.1C3.5 13.2 5.3 13 5.3 13H6.6V11.4C6.6 11.4 6.5 9.6 8.3 9.6H11.5C11.5 9.6 13.1 9.6 13.1 8V4.6C13.1 4.6 13.4 3 10 3Z" stroke="currentColor" strokeWidth="1.3" />
        <path d="M10 17C13.2 17 13 15.6 13 15.6V13.5H9.9V12.8H14.4C14.4 12.8 16.5 13 16.5 9.9C16.5 6.8 14.7 7 14.7 7H13.4V8.6C13.4 8.6 13.5 10.4 11.7 10.4H8.5C8.5 10.4 6.9 10.4 6.9 12V15.4C6.9 15.4 6.6 17 10 17Z" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    name: "PyTorch",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M13.8 6.4A5.5 5.5 0 1 1 6.2 6.4L10 2.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="13.5" cy="5.2" r="1.1" fill="#B77B58" />
      </svg>
    ),
  },
  {
    name: "LangGraph",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="5" cy="10" r="2" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="15" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="15" cy="14.5" r="2" stroke="currentColor" strokeWidth="1.3" />
        <path d="M7 9.2L13 6.3M7 10.8L13 13.7" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    name: "RAG",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3.5" y="4" width="6" height="8" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="13.8" cy="12.8" r="2.7" stroke="currentColor" strokeWidth="1.3" />
        <path d="M15.8 14.8L17.4 16.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "FastAPI",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.3" />
        <path d="M10.8 5.4L7.2 10.6H10L9.2 14.6L12.8 9.4H10L10.8 5.4Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "SQL",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <ellipse cx="10" cy="5.5" rx="5.5" ry="2.2" stroke="currentColor" strokeWidth="1.3" />
        <path d="M4.5 5.5V14.5C4.5 15.7 7 16.7 10 16.7C13 16.7 15.5 15.7 15.5 14.5V5.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M4.5 10C4.5 11.2 7 12.2 10 12.2C13 12.2 15.5 11.2 15.5 10" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    name: "Docker",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M3 11.5H15.5C15.5 14.5 13.2 16 9.5 16C5.6 16 3 14.2 3 11.5Z" stroke="currentColor" strokeWidth="1.3" />
        <rect x="5" y="8" width="2.4" height="2.4" stroke="currentColor" strokeWidth="1.1" />
        <rect x="8.2" y="8" width="2.4" height="2.4" stroke="currentColor" strokeWidth="1.1" />
        <rect x="8.2" y="4.8" width="2.4" height="2.4" stroke="currentColor" strokeWidth="1.1" />
        <rect x="11.4" y="8" width="2.4" height="2.4" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    ),
  },
  {
    name: "MLflow",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4 13.5C6.5 8 8.5 5.5 10 5.5C11.5 5.5 13.5 8 16 13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="10" cy="5.5" r="1.4" fill="#B77B58" />
        <circle cx="4.5" cy="13.5" r="1.3" fill="currentColor" />
        <circle cx="15.5" cy="13.5" r="1.3" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Scikit-learn",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="8" cy="11" r="4.5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="13.2" cy="7.8" r="2.8" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    name: "Power BI",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="4" y="10.5" width="2.6" height="5.5" rx="0.7" stroke="currentColor" strokeWidth="1.2" />
        <rect x="8.7" y="7.5" width="2.6" height="8.5" rx="0.7" stroke="currentColor" strokeWidth="1.2" />
        <rect x="13.4" y="4" width="2.6" height="12" rx="0.7" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    name: "Pandas",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M6.5 4V16M10 4V8.5M10 11.5V16M13.5 4V16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    mark: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="1.3" />
        <path d="M6.8 9.2H10.2M8.5 9.2V14M13.8 9.6C13.2 9.1 12.2 9.1 11.8 9.7C11.4 10.3 12 10.9 12.8 11.2C13.6 11.5 14 12.1 13.7 12.8C13.4 13.5 12.3 13.8 11.5 13.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function WhatIDoSection() {
  const isClone = useIsLensClone();
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (isClone) return;
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isClone]);

  return (
    <section
      ref={sectionRef}
      className={`what-section${revealed ? " is-revealed" : ""}`}
      id={isClone ? undefined : "what-i-do"}
      aria-labelledby={isClone ? undefined : "what-heading"}
    >
      <div className="hero-container what-inner">
        <p className="what-kicker what-seq" style={{ "--seq": "0ms" } as React.CSSProperties}>
          What I do
        </p>

        <h2 id={isClone ? undefined : "what-heading"} className="what-statement">
          <span className="what-seq" style={{ "--seq": "130ms" } as React.CSSProperties}>
            I design and build AI systems,
          </span>
          <span className="what-seq" style={{ "--seq": "260ms" } as React.CSSProperties}>
            from the first idea to deployment.
          </span>
        </h2>

        <div className="what-pillars">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.title}
              className="pillar-card what-seq"
              style={{ "--seq": `${400 + index * 140}ms` } as React.CSSProperties}
            >
              <div className="pillar-icon">{pillar.icon}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div
        className="what-marquee what-seq"
        style={{ "--seq": "960ms" } as React.CSSProperties}
        id={isClone ? undefined : "skills"}
        aria-label="Technology stack"
      >
        <div className="what-marquee-window">
          <div className="what-marquee-track">
            {[0, 1].map((copy) => (
              <ul className="what-marquee-list" key={copy} aria-hidden={copy === 1}>
                {tools.map((tool) => (
                  <li key={`${copy}-${tool.name}`}>
                    <span className="what-tool-icon">{tool.mark}</span>
                    <span>{tool.name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
