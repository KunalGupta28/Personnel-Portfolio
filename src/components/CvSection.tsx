import { useRef, useState } from "react";

const EMAIL = "kunalgupta28k@gmail.com";
const RESUME_URL = "/assets/KunalGupta_Resume.pdf";
const LINKEDIN_URL = "https://www.linkedin.com/in/kunal-gupta-28k";
const MAILTO_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent("CV Request — Kunal Gupta")}&body=${encodeURIComponent(
  "Hi Kunal,\n\nI came across your portfolio and would love to discuss an opportunity.\n\nRole / Team:\n",
)}`;

export function CvSection({ notify }: { notify: (message: string) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: -2 });
  const [copied, setCopied] = useState(false);
  const [qrZoomed, setQrZoomed] = useState(false);

  const handleSectionMove = (event: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      x: Number((nx * 2).toFixed(3)),
      y: Number((ny * 2).toFixed(3)),
    });
  };

  const resetSectionMove = () => setParallax({ x: 0, y: 0 });

  const handleQrMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({
      rx: Number((-ny * 14).toFixed(2)),
      ry: Number((nx * 16).toFixed(2)),
    });
  };

  const resetQrTilt = () => setCardTilt({ rx: 0, ry: -2 });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      notify(`Copied ${EMAIL} to clipboard`);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      notify(`Email: ${EMAIL}`);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="cv-section"
      id="cv"
      aria-labelledby="cv-heading"
      onMouseMove={handleSectionMove}
      onMouseLeave={resetSectionMove}
      style={
        {
          "--cv-px": parallax.x,
          "--cv-py": parallax.y,
        } as React.CSSProperties
      }
    >
      {/* Dynamic 3D moving background scene */}
      <div className="cv-bg-3d" aria-hidden="true">
        <div className="cv-3d-floor" />
        <div className="cv-3d-aurora cv-3d-aurora--a" />
        <div className="cv-3d-aurora cv-3d-aurora--b" />
        <div className="cv-3d-ring cv-3d-ring--outer" />
        <div className="cv-3d-ring cv-3d-ring--inner" />

        <div className="cv-3d-shard cv-3d-shard--a">
          <span>CV // 2027</span>
        </div>
        <div className="cv-3d-shard cv-3d-shard--b">
          <span>AI · ML · RAG</span>
        </div>
        <div className="cv-3d-shard cv-3d-shard--c" />
        <span className="cv-3d-beacon cv-3d-beacon--1" />
        <span className="cv-3d-beacon cv-3d-beacon--2" />
        <span className="cv-3d-beacon cv-3d-beacon--3" />
      </div>

      <div className="hero-container cv-inner">
        <div className="cv-head">
          <h2 id="cv-heading" className="cv-title">
            Ask me for my CV
          </h2>

          <div className="sticky-note cv-sticky-right" aria-hidden="true">
            <span className="sticky-pin" />
            <span>ASK OR SCAN</span>
          </div>
        </div>

        <div className="cv-grid">
          {/* Left: 3D Pinned LinkedIn QR Credential Card */}
          <div className="cv-qr-col">
            <div
              className="cv-qr-3d-wrap"
              onMouseMove={handleQrMove}
              onMouseLeave={resetQrTilt}
              style={
                {
                  "--qr-rx": `${cardTilt.rx}deg`,
                  "--qr-ry": `${cardTilt.ry}deg`,
                } as React.CSSProperties
              }
            >
              {/* Decorative looping ribbon behind bottom edge */}
              <svg className="cv-cord" viewBox="0 0 220 110" fill="none" aria-hidden="true">
                <path
                  d="M74 6C42 28 18 58 26 84C35 108 78 104 106 72C128 48 164 62 186 42C201 28 194 12 174 8"
                  stroke="#B77B58"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d="M74 6C42 28 18 58 26 84C35 108 78 104 106 72C128 48 164 62 186 42C201 28 194 12 174 8"
                  stroke="#FFF0DC"
                  strokeOpacity="0.35"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="cv-qr-card">
                <span className="cv-top-pin" aria-hidden="true" />
                <div className="sticky-note cv-sticky-scan" aria-hidden="true">
                  <span className="sticky-pin" />
                  <span>Scan to connect</span>
                </div>

                <div className="cv-qr-sheen" aria-hidden="true" />

                <button
                  type="button"
                  className="cv-qr-frame"
                  onClick={() => setQrZoomed(true)}
                  aria-label="Expand Kunal Gupta LinkedIn QR code for scanning"
                >
                  <img
                    src="/assets/kunal-linkedin-qr.png"
                    alt="LinkedIn QR code for Kunal Gupta"
                    className="cv-qr-img"
                  />
                </button>

                <div className="cv-qr-meta">
                  <span className="cv-qr-caption">LINKEDIN · KUNAL GUPTA</span>
                  <span className="cv-qr-hint">Click to enlarge</span>
                </div>
              </div>
            </div>
          </div>

          {/* Center: CV Request Copy, CTA, and Email Copy */}
          <div className="cv-copy-col">
            <p className="cv-lede">
              Hiring for AI/ML, Data Science, or Analytics? Tell me who you are and what the role is, and I’ll send you
              my CV myself. Prefer LinkedIn? Point your phone at the code.
            </p>

            <div className="cv-actions">
              <a className="cv-btn-primary" href={RESUME_URL} target="_blank" rel="noreferrer">
                <span>Request my CV</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a className="cv-btn-secondary" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                className="cv-btn-secondary"
                href="https://github.com/KunalGupta28"
                target="_blank"
                rel="noreferrer"
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button type="button" className="cv-btn-secondary" onClick={() => setQrZoomed(true)}>
                <span>Scan QR</span>
              </button>
            </div>

            <div className="cv-email-row">
              <span className="cv-email-prefix">No email app?</span>
              <a className="cv-email-addr" href={MAILTO_HREF}>
                {EMAIL}
              </a>
              <button
                type="button"
                className={`cv-copy-btn${copied ? " is-copied" : ""}`}
                onClick={handleCopyEmail}
              >
                {copied ? "Copied ✓" : "Copy address"}
              </button>
            </div>
          </div>

          {/* Right: 3D Floating Highlighting CV Dossier Card */}
          <div className="cv-dossier-col" aria-hidden="true">
            <div className="cv-dossier-3d">
              <div className="cv-dossier-layer cv-dossier-layer--back" />
              <div className="cv-dossier-layer cv-dossier-layer--mid">
                <span>CLASS OF 2027</span>
                <span>THAPAR INSTITUTE</span>
              </div>
              <div className="cv-dossier-layer cv-dossier-layer--front">
                <div className="cv-dossier-head">
                  <span className="cv-dossier-dot" />
                  <span>CV // DOSSIER</span>
                </div>
                <strong>Kunal Gupta</strong>
                <p>AI / ML Engineer · B.E. CSE</p>
                <div className="cv-dossier-pills">
                  <span>LLM &amp; RAG</span>
                  <span>PyTorch</span>
                  <span>MLOps</span>
                  <span>SQL · BI</span>
                </div>
                <div className="cv-dossier-foot">
                  <span>DIRECT PDF VIA EMAIL</span>
                  <span>↗</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Enlarged QR Modal for easy scanning */}
      {qrZoomed ? (
        <div
          className="cv-qr-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Kunal Gupta LinkedIn QR Code"
          onClick={() => setQrZoomed(false)}
        >
          <div className="cv-qr-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="cv-qr-modal-close"
              onClick={() => setQrZoomed(false)}
              aria-label="Close QR preview"
            >
              ✕
            </button>
            <img src="/assets/kunal-linkedin-qr.png" alt="Kunal Gupta LinkedIn QR Code enlarged" />
            <p>Scan with your phone camera to connect with Kunal Gupta on LinkedIn</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
