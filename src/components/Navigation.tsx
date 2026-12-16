import { useCallback, useEffect, useRef, useState } from "react";
import { useIsLensClone, useSharedLensState } from "../context/LensContext";

type NavigationProps = { onFuturePage: (name: string) => void };

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Roles", future: true },
  { label: "Experience", href: "#experience" },
  { label: "CV", future: true },
  { label: "Contact", href: "#contact" },
];

export function Navigation({ onFuturePage }: NavigationProps) {
  const isClone = useIsLensClone();
  const {
    scrolled,
    setScrolled,
    activeSection: active,
    setActiveSection: setActive,
    hoveredNavLabel: hoveredLabel,
    setHoveredNavLabel: setHoveredLabel,
  } = useSharedLensState();
  const [open, setOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});

  const updateIndicator = useCallback((targetLabel: string) => {
    const el = itemRefs.current[targetLabel];
    if (!el) return;

    setIndicator({
      left: el.offsetLeft,
      width: el.offsetWidth,
      ready: true,
    });
  }, []);

  useEffect(() => {
    if (isClone) return;
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isClone, setScrolled]);

  useEffect(() => {
    if (isClone) return;
    const ids = ["about", "work", "skills", "experience", "contact"];
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [isClone, setActive]);

  const activeLabel = links.find((l) => l.href?.slice(1) === active)?.label ?? "About";
  const currentTarget = hoveredLabel ?? activeLabel;

  useEffect(() => {
    updateIndicator(currentTarget);
    const onResize = () => updateIndicator(currentTarget);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [currentTarget, updateIndicator]);

  const choose = (label: string, future?: boolean) => {
    setOpen(false);
    if (future) onFuturePage(label);
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="nav-inner">
        <a className="wordmark" href="#top" aria-label="Kunal Gupta, back to top" data-cursor="Top">
          <span>KG.</span>
          <small>AI / ML ENGINEER</small>
        </a>

        <nav
          ref={navRef}
          className={`desktop-nav${open ? " is-open" : ""}`}
          aria-label="Main navigation"
          onMouseLeave={() => setHoveredLabel(null)}
        >
          {links.map((link) => {
            const isActive = !link.future && active === link.href?.slice(1);
            if (link.future) {
              return (
                <button
                  type="button"
                  key={link.label}
                  ref={(node) => {
                    itemRefs.current[link.label] = node;
                  }}
                  className={`nav-link${hoveredLabel === link.label ? " is-hovered" : ""}`}
                  onMouseEnter={() => setHoveredLabel(link.label)}
                  onFocus={() => setHoveredLabel(link.label)}
                  onBlur={() => setHoveredLabel(null)}
                  onClick={() => choose(link.label, true)}
                >
                  {link.label}
                </button>
              );
            }

            return (
              <a
                key={link.label}
                ref={(node) => {
                  itemRefs.current[link.label] = node;
                }}
                className={`nav-link${isActive ? " is-active" : ""}${hoveredLabel === link.label ? " is-hovered" : ""}`}
                href={link.href}
                onMouseEnter={() => setHoveredLabel(link.label)}
                onFocus={() => setHoveredLabel(link.label)}
                onBlur={() => setHoveredLabel(null)}
                onClick={() => choose(link.label)}
              >
                {link.label}
              </a>
            );
          })}

          <span
            className={`nav-indicator${indicator.ready ? " is-ready" : ""}`}
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: `${indicator.width}px`,
            }}
            aria-hidden="true"
          />
        </nav>

        <a className="availability" href="#contact" data-cursor="Connect">
          <span className="availability-dot" aria-hidden="true" />
          <span>Open to work</span>
        </a>

        <button
          type="button"
          className={`menu-toggle${open ? " is-open" : ""}`}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav
        id={isClone ? undefined : "mobile-navigation"}
        className={`mobile-nav${open ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        inert={!open}
      >
        {links.map((link, index) =>
          link.future ? (
            <button
              type="button"
              key={link.label}
              style={{ "--nav-delay": `${index * 35}ms` } as React.CSSProperties}
              onClick={() => choose(link.label, true)}
            >
              <span>{link.label}</span>
              <span className="mobile-arrow">↗</span>
            </button>
          ) : (
            <a
              key={link.label}
              href={link.href}
              style={{ "--nav-delay": `${index * 35}ms` } as React.CSSProperties}
              onClick={() => choose(link.label)}
            >
              <span>{link.label}</span>
              <span className="mobile-arrow">↗</span>
            </a>
          ),
        )}
        <div className="mobile-availability">
          <span className="availability-dot" aria-hidden="true" />
          Available for AI / ML opportunities
        </div>
      </nav>
    </header>
  );
}
