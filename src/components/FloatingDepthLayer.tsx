import { useIsLensClone } from "../context/LensContext";

type DepthOrb = {
  id: string;
  kind: "cube" | "shard" | "ring" | "formula";
  label?: string;
  top: string;
  side: "left" | "right";
  offset: string;
  duration: string;
  delay: string;
};

const depthObjects: DepthOrb[] = [
  { id: "d1", kind: "formula", label: "∇L(θ)", top: "17%", side: "right", offset: "2.2vw", duration: "9.5s", delay: "-1.2s" },
  { id: "d2", kind: "cube", top: "27%", side: "left", offset: "1.8vw", duration: "13s", delay: "-2.8s" },
  { id: "d3", kind: "shard", label: "RAG · RRF", top: "38%", side: "right", offset: "2vw", duration: "10.5s", delay: "-4.1s" },
  { id: "d4", kind: "ring", top: "50%", side: "left", offset: "1.6vw", duration: "15s", delay: "-0.7s" },
  { id: "d5", kind: "formula", label: "P(y|x)", top: "61%", side: "right", offset: "2.4vw", duration: "11.2s", delay: "-3.4s" },
  { id: "d6", kind: "cube", top: "73%", side: "left", offset: "2vw", duration: "14s", delay: "-5.0s" },
  { id: "d7", kind: "shard", label: "PyTorch", top: "84%", side: "right", offset: "1.8vw", duration: "9.8s", delay: "-1.9s" },
];

/**
 * Ambient 3D floating geometry and micro notation markers placed in the outer
 * gutter margins across the full scroll height to give continuous 3D depth.
 */
export function FloatingDepthLayer() {
  const isClone = useIsLensClone();
  if (isClone) return null;

  return (
    <div className="floating-depth-layer" aria-hidden="true">
      {depthObjects.map((item) => {
        const posStyle: React.CSSProperties = {
          top: item.top,
          [item.side]: item.offset,
          "--float-dur": item.duration,
          "--float-del": item.delay,
        } as React.CSSProperties;

        if (item.kind === "cube") {
          return (
            <div className="fd-item fd-item--cube" key={item.id} style={posStyle}>
              <div className="fd-mini-cube">
                <span className="fd-cf fd-cf--f" />
                <span className="fd-cf fd-cf--b" />
                <span className="fd-cf fd-cf--r" />
                <span className="fd-cf fd-cf--l" />
                <span className="fd-cf fd-cf--t" />
                <span className="fd-cf fd-cf--bt" />
              </div>
            </div>
          );
        }

        if (item.kind === "ring") {
          return (
            <div className="fd-item fd-item--ring" key={item.id} style={posStyle}>
              <span className="fd-halo-a" />
              <span className="fd-halo-b" />
            </div>
          );
        }

        return (
          <div className={`fd-item fd-item--${item.kind}`} key={item.id} style={posStyle}>
            <span>{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}
