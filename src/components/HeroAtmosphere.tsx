import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; radius: number; phase: number };

/** Lightweight burgundy particle field; capped DPR and density keep it inexpensive on mobile. */
export function HeroAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !hero || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    const pointer = { x: 0.72, y: 0.48 };
    let width = 1;
    let height = 1;
    let dpr = 1;
    let frame = 0;
    let visible = true;
    let tick = 0;
    let particles: Particle[] = [];

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(46, Math.max(15, Math.round(width / (coarsePointer.matches ? 38 : 31))));
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.14,
        radius: index % 7 === 0 ? 1.45 : 0.75 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      }));
      if (reducedMotion.matches) draw();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const glowX = width * pointer.x;
      const glowY = height * pointer.y;
      const glow = context.createRadialGradient(glowX, glowY, 0, glowX, glowY, Math.min(width, height) * 0.68);
      glow.addColorStop(0, "rgba(183, 123, 88, .105)");
      glow.addColorStop(0.45, "rgba(162, 59, 67, .055)");
      glow.addColorStop(1, "rgba(121, 11, 19, 0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        if (!reducedMotion.matches) {
          particle.x += particle.vx + (pointer.x - particle.x / width) * 0.012;
          particle.y += particle.vy + (pointer.y - particle.y / height) * 0.009;
          if (particle.x < -4) particle.x = width + 4;
          if (particle.x > width + 4) particle.x = -4;
          if (particle.y < -4) particle.y = height + 4;
          if (particle.y > height + 4) particle.y = -4;
        }
        const shimmer = 0.42 + Math.sin(tick * 0.018 + particle.phase) * 0.18;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(243, 199, 162, ${shimmer})`;
        context.fill();

        for (let next = index + 1; next < particles.length; next += 1) {
          const other = particles[next];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);
          const limit = coarsePointer.matches ? 105 : 132;
          if (distance < limit) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(243, 199, 162, ${(1 - distance / limit) * 0.115})`;
            context.lineWidth = 0.7;
            context.stroke();
          }
        }
      });

      tick += 1;
      if (visible && !reducedMotion.matches) frame = requestAnimationFrame(draw);
    };

    const movePointer = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = hero.getBoundingClientRect();
      pointer.x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      pointer.y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      if (reducedMotion.matches) draw();
    };
    const parallax = () => {
      const rect = hero.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(1, rect.height)));
      hero.style.setProperty("--hero-parallax", `${progress * 20}px`);
    };
    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      cancelAnimationFrame(frame);
      if (visible && !reducedMotion.matches) frame = requestAnimationFrame(draw);
    };
    const onMotionPreference = () => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) draw();
      else frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(hero);
    hero.addEventListener("pointermove", movePointer, { passive: true });
    window.addEventListener("scroll", parallax, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", onMotionPreference);
    resize();
    parallax();
    if (!reducedMotion.matches) frame = requestAnimationFrame(draw);
    else draw();

    return () => {
      observer.disconnect();
      hero.removeEventListener("pointermove", movePointer);
      window.removeEventListener("scroll", parallax);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", onMotionPreference);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-atmosphere" aria-hidden="true" />;
}
