import { useId } from "react";
import { useIsLensClone, useSharedLensState } from "../context/LensContext";

/**
 * Centerpiece portrait with multi-ring SVG AI orbital system, ambient rim glow,
 * subtle depth parallax, and a refined interactive telemetry badge.
 */
export function PortraitVisual() {
  const isClone = useIsLensClone();
  const { badgeHovered, setBadgeHovered } = useSharedLensState();
  const uid = useId();
  const warmGradId = `orbitGradWarm-${uid}`;
  const copperGradId = `orbitGradCopper-${uid}`;

  return (
    <div className="hero-visual" aria-label={isClone ? undefined : "Portrait of Kunal Gupta"}>
      <div className="portrait-aura" aria-hidden="true" />

      <div className="orbital-stage" aria-hidden="true">
        <svg className="orbital-svg orbital-svg--outer" viewBox="0 0 600 600" fill="none">
          <defs>
            <linearGradient id={warmGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF0DC" stopOpacity="0.34" />
              <stop offset="50%" stopColor="#B77B58" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FFF0DC" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id={copperGradId} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#B77B58" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFF0DC" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          <circle cx="300" cy="300" r="268" stroke={`url(#${warmGradId})`} strokeWidth="1" />
          <circle
            cx="300"
            cy="300"
            r="238"
            stroke="#FFF0DC"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="3 10"
          />
          <circle cx="300" cy="300" r="184" stroke={`url(#${copperGradId})`} strokeWidth="0.9" />

          <g transform="rotate(-24 300 300)">
            <ellipse cx="300" cy="300" rx="258" ry="112" stroke="#B77B58" strokeOpacity="0.34" strokeWidth="1.15" />
            <circle cx="558" cy="300" r="4.5" fill="#FFF0DC" fillOpacity="0.9" />
            <circle cx="558" cy="300" r="10" fill="#B77B58" fillOpacity="0.25" />
            <circle cx="42" cy="300" r="3" fill="#B77B58" fillOpacity="0.85" />
          </g>

          <g transform="rotate(32 300 300)">
            <ellipse
              cx="300"
              cy="300"
              rx="246"
              ry="98"
              stroke="#FFF0DC"
              strokeOpacity="0.2"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
            <circle cx="300" cy="202" r="3.5" fill="#FFF0DC" fillOpacity="0.82" />
            <circle cx="300" cy="398" r="2.8" fill="#B77B58" fillOpacity="0.8" />
          </g>

          <path d="M 118 118 A 256 256 0 0 1 232 52" stroke="#FFF0DC" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 484 480 A 256 256 0 0 1 384 544" stroke="#B77B58" strokeOpacity="0.65" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        <svg className="orbital-svg orbital-svg--inner" viewBox="0 0 600 600" fill="none">
          <g transform="rotate(64 300 300)">
            <ellipse cx="300" cy="300" rx="212" ry="74" stroke="#B77B58" strokeOpacity="0.24" strokeWidth="1" />
            <circle cx="512" cy="300" r="3.5" fill="#FFF0DC" fillOpacity="0.85" />
          </g>
        </svg>
      </div>

      <button
        type="button"
        className={`portrait-float-pill${badgeHovered ? " is-expanded" : ""}`}
        onMouseEnter={() => setBadgeHovered(true)}
        onMouseLeave={() => setBadgeHovered(false)}
        onFocus={() => setBadgeHovered(true)}
        onBlur={() => setBadgeHovered(false)}
        data-cursor="Pipeline"
        aria-label="AI workflow: Retrieve, Reason, Respond"
      >
        <span className="pill-pin" aria-hidden="true" />
        <span className="pill-text">
          {badgeHovered ? "LLM · RAG · APPLIED ML · MLOPS" : "RETRIEVE · REASON · RESPOND"}
        </span>
      </button>

      <div className="portrait-frame">
        <img
          className="portrait"
          src="/assets/kunal-portrait-cutout.png"
          alt="Kunal Gupta, AI and ML Engineer"
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
