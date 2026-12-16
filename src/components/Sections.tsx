import { useEffect, useRef, useState } from "react";
import { useIsLensClone } from "../context/LensContext";
import { NeuralOrbit } from "./NeuralOrbit";
import { HeroAtmosphere } from "./HeroAtmosphere";

type Notify = (message: string) => void;

export function Hero({ notify }: { notify: Notify }) {
  return (
    <section className="hero" id="about" aria-labelledby="hero-title">
      <HeroAtmosphere />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-inner hero-container">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">Thapar Institute <i /> B.Tech CSE <i /> Class of 2027</p>
          <h1 id="hero-title" className="hero-name"><span>Kunal</span><span>Gupta</span></h1>
          <h2 className="hero-headline">I build AI that works<br /> beyond the demo.</h2>
          <p className="hero-description">LLM-powered systems, RAG pipelines and applied machine learning — engineered with clear thinking, measurable outcomes, and a bias toward shipping.</p>
          <ul className="hero-tags" aria-label="Areas of focus">
            {["LLM Systems", "RAG & Agents", "Applied ML", "MLOps"].map((item, index) => <li style={{ "--delay": `${index * 70}ms` } as React.CSSProperties} key={item}>{item}</li>)}
          </ul>
          <div className="hero-actions">
            <button className="button button-light magnetic" onClick={() => notify("The Work page is coming in the next portfolio phase.")}>Explore my work <span>↗</span></button>
            <a className="button button-outline magnetic" href="#contact">Get in touch <span>↘</span></a>
          </div>
          <p className="hero-note"><span className="note-rule" /> Practical AI, thoughtfully engineered.</p>
        </div>

        <div className="hero-visual" aria-label="Portrait of Kunal Gupta">
          <NeuralOrbit />
          <div className="portrait-halo" aria-hidden="true" />
          <div className="orbit-caption" aria-hidden="true"><span>01 — 04</span><span>RETRIEVE · REASON · RESPOND</span></div>
          <img className="portrait" src="/assets/kunal-portrait-cutout.png" alt="Kunal Gupta" fetchPriority="high" />
          <div className="portrait-label"><span className="label-dot" /> BUILT FOR THE REAL WORLD</div>
        </div>
        <aside className="hero-profile" aria-label="Profile summary">
          <span className="profile-index">PROFILE <i /> 01</span>
          <p className="profile-role">AI / ML<br />Engineer</p>
          <p className="profile-specialty">LLM systems<br />Applied AI</p>
          <div className="profile-rule" />
          <span className="profile-label">EDUCATION</span>
          <p className="profile-education">Thapar Institute<br />B.Tech Computer Science<br />Class of 2027</p>
          <div className="profile-rule" />
          <span className="profile-label">FOCUS</span>
          <p className="profile-focus">Reliable systems<br />Clear evaluation<br />Thoughtful shipping</p>
          <a className="profile-contact" href="#contact">Connect with me <span>↗</span></a>
        </aside>
      </div>
      <a className="scroll-cue" href="#proof"><span /> Scroll to explore</a>
    </section>
  );
}

const proof = [
  { value: "50K+", label: "financial records processed" },
  { value: "10+", label: "financial datasets worked with" },
];

export function ProofStrip() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.35 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <section ref={ref} className="proof-strip" id="proof" aria-label="Experience highlights">
      <div className="proof-inner container">
        <span className="proof-label eyebrow">Work, measured</span>
        {proof.map((item, index) => <div className={`proof-item${visible ? " is-visible" : ""}`} key={item.value} style={{ "--delay": `${index * 160}ms` } as React.CSSProperties}>
          <strong>{item.value}</strong><span>{item.label}</span>
        </div>)}
      </div>
    </section>
  );
}

const technologies = ["Python", "PyTorch", "LangGraph", "RAG", "FastAPI", "SQL", "Docker", "MLflow", "Scikit-learn", "Power BI"];

