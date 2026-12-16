import { useEffect, useRef, useState, type ReactNode } from "react";
import { LensCloneBoundary, useSharedLensState } from "../context/LensContext";

const LENS_DIAMETER = 124;
const LENS_RADIUS = LENS_DIAMETER / 2;
const MAGNIFICATION = 1.5;

type CustomCursorProps = {
  renderNav: () => ReactNode;
  renderHero: () => ReactNode;
};

/**
 * Translucent liquid-glass magnifying bubble cursor active exclusively on the
 * landing hero view (desktop fine pointers). Uses direct 1:1 pointer coordinates
 * queued on rAF for zero-lag optical tracking.
 */
export function CustomCursor({ renderNav, renderHero }: CustomCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const { scrolled } = useSharedLensState();

  const rootRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncEnabled = () => setEnabled(finePointer.matches && !reducedMotion.matches);
    syncEnabled();

    finePointer.addEventListener("change", syncEnabled);
    reducedMotion.addEventListener("change", syncEnabled);
    return () => {
      finePointer.removeEventListener("change", syncEnabled);
      reducedMotion.removeEventListener("change", syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("is-lens-active");
      return;
    }

    const root = rootRef.current;
    const portal = portalRef.current;
    const world = worldRef.current;
    const nav = navRef.current;
    const bubble = bubbleRef.current;
    if (!root || !portal || !world || !nav || !bubble) return;

    portal.setAttribute("inert", "");

    let frame = 0;
    let visible = false;
    let hasPointer = false;
    let lastX = -200;
    let lastY = -200;
    let lastTarget: EventTarget | null = null;
    let lastMagnetic: HTMLElement | null = null;
    let lastClonedMagnetic: HTMLElement | null = null;

    const syncWidth = () => {
      portal.style.width = `${document.documentElement.clientWidth}px`;
    };
    syncWidth();

    const isInsideHeader = (target: EventTarget | null, clientY: number) => {
      if (target instanceof Element && target.closest("header, .site-header")) return true;
      const header = document.querySelector<HTMLElement>(".site-header");
      if (!header) return false;
      return clientY <= header.getBoundingClientRect().bottom;
    };

    const isInsideInteractive = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest("a, button, [role='button'], .portrait-float-pill, .scroll-cue"));
    };

    const isInsideLandingHero = (clientY: number) => {
      const hero = document.querySelector<HTMLElement>("main > .hero");
      if (!hero) return false;
      const rect = hero.getBoundingClientRect();
      return rect.bottom > 80 && clientY <= rect.bottom;
    };

    const setVisibility = (show: boolean) => {
      if (visible === show) return;
      visible = show;
      root.classList.toggle("is-visible", show);
      document.documentElement.classList.toggle("is-lens-active", show);
    };

    const clearMagnetic = () => {
      if (lastMagnetic) {
        lastMagnetic.style.setProperty("--magnetic-x", "0px");
        lastMagnetic.style.setProperty("--magnetic-y", "0px");
        lastMagnetic = null;
      }
      if (lastClonedMagnetic) {
        lastClonedMagnetic.style.setProperty("--magnetic-x", "0px");
        lastClonedMagnetic.style.setProperty("--magnetic-y", "0px");
        lastClonedMagnetic.classList.remove("is-lens-hover");
        lastClonedMagnetic = null;
      }
    };

    const renderFrame = () => {
      frame = 0;
      if (!hasPointer) return;

      const activeOnLanding =
        isInsideLandingHero(lastY) &&
        !isInsideHeader(lastTarget, lastY) &&
        !isInsideInteractive(lastTarget);
      setVisibility(activeOnLanding);
      if (!activeOnLanding) {
        clearMagnetic();
        return;
      }

      const scrollY = window.scrollY;
      const tx = lastX * (1 - MAGNIFICATION);
      const tyNav = lastY * (1 - MAGNIFICATION);
      const tyWorld = tyNav - MAGNIFICATION * scrollY;

      portal.style.clipPath = `circle(${LENS_RADIUS}px at ${lastX}px ${lastY}px)`;
      world.style.transform = `translate3d(${tx}px, ${tyWorld}px, 0) scale(${MAGNIFICATION})`;
      nav.style.transform = `translate3d(${tx}px, ${tyNav}px, 0) scale(${MAGNIFICATION})`;
      bubble.style.transform = `translate3d(${lastX}px, ${lastY}px, 0) translate(-50%, -50%)`;
    };

    const scheduleRender = () => {
      if (!frame) frame = requestAnimationFrame(renderFrame);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

      lastX = event.clientX;
      lastY = event.clientY;
      lastTarget = event.target;
      hasPointer = true;

      const rawTarget = event.target as HTMLElement | null;
      const onHero = isInsideLandingHero(lastY);
      const suppressForHeaderOrControl = isInsideHeader(rawTarget, lastY) || isInsideInteractive(rawTarget);
      const magnetic = onHero ? rawTarget?.closest<HTMLElement>(".hero .magnetic") ?? null : null;

      if (lastMagnetic && lastMagnetic !== magnetic) {
        clearMagnetic();
      }
      lastMagnetic = magnetic;

      if (magnetic) {
        const bounds = magnetic.getBoundingClientRect();
        const dx = (event.clientX - (bounds.left + bounds.width / 2)) * 0.14;
        const dy = (event.clientY - (bounds.top + bounds.height / 2)) * 0.16;
        magnetic.style.setProperty("--magnetic-x", `${dx.toFixed(2)}px`);
        magnetic.style.setProperty("--magnetic-y", `${dy.toFixed(2)}px`);
      }

      if (!onHero || suppressForHeaderOrControl) {
        setVisibility(false);
        bubble.classList.remove("is-interactive");
        return;
      }

      scheduleRender();
      bubble.classList.remove("is-interactive");
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        hasPointer = false;
        setVisibility(false);
        clearMagnetic();
      }
    };

    const onScroll = () => {
      if (!hasPointer) return;
      scheduleRender();
    };

    const onLeave = () => {
      hasPointer = false;
      setVisibility(false);
      bubble.classList.remove("is-interactive");
      clearMagnetic();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncWidth, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncWidth);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      cancelAnimationFrame(frame);
      clearMagnetic();
      document.documentElement.classList.remove("is-lens-active");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={rootRef} className="lens-root" aria-hidden="true">
      <div ref={portalRef} className="lens-portal">
        <div ref={worldRef} className="lens-world">
          <LensCloneBoundary isClone>
            <div className={`lens-header-spacer${scrolled ? " is-scrolled" : ""}`} />
            {renderHero()}
          </LensCloneBoundary>
        </div>
        <div ref={navRef} className="lens-nav">
          <LensCloneBoundary isClone>{renderNav()}</LensCloneBoundary>
        </div>
      </div>

      <div ref={bubbleRef} className="glass-bubble">
        <span className="glass-bubble-specular" />
        <span className="glass-bubble-focus" />
      </div>
    </div>
  );
}
