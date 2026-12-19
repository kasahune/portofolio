import { useId, useState } from 'react';
import { linspace, singleSegment, toPath, twoSegments } from './physics.js';

const W = 640;
const H = 330;
const LEFT = 34;
const RIGHT = 630;
const BASE = 270;
const TOP = 16;
const X_MAX = 2 * Math.PI;

const XS = linspace(-X_MAX, X_MAX, 401);
const px = (x) => LEFT + ((RIGHT - LEFT) * (x + X_MAX)) / (2 * X_MAX);
const py = (y) => BASE - ((BASE - TOP) * y) / 4;
const SINGLE = toPath(XS.map((x) => [px(x), py(singleSegment(x))]));

const TICKS = [-2, -1, 0, 1, 2];
const piLabel = (n) => (n === 0 ? '0' : `${n < 0 ? '−' : ''}${Math.abs(n) === 1 ? '' : Math.abs(n)}π`);

// Interactive: tuning curve of two cascaded segments for a chosen phase slip between them.
export default function CascadeFigure() {
  const id = useId();
  const [slip, setSlip] = useState(0); // in units of pi
  const [cursor, setCursor] = useState(null);

  const phi = slip * Math.PI;
  const curve = toPath(XS.map((x) => [px(x), py(twoSegments(x, phi))]));

  const track = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * W;
    const value = ((x - LEFT) / (RIGHT - LEFT)) * 2 * X_MAX - X_MAX;
    setCursor(Math.abs(value) <= X_MAX ? value : null);
  };

  const at = cursor ?? 0;
  const format = (n) => n.toFixed(2).replace('-', '−');

  return (
    <figure className="figure cascade">
      <div className="legend">
        <span><i className="key-main" />Two segments</span>
        <span><i className="key-context" />One segment</span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Second-harmonic output against phase mismatch, for one fiber segment and for two in series."
        onPointerMove={track}
        onPointerDown={track}
        onPointerLeave={() => setCursor(null)}
      >
        {[1, 2, 3, 4].map((y) => (
          <line key={y} className="grid" x1={LEFT} x2={RIGHT} y1={py(y)} y2={py(y)} />
        ))}
        <line className="axis" x1={LEFT} x2={RIGHT} y1={BASE} y2={BASE} />
        {[0, 1, 2, 3, 4].map((y) => (
          <text key={y} className="quiet" x={LEFT - 10} y={py(y) + 5} textAnchor="end">{y}</text>
        ))}
        {TICKS.map((n) => (
          <text
            key={n}
            className="quiet"
            x={px(n * Math.PI)}
            y={BASE + 22}
            textAnchor={n === 2 ? 'end' : n === -2 ? 'start' : 'middle'}
          >
            {piLabel(n)}
          </text>
        ))}
        <text className="quiet" x={(LEFT + RIGHT) / 2} y={BASE + 48} textAnchor="middle">
          Phase mismatch per segment, ΔkL/2
        </text>
        <path className="line-context" d={SINGLE} />
        <path className="line-main" d={curve} />
        <g className={cursor === null ? 'probe probe-rest' : 'probe'}>
          <line x1={px(at)} x2={px(at)} y1={TOP} y2={BASE} />
          <circle className="dot-context" cx={px(at)} cy={py(singleSegment(at))} r="4.5" />
          <circle className="dot-main" cx={px(at)} cy={py(twoSegments(at, phi))} r="4.5" />
        </g>
      </svg>

      <div className="slider">
        <label htmlFor={id}>Phase slip between segments</label>
        <input
          id={id}
          type="range"
          min="0"
          max="2"
          step="0.05"
          value={slip}
          aria-valuetext={`${slip.toFixed(2)} pi`}
          onChange={(event) => setSlip(Number(event.target.value))}
        />
        <output htmlFor={id}>{slip.toFixed(2)}π</output>
      </div>
      <p className="readout">
        At ΔkL/2 = {format(at / Math.PI)}π, two segments give {format(twoSegments(at, phi))} and one
        gives {format(singleSegment(at))}.
      </p>
      <figcaption>
        Second-harmonic output of two identical segments in series, relative to the peak of one.
        With no phase slip the fields add and the peak is four times higher; a slip of π cancels
        it. Calculated from the analytic undepleted-pump solution, not measured data.
      </figcaption>
    </figure>
  );
}
