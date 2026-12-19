// Who you are and how to reach you.
// Anything in [square brackets] is a placeholder and is marked as such on the site.

export const profile = {
  name: '[Your Name]',
  title: 'PhD Student in Photonics and Optical Engineering',
  institution: '[University / Institution]',
  group: '[Department or research group]',

  intro:
    'I am a PhD researcher working in photonics and nonlinear optics, with a particular interest in nonlinear optical interactions, optical fibers, and the propagation of light in complex photonic systems.',

  // One string per paragraph.
  about: [
    'My research concerns what happens when light is intense enough to change the medium it travels through. I study these nonlinear interactions mainly in optical fibers, where light stays confined over long distances and weak effects have room to accumulate.',
    'I work between theory and computation: writing down the coupled equations that describe a system, solving them numerically, and asking what the solution says about a real device. Frequency conversion, and second-harmonic generation in particular, is where I spend most of my time.',
    '[Add your academic background: previous degrees, where you studied, and what led you to photonics.]',
  ],

  // Put a photo in public/ and set e.g. { src: 'portrait.jpg', alt: 'Portrait of ...' }.
  // A 4:5 crop around 800 x 1000 px works best.
  portrait: null,

  // Replace public/cv.pdf with your own file, keeping the same name.
  cv: 'cv.pdf',

  email: '', // e.g. 'name@university.edu'

  // Full URLs. Empty ones show as "link to add". Delete a line to remove it.
  links: {
    'Google Scholar': '',
    ORCID: '',
    LinkedIn: '',
    GitHub: '',
  },

  contact:
    'I welcome conversations about nonlinear optics, fiber photonics and numerical modeling, whether you have a possible collaboration in mind, a question about my work, or a result you would like to discuss.',

  seo: {
    description:
      'PhD researcher in photonics and nonlinear optics: second-harmonic generation, optical fiber physics, and numerical modeling of light propagation.',
    siteUrl: '', // the final address, e.g. 'https://yourname.github.io/'
  },
};
