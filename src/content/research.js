// Research interests. `glyph` picks a small drawing from src/figures/Glyph.jsx.

export const interests = [
  {
    title: 'Nonlinear optics',
    text: 'How materials respond when the optical field is strong enough that polarization no longer scales linearly with it.',
    glyph: 'response',
  },
  {
    title: 'Second-harmonic generation',
    text: 'Combining two photons into one at twice the frequency, and the phase-matching conditions that make it efficient.',
    glyph: 'harmonic',
  },
  {
    title: 'Optical fiber physics',
    text: 'Guided modes, dispersion and confinement, which together decide how light evolves along a fiber.',
    glyph: 'mode',
  },
  {
    title: 'Birefringence and polarization dynamics',
    text: 'How the polarization state evolves when the two axes of a fiber guide light at different speeds.',
    glyph: 'polarization',
  },
  {
    title: 'Coupled nonlinear Schrödinger equations',
    text: 'The standard description of pulses that share a fiber and influence one another as they propagate.',
    glyph: 'pulses',
  },
  {
    title: 'Numerical modeling and simulation',
    text: 'Integrating propagation equations accurately enough to trust, and quickly enough to explore a design space.',
    glyph: 'samples',
  },
  {
    title: 'Frequency conversion and photonic devices',
    text: 'Turning nonlinear interactions into components that deliver light at wavelengths that are otherwise hard to reach.',
    glyph: 'spectrum',
  },
];

// Projects. Each one can be opened on the page and linked directly as
// your-site/#project-<id>.
//
// draft: true       shows a small "Draft text" note. Remove it once you have checked the wording.
// figure            'cascade' (the built-in interactive figure), or
//                   { src: 'figure.png', alt: '...', caption: '...' } for a file in public/
// publications      [{ label: 'Author et al., Journal (Year)', url: 'https://doi.org/...' }]

export const projects = [
  {
    id: 'poled-silica-fibers',
    title: 'Nonlinear Frequency Conversion in Poled Silica Optical Fibers',
    summary:
      'Investigating second-harmonic generation in periodically poled silica fibers through coupled-wave modeling and numerical simulations, with particular attention to nonlinear conversion efficiency, phase matching, and the influence of cascaded fiber segments.',
    draft: true,
    open: true,
    motivation:
      'Silica glass is centrosymmetric, so it has no bulk second-order nonlinearity of its own. Poling induces one, and a periodic pattern can compensate for phase mismatch. This opens a route to frequency conversion inside the fiber itself.',
    method:
      'The fundamental and second-harmonic fields are described by coupled-wave equations and integrated numerically along the fiber. Cascaded segments are modeled by tracking the relative phase that builds up between them.',
    findingsLabel: 'Expected contribution',
    findings:
      'A quantitative account of how segment length, phase matching and the phase between segments jointly set the conversion efficiency. [Replace with your findings.]',
    figure: 'cascade',
    publications: [],
  },
  {
    id: 'second-project',
    title: '[Second project title]',
    summary: '[One or two sentences describing the project.]',
    motivation: '[Why the problem matters.]',
    method: '[Experimental, analytical or numerical approach.]',
    findingsLabel: 'Key findings',
    findings: '[What you found, or expect to contribute.]',
    figure: null,
    publications: [],
  },
];
