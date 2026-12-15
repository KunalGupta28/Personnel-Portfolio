import { useIsLensClone } from "../context/LensContext";
import { AnimatedParticles } from "./AnimatedParticles";

/**
 * Multi-layered atmospheric burgundy background:
 * deep vignette depth, slowly drifting radial light sources, tactile grain,
 * and the lightweight AI particle constellation.
 */
export function HeroBackground() {
  const isClone = useIsLensClone();

  return (
    <div className="hero-bg" aria-hidden="true">
      <div className="hero-vignette" />
      <div className="hero-math">
        <div className="hero-math-media" />
      </div>
      <div className="hero-glow hero-glow--crimson" />
      <div className="hero-glow hero-glow--copper" />
      <div className="hero-glow hero-glow--portrait" />
      <div className="hero-grid-lines" />
      {!isClone ? <AnimatedParticles /> : null}
      <div className="hero-grain" />
    </div>
  );
}
