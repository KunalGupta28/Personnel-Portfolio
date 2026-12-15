const layers = [
  { name: "orbital-framework", file: "orbital-framework.svg", inset: "7.59% 8.06%" },
  { name: "constellation-connectors", file: "constellation-connectors.svg", inset: "20.33% 18.78% 22% 20.33%", imageInset: "-.41% -.38%" },
  { name: "ivory-glass-core", file: "ivory-glass-core.svg", inset: "31.56%", imageInset: "-.85%" },
  { name: "foreground-orbits", file: "foreground-orbits.svg", inset: "13.11% 13.29% 14.67% 13.56%", imageInset: "-.39% -.53%" },
  { name: "retrieval-node", file: "retrieval-node.svg", inset: "58.89% 76.89% 35.56% 17.56%", imageInset: "-2.81%" },
  { name: "input-node", file: "input-node.svg", inset: "40.89% 73.89% 56.89% 23.89%", imageInset: "-17.58%" },
  { name: "upper-node", file: "upper-node.svg", inset: "23.67% 59.89% 72.78% 36.56%", imageInset: "-4.39%" },
  { name: "apex-node", file: "apex-node.svg", inset: "19% 36.44% 78.33% 60.89%", imageInset: "-8.79%" },
  { name: "output-node", file: "output-node.svg", inset: "35.22% 18.56% 60.33% 77%", imageInset: "-5.27%" },
  { name: "right-node", file: "right-node.svg", inset: "60.44% 17.78% 37.56% 80.22%", imageInset: "-15.62%" },
  { name: "lower-node", file: "lower-node.svg", inset: "75.33% 36% 21.78% 61.11%", imageInset: "-8.11%" },
  { name: "base-node", file: "base-node.svg", inset: "77.11% 58.33% 21.11% 39.89%", imageInset: "-13.18%" },
  { name: "orbital-satellites", file: "orbital-satellites.svg", inset: "12.56% 13.11% 24.78% 52.33%", imageInset: "0 0 0 -.9%" },
  { name: "signal-marks", file: "signal-marks.svg", inset: "26.67% 27.44% 20.11% 16.44%", imageInset: "-.44% 0 -.44% -.28%" },
];

export function NeuralOrbit() {
  return (
    <div className="neural-orbit" aria-hidden="true">
      {layers.map(({ name, file, inset, imageInset }) => (
        <span className="orbit-layer" key={name} style={{ inset }}>
          <img
            className="orbit-layer-image"
            src={`/assets/orbit/${file}`}
            alt=""
            loading="lazy"
            style={{ inset: imageInset ?? "0" }}
          />
        </span>
      ))}
    </div>
  );
}
