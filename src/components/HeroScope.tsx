function edgeTicks(
  axis: "x" | "y",
  start: number,
  end: number,
  step: number,
  edge: number,
  inward: 1 | -1,
) {
  const marks: { x1: number; y1: number; x2: number; y2: number; major: boolean }[] = [];
  for (let value = start; value <= end; value += step) {
    const major = value % (step * 5) === 0;
    const length = major ? 11 : 6;
    if (axis === "x") {
      marks.push({
        x1: value,
        y1: edge,
        x2: value,
        y2: edge + length * inward,
        major,
      });
    } else {
      marks.push({
        x1: edge,
        y1: value,
        x2: edge + length * inward,
        y2: value,
        major,
      });
    }
  }
  return marks;
}

const TOP_TICKS = edgeTicks("x", 80, 920, 20, 10, 1);
const BOTTOM_TICKS = edgeTicks("x", 80, 920, 20, 990, -1);
const LEFT_TICKS = edgeTicks("y", 80, 920, 20, 10, 1);
const RIGHT_TICKS = edgeTicks("y", 80, 920, 20, 990, -1);

export function HeroScope() {
  return (
    <>
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g fill="none" stroke="rgba(244,244,245,0.42)" strokeWidth="1" vectorEffect="non-scaling-stroke">
          {TOP_TICKS.map((tick) => (
            <line
              key={`t-${tick.x1}`}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              vectorEffect="non-scaling-stroke"
              opacity={tick.major ? 0.9 : 0.55}
            />
          ))}
          {BOTTOM_TICKS.map((tick) => (
            <line
              key={`b-${tick.x1}`}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              vectorEffect="non-scaling-stroke"
              opacity={tick.major ? 0.9 : 0.55}
            />
          ))}
          {LEFT_TICKS.map((tick) => (
            <line
              key={`l-${tick.y1}`}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              vectorEffect="non-scaling-stroke"
              opacity={tick.major ? 0.9 : 0.55}
            />
          ))}
          {RIGHT_TICKS.map((tick) => (
            <line
              key={`r-${tick.y1}`}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              vectorEffect="non-scaling-stroke"
              opacity={tick.major ? 0.9 : 0.55}
            />
          ))}
        </g>
        <g fill="none" stroke="rgba(244,244,245,0.72)" strokeWidth="1" vectorEffect="non-scaling-stroke">
          <path d="M28 78 V28 H78" vectorEffect="non-scaling-stroke" />
          <path d="M922 28 H972 V78" vectorEffect="non-scaling-stroke" />
          <path d="M28 922 V972 H78" vectorEffect="non-scaling-stroke" />
          <path d="M922 972 H972 V922" vectorEffect="non-scaling-stroke" />
        </g>
        <g fill="none" stroke="#DB001F" strokeWidth="1" vectorEffect="non-scaling-stroke">
          <path d="M28 52 V28 H52" vectorEffect="non-scaling-stroke" />
          <path d="M948 28 H972 V52" vectorEffect="non-scaling-stroke" />
          <path d="M28 948 V972 H52" vectorEffect="non-scaling-stroke" />
          <path d="M948 972 H972 V948" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <p className="hero-scope-geo">47.33° N · 122.22° W // AUBURN HQ</p>
    </>
  );
}
