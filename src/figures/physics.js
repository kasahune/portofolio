// The textbook expressions behind the site's figures (undepleted-pump limit).

const sinc = (x) => (Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x);

export const linspace = (from, to, count) =>
  Array.from({ length: count }, (_, i) => from + ((to - from) * i) / (count - 1));

// Second-harmonic power at distance z (in coherence lengths) for a fiber whose
// nonlinearity is switched on and off every coherence length, as when a uniformly
// poled fiber is periodically erased. Integrates dA/dz = d(z) exp(i pi z), d = 1 or 0.
export function poledGrowth(z) {
  const periods = Math.floor(z / 2);
  const poled = Math.min(z - 2 * periods, 1); // distance travelled in the current poled section
  // Integral of exp(i pi z) over one poled section is 2i/pi.
  const re = Math.sin(Math.PI * poled) / Math.PI;
  const im = (2 * periods + 1 - Math.cos(Math.PI * poled)) / Math.PI;
  return re * re + im * im;
}

// The same fiber without the grating: the field dephases and the power oscillates.
export const uniformGrowth = (z) => (2 * Math.sin((Math.PI * z) / 2) / Math.PI) ** 2;

// Output of one segment against x = dk L / 2, normalized to its peak.
export const singleSegment = (x) => sinc(x) ** 2;

// Two identical segments in series with an extra phase slip phi between them:
// |1 + exp(i (dk L + phi))|^2 sinc^2(x) = 4 cos^2(x + phi/2) sinc^2(x)
export const twoSegments = (x, phi) => 4 * Math.cos(x + phi / 2) ** 2 * sinc(x) ** 2;

export const toPath = (points) =>
  points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join('');