export function SkillsMarquee() {
  const isClone = useIsLensClone();
  return (
    <section className="skills-strip" id={isClone ? undefined : "skills"} aria-label="Technology stack">
      <div className="container skills-heading"><span className="eyebrow">Tools I build with</span><span>01 / 04</span></div>
      <div className="marquee-window">
        <div className="marquee-track">
          {[0, 1].map((copy) => <ul className="marquee-list" key={copy} aria-hidden={copy === 1}>
            {technologies.map((technology) => <li key={technology}><span className="tech-mark" />{technology}</li>)}
          </ul>)}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  const isClone = useIsLensClone();
  return (
    <section className="about-section section-pad" aria-labelledby={isClone ? undefined : "about-heading"}>
      <div className="container about-grid">
        <div className="about-heading reveal">
          <span className="eyebrow">A little about me</span>
          <h2 id={isClone ? undefined : "about-heading"}>Curious by nature.<br /><em>Rigorous by design.</em></h2>
          <div className="about-index"><span>01</span><span>HOW I THINK</span></div>
        </div>
        <div className="about-copy reveal">
          <p className="about-lede">I’m a Computer Science undergraduate at Thapar Institute, graduating in 2027. I enjoy taking ideas from research papers and prototypes into reliable, usable systems — from data pipelines and classical machine learning to LLM applications and agentic workflows.</p>
          <p className="about-support">I care about sound evaluation, clean data, explainable decisions, and making the engineering behind a result easy to inspect.</p>
          <div className="principles"><span>01 / EVALUATE HONESTLY</span><span>02 / BUILD FOR PEOPLE</span><span>03 / SHIP WITH CARE</span></div>
        </div>
      </div>
      <div className="about-watermark" aria-hidden="true">KG</div>
    </section>
  );
}

export function ExperienceSection({ notify }: { notify: Notify }) {
  const isClone = useIsLensClone();
  return (
    <section className="experience-section section-pad" id={isClone ? undefined : "experience"} aria-labelledby={isClone ? undefined : "experience-heading"}>
      <div className="container experience-grid">
        <div className="experience-intro reveal">
          <span className="eyebrow">Experience snapshot <span className="section-number">02 — 04</span></span>
          <h2 id={isClone ? undefined : "experience-heading"}>From data to<br /><em>intelligent products.</em></h2>
          <p>Turning complex information into clear, useful decisions.</p>
          <button className="text-link" onClick={() => notify("The full Experience page is coming in the next portfolio phase.")}>More about my experience <span>↗</span></button>
        </div>
        <article className="experience-entry reveal">
          <div className="entry-topline"><span className="entry-mark">B.</span><span className="eyebrow">INTERNSHIP · DATA & ANALYTICS</span></div>
          <h3>Data Analyst Intern</h3>
          <p className="entry-company">Bluestock Fintech</p>
          <p className="entry-copy">Processed 50,000+ financial records across 10+ datasets using Python and SQL. Built Power BI dashboards and collaborated in an Agile development environment.</p>
          <div className="entry-footer"><span>PYTHON <i /> SQL <i /> POWER BI</span><span>01</span></div>
        </article>
      </div>
    </section>
  );
}

const CONTACT_EMAIL = "kunalgupta28k@gmail.com";
const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Let’s Talk — AI / ML Opportunity")}`;
const RESUME_PDF = "/assets/KunalGupta_Resume.pdf";

const contactOrbitChips = [
  { id: "c1", label: "MARIS · 94% GROUNDING", side: "left" as const, top: "17%" },
  { id: "c2", label: "50K+ RECORDS", side: "right" as const, top: "21%" },
];

export function ContactSection({ notify }: { notify: Notify }) {
  const isClone = useIsLensClone();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);

  const handleMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((nx * 2).toFixed(3)),
      y: Number((ny * 2).toFixed(3)),
    });
  };

  const resetMove = () => setTilt({ x: 0, y: 0 });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      notify(`Copied ${CONTACT_EMAIL} to clipboard`);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      notify(`Email: ${CONTACT_EMAIL}`);
    }
  };

  return (
    <section
      className="contact-finale"
      id={isClone ? undefined : "contact"}
      aria-labelledby={isClone ? undefined : "contact-heading"}
      onMouseMove={handleMove}
      onMouseLeave={resetMove}
      style={
        {
          "--ct-px": tilt.x,
          "--ct-py": tilt.y,
        } as React.CSSProperties
      }
    >
      {/* Atmospheric 3D backdrop */}
      <div className="contact-3d-stage" aria-hidden="true">
        <div className="contact-glow-core" />
        <div className="contact-halo-ring contact-halo-ring--a" />
        <div className="contact-halo-ring contact-halo-ring--b" />
        {contactOrbitChips.map((chip) => (
          <span
            key={chip.id}
            className={`contact-float-chip contact-float-chip--${chip.side}`}
            style={{ top: chip.top }}
          >
            {chip.label}
          </span>
        ))}
      </div>

      <div className="hero-container contact-finale-inner">
        {/* Left column: Pinned availability card + location / languages */}
        <div className="contact-col-left">
          <div className="sticky-note contact-pin-note">
            <span className="sticky-pin" aria-hidden="true" />
            <strong>Class of 2027 · Let’s build.</strong>
            <span>Open to AI / ML, Data Science &amp; Analytics roles.</span>
          </div>

          <dl className="contact-meta-list">
            <div className="contact-meta-item">
              <dt>Location</dt>
              <dd>Ludhiana &amp; Patiala, India — open to relocate &amp; remote teams</dd>
            </div>
            <div className="contact-meta-item">
              <dt>Core Focus</dt>
              <dd>LLMs, RAG Agents, PyTorch, SQL &amp; Power BI</dd>
            </div>
            <div className="contact-meta-item">
              <dt>Languages</dt>
              <dd>English (fluent), Hindi, Punjabi</dd>
            </div>
          </dl>
        </div>

        {/* Center: Layered depth typography + cutout portrait */}
        <div className="contact-col-center">
          <span className="contact-talk-back" aria-hidden="true">
            Let’s talk
          </span>
          <img
            className="contact-portrait"
            src="/assets/kunal-portrait-cutout.png"
            alt="Kunal Gupta"
            loading="lazy"
          />
          <h2 id={isClone ? undefined : "contact-heading"} className="contact-talk-front">
            Let’s <em>talk</em>
          </h2>
        </div>

        {/* Right column: Flowing wave + action copy + Email & Resume PDF CTAs */}
        <div className="contact-col-right">
          <svg className="contact-wave-svg" viewBox="0 0 132 22" fill="none" aria-hidden="true">
            <path
              d="M3 11C12 3 21 3 30 11C39 19 48 19 57 11C66 3 75 3 84 11C93 19 102 19 111 11C118 5 124 5 129 11"
              stroke="#E7B08E"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>

          <p className="contact-right-copy">
            Tell me the problem your team wants solved. I’ll reply with how I’d architect and start.
          </p>

          <div className="contact-cta-row">
            <a className="contact-btn-solid" href={CONTACT_MAILTO}>
              Email me
            </a>
            <a className="contact-btn-glass" href={RESUME_PDF} target="_blank" rel="noreferrer">
              Request my CV
            </a>
          </div>

          <button
            type="button"
            className={`contact-quick-copy${copied ? " is-copied" : ""}`}
            onClick={copyEmail}
          >
            <span>{CONTACT_EMAIL}</span>
            <small>{copied ? "Copied ✓" : "Copy"}</small>
          </button>
        </div>
      </div>
    </section>
  );
}

export function Footer(_props: { onFuturePage?: (name: string) => void }) {
  return (
    <footer className="site-footer-minimal">
      <div className="hero-container footer-minimal-inner">
        <span className="footer-copy">© {new Date().getFullYear()} Kunal Gupta · Ludhiana &amp; Patiala, India</span>

        <nav className="footer-minimal-links" aria-label="Profile and resume links">
          <a href="https://github.com/KunalGupta28" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span aria-hidden="true">·</span>
          <a href="https://www.linkedin.com/in/kunal-gupta-28k" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <a href="https://leetcode.com/u/Kunal_Gupta28a" target="_blank" rel="noreferrer">
            LeetCode
          </a>
          <span aria-hidden="true">·</span>
          <a href={RESUME_PDF} target="_blank" rel="noreferrer">
            Resume PDF
          </a>
        </nav>

        <a className="footer-top-link" href="#top">
          Back to the top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
