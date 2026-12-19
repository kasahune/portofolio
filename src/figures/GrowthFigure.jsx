import { motion, useReducedMotion } from 'motion/react';
import { linspace, poledGrowth, toPath, uniformGrowth } from './physics.js';

const W = 560;
const H = 374;
const LEFT = 8;
const RIGHT = 552;
const BASE = 318;
const TOP = 24;
const LENGTH = 12; // coherence lengths
const PEAK = poledGrowth(LENGTH);

const px = (z) => LEFT + ((RIGHT - LEFT) * z) / LENGTH;
const py = (p) => BASE - ((BASE - TOP) * p) / PEAK;
const trace = (fn) => toPath(linspace(0, LENGTH, 481).map((z) => [px(z), py(fn(z))]));

const POLED = trace(poledGrowth);
const UNIFORM = trace(uniformGrowth);

// Hero figure: second-harmonic growth along a periodically poled fiber.
export default function GrowthFigure() {
  const still = useReducedMotion();
  return (
    <figure className="figure growth">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Second-harmonic power against distance. In a periodically poled fiber it climbs in steps; in a uniform fiber it oscillates close to zero."
      >
        {Array.from({ length: LENGTH / 2 }, (_, i) => (
          <g key={i}>
            <rect className="poled-band" x={px(2 * i)} width={px(1) - px(0)} y={TOP} height={BASE - TOP} />
            <rect className="poled-block" x={px(2 * i)} width={px(1) - px(0)} y={BASE + 12} height={14} />
          </g>
        ))}
        <rect className="fiber" x={LEFT} width={RIGHT - LEFT} y={BASE + 12} height={14} />
        <line className="axis" x1={LEFT} x2={RIGHT} y1={BASE} y2={BASE} />
        <path className="line-context" d={UNIFORM} />
        <motion.path
          className="line-main"
          d={POLED}
          initial={still ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.5, ease: [0.4, 0, 0.3, 1] }}
        />
        <text x={px(6.9)} y={py(9.2)} textAnchor="end">Periodically poled</text>
        <text className="quiet" x={px(11.95)} y={py(0.85)} textAnchor="end">Uniform fiber</text>
        <text className="quiet" x={LEFT} y={BASE + 48}>Poled sections shaded</text>
        <text className="quiet" x={RIGHT} y={BASE + 48} textAnchor="end">Distance along fiber →</text>
      </svg>
      <figcaption>
        Second-harmonic power in a periodically poled fiber, calculated from the coupled-wave
        equations with an undepleted pump. It climbs through each poled section and holds through
        each erased one.
      </figcaption>
    </figure>
  );
}
