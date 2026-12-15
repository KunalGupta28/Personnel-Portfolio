import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  isHub: boolean;
};

/**
 * Restrained AI constellation particle field with smooth cursor-lag ambient glow,
 * subtle node proximity response, and mobile/reduced-motion safeguards.
 */
export function AnimatedParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest<HTMLElement>(".hero");
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !hero || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    const targetPointer = { x: 0.62, y: 0.44 };
    const smoothPointer = { x: 0.62, y: 0.44 };

    let width = 1;
    let height = 1;
    let frame = 0;
    let visible = true;
    let tick = 0;
    let particles: Particle[] = [];

    const buildParticles = () => {
      const isCompact = coarsePointer.matches || width < 768;
      const count = isCompact ? 18 : Math.min(54, Math.max(28, Math.round(width / 28)));
      particles = Array.from({ length: count }, (_, index) => {
        const isHub = index % 9 === 0;
        const speedScale = isHub ? 0.1 : 0.14 + (index % 4) * 0.04;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * speedScale * 2,
          vy: (Math.random() - 0.5) * speedScale * 1.6,
          radius: isHub ? 2.1 : 0.85 + (index % 3) * 0.42,
          baseAlpha: isHub ? 0.68 : 0.28 + (index % 4) * 0.09,
          phase: Math.random() * Math.PI * 2,
          isHub,
        };
      });
    };

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
      if (reducedMotion.matches) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion.matches && !coarsePointer.matches) {
        smoothPointer.x += (targetPointer.x - smoothPointer.x) * 0.055;
        smoothPointer.y += (targetPointer.y - smoothPointer.y) * 0.055;
      }

      const gx = width * smoothPointer.x;
      const gy = height * smoothPointer.y;
      const glowRadius = Math.min(width, height) * 0.58;
      const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, glowRadius);
      glow.addColorStop(0, "rgba(183, 123, 88, 0.14)");
      glow.addColorStop(0.42, "rgba(162, 59, 67, 0.075)");
      glow.addColorStop(1, "rgba(121, 11, 19, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const maxDist = coarsePointer.matches || width < 768 ? 105 : 148;
      const pointerRadius = 175;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!reducedMotion.matches) {
          p.x += p.vx;
          p.y += p.vy;

          if (!coarsePointer.matches) {
            const pdx = p.x - gx;
            const pdy = p.y - gy;
            const pDist = Math.hypot(pdx, pdy);
            if (pDist > 1 && pDist < pointerRadius) {
              const force = (1 - pDist / pointerRadius) * 0.18;
              p.x += (pdx / pDist) * force;
              p.y += (pdy / pDist) * force;
            }
          }

          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
          if (p.y < -8) p.y = height + 8;
          if (p.y > height + 8) p.y = -8;
        }

        const pdx = p.x - gx;
        const pdy = p.y - gy;
        const pointerBoost = !coarsePointer.matches ? Math.max(0, 1 - Math.hypot(pdx, pdy) / 210) * 0.34 : 0;
        const pulse = Math.sin(tick * 0.02 + p.phase) * 0.12;
        const alpha = Math.min(0.9, Math.max(0.14, p.baseAlpha + pulse + pointerBoost));

        if (p.isHub) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(183, 123, 88, ${alpha * 0.22})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isHub ? `rgba(255, 240, 220, ${alpha})` : `rgba(243, 199, 162, ${alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const closeness = 1 - dist / maxDist;
            const lineAlpha = closeness * (0.14 + pointerBoost * 0.22);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(243, 199, 162, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = p.isHub || other.isHub ? 0.95 : 0.65;
            ctx.stroke();
          }
        }
      }

      tick += 1;
      if (visible && !reducedMotion.matches) {
        frame = requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || coarsePointer.matches) return;
      const rect = hero.getBoundingClientRect();
      targetPointer.x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      targetPointer.y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      if (reducedMotion.matches) draw();
    };

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      cancelAnimationFrame(frame);
      if (visible && !reducedMotion.matches) frame = requestAnimationFrame(draw);
    };

    const onMotionChange = () => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) draw();
      else frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(hero);
    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", onMotionChange);

    resize();
    if (!reducedMotion.matches) frame = requestAnimationFrame(draw);
    else draw();

    return () => {
      observer.disconnect();
      hero.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", onMotionChange);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />;
}
