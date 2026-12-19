import { linspace, toPath } from './physics.js';

// Small line drawings for the research interests, on a 120 x 44 canvas.
const curve = (fn, from = 4, to = 116, count = 121) =>
  toPath(linspace(from, to, count).map((x) => [x, fn(x)]));

const gauss = (x, centre, width) => Math.exp(-(((x - centre) / width) ** 2));
const sech2 = (x, centre, width) => 1 / Math.cosh((x - centre) / width) ** 2;
const SAMPLES = linspace(8, 112, 14);
const wave = (x) => 22 - 15 * Math.sin((x - 8) / 13) * gauss(x, 60, 46);

const drawings = {
  // Linear response (faint) and one with a nonlinear term.
  response: (
    <>
      <path className="faint" d="M22 32L98 12" />
      <path d={curve((x) => { const e = (x - 60) / 38; return 22 - 10 * e - 9 * e ** 3; }, 22, 98)} />
    </>
  ),
  // A wave and its second harmonic.
  harmonic: (
    <>
      <path className="faint" d={curve((x) => 22 - 16 * Math.sin((x - 4) / 8.91))} />
      <path d={curve((x) => 22 - 9 * Math.sin((x - 4) / 4.456))} />
    </>
  ),
  // Guided mode across a step-index core.
  mode: (
    <>
      <path className="faint" d="M4 40H46V28H74V40H116" />
      <path d={curve((x) => 38 - 32 * gauss(x, 60, 20))} />
    </>
  ),
  // Linear, elliptical, circular, elliptical, linear.
  polarization: (
    <>
      {[0, 0.25, 0.5, 0.75, 1].map((step, i) => {
        const retardance = step * Math.PI;
        const points = linspace(0, 2 * Math.PI, 49).map((t) => [
          14 + i * 23 + 8.5 * Math.cos(t),
          22 - 8.5 * Math.cos(t + retardance),
        ]);
        return <path key={step} d={toPath(points)} />;
      })}
    </>
  ),
  // Two overlapping pulses.
  pulses: (
    <>
      <path className="faint" d={curve((x) => 38 - 22 * sech2(x, 74, 12))} />
      <path d={curve((x) => 38 - 32 * sech2(x, 50, 9))} />
    </>
  ),
  // A solution and the points at which it is computed.
  samples: (
    <>
      <path className="faint" d={curve(wave, 8, 112)} />
      {SAMPLES.map((x) => <circle key={x} cx={x} cy={wave(x)} r="1.9" />)}
    </>
  ),
  // Pump line and generated line.
  spectrum: (
    <>
      <path className="faint" d="M4 38H116" />
      <path d="M86 38V6M34 38V20" />
    </>
  ),
};

export default function Glyph({ name }) {
  return (
    <svg className="glyph" viewBox="0 0 120 44" aria-hidden="true">
      {drawings[name]}
    </svg>
  );
}
