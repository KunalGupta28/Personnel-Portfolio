import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type SharedLensState = {
  scrolled: boolean;
  setScrolled: (value: boolean) => void;
  activeSection: string;
  setActiveSection: (value: string) => void;
  hoveredNavLabel: string | null;
  setHoveredNavLabel: (value: string | null) => void;
  badgeHovered: boolean;
  setBadgeHovered: (value: boolean) => void;
  proofVisible: boolean;
  setProofVisible: (value: boolean) => void;
};

const SharedStateContext = createContext<SharedLensState | null>(null);
const IsCloneContext = createContext(false);

export function LensStateProvider({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [hoveredNavLabel, setHoveredNavLabel] = useState<string | null>(null);
  const [badgeHovered, setBadgeHovered] = useState(false);
  const [proofVisible, setProofVisible] = useState(false);

  const value = useMemo<SharedLensState>(
    () => ({
      scrolled,
      setScrolled,
      activeSection,
      setActiveSection,
      hoveredNavLabel,
      setHoveredNavLabel,
      badgeHovered,
      setBadgeHovered,
      proofVisible,
      setProofVisible,
    }),
    [scrolled, activeSection, hoveredNavLabel, badgeHovered, proofVisible],
  );

  return <SharedStateContext.Provider value={value}>{children}</SharedStateContext.Provider>;
}

export function LensCloneBoundary({ isClone, children }: { isClone: boolean; children: ReactNode }) {
  return <IsCloneContext.Provider value={isClone}>{children}</IsCloneContext.Provider>;
}

export function useIsLensClone() {
  return useContext(IsCloneContext);
}

export function useSharedLensState() {
  const ctx = useContext(SharedStateContext);
  if (!ctx) {
    throw new Error("useSharedLensState must be used inside LensStateProvider");
  }
  return ctx;
}
