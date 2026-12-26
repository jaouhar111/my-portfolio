import { useLayoutEffect, useRef } from "react";

const TRACK =
  "M70 400 L70 170 C70 110 95 70 150 62 C205 54 222 96 200 136 C180 172 210 196 250 178 L318 146 C358 128 384 160 366 200 L330 280 C318 308 290 300 262 292 C226 282 208 312 226 342 L246 376 C268 414 250 446 206 446 L116 446 C86 446 70 430 70 400 Z";

// One numbered corner per career step. Positions come from the path itself, so
// the drawing can change without re-placing anything by hand.
export function Circuit({ count }) {
  const pathRef = useRef(null);
  const turnsRef = useRef(null);

  useLayoutEffect(() => {
    const path = pathRef.current;
    const length = path.getTotalLength();
    [...turnsRef.current.children].forEach((turn, i) => {
      const { x, y } = path.getPointAtLength((length * (i + 0.5)) / count);
      turn.setAttribute("transform", `translate(${x} ${y})`);
    });
  }, [count]);

  return (
    <svg className="circuit__map" viewBox="30 30 380 450" aria-hidden="true">
      <path className="circuit__kerb" d={TRACK} />
      <path className="circuit__road" d={TRACK} />
      <path className="circuit__trace" id="circuit-trace" ref={pathRef} d={TRACK} />
      <path className="circuit__start" d="M56 390h28" />
      <g ref={turnsRef}>
        {Array.from({ length: count }, (_, i) => (
          <g className="circuit__turn" key={i}>
            <circle r="15" />
            <text dy="5">{i + 1}</text>
          </g>
        ))}
      </g>
      <circle className="circuit__car" id="circuit-car" cx="70" cy="400" r="7" />
    </svg>
  );
}
