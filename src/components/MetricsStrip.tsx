import { useEffect, useRef, useState } from "react";
import { useIsLensClone, useSharedLensState } from "../context/LensContext";

type ProofMetric = {
  target: number;
  suffix: string;
  display: string;
  label: string;
  meta: string;
  animate?: boolean;
};

const proofMetrics: ProofMetric[] = [
  {
    target: 50,
    suffix: "K+",
    display: "50K+",
    label: "Financial records processed",
    meta: "Production data & SQL pipelines",
    animate: true,
  },
  {
    target: 10,
    suffix: "+",
    display: "10+",
    label: "Financial datasets worked with",
    meta: "Cleaning, analytics & Power BI",
    animate: true,
  },
  {
    target: 2027,
    suffix: "",
    display: "2027",
    label: "B.Tech CSE · Thapar Institute",
    meta: "Open to AI / ML roles",
    animate: false,
  },
];

function AnimatedValue({ metric, active }: { metric: ProofMetric; active: boolean }) {
  const [value, setValue] = useState(metric.animate ? 0 : metric.target);

  useEffect(() => {
    if (!active || !metric.animate) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      setValue(metric.target);
      return;
    }

    let frame = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * metric.target));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, metric.animate, metric.target]);

  if (!metric.animate) return <strong>{metric.display}</strong>;
  return (
    <strong>
      {value}
      {metric.suffix}
    </strong>
  );
}

/** Editorial proof strip visually bridged beneath the hero. */
export function MetricsStrip() {
  const isClone = useIsLensClone();
  const { proofVisible, setProofVisible } = useSharedLensState();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isClone) return;
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProofVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isClone, setProofVisible]);

  return (
    <section ref={sectionRef} className="proof-strip" id={isClone ? undefined : "proof"} aria-label="Verified highlights">
      <div className="proof-inner hero-container">
        <div className="proof-intro">
          <span className="proof-label eyebrow">Work, measured</span>
          <p className="proof-sub">Verified engineering & academic foundation</p>
        </div>

        <div className="proof-grid">
          {proofMetrics.map((item, index) => (
            <div
              key={item.label}
              className={`proof-item${proofVisible ? " is-visible" : ""}`}
              style={{ "--delay": `${index * 130}ms` } as React.CSSProperties}
            >
              <AnimatedValue metric={item} active={proofVisible} />
              <div className="proof-copy">
                <span className="proof-title">{item.label}</span>
                <span className="proof-meta">{item.meta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
