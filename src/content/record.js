// Your academic record. Only add entries that are real: empty lists are handled on the page.

// Sorted newest first automatically. While the list is empty the site says
// "Publications coming soon."
//
// {
//   authors: 'A. Author, B. Author',
//   title: 'Title of the paper',
//   venue: 'Journal or conference, volume, pages',
//   year: 2026,
//   url: 'https://doi.org/...',   // DOI or publication link
// }
export const publications = [];

// Timeline, in the order shown (newest first).
// type: 'Education', 'Research position', 'Academic appointment', 'Internship' or 'Collaboration'
export const experience = [
  {
    type: 'Education',
    period: '[Start year] to present',
    title: 'PhD in Photonics and Optical Engineering',
    place: '[University / Institution]',
    text: '[Thesis topic and supervisor.]',
  },
  {
    type: 'Education',
    period: '[Years]',
    title: '[Previous degree]',
    place: '[University]',
    text: '[Thesis title or specialization.]',
  },
  {
    type: 'Research position',
    period: '[Years]',
    title: '[Role]',
    place: '[Laboratory or institution]',
    text: '[What you worked on. Use the same format for appointments, internships and collaborations.]',
  },
];

// type: 'Oral presentation', 'Poster', 'Workshop', 'Seminar' or 'Attendance'
// files: put PDFs in public/ and list them, e.g. [{ label: 'Slides', url: 'talk-2026.pdf' }]
export const talks = [
  {
    type: 'Oral presentation',
    date: '[Month, year]',
    title: '[Title of the talk]',
    event: '[Conference, city]',
    files: [],
  },
  {
    type: 'Poster',
    date: '[Month, year]',
    title: '[Title of the poster]',
    event: '[Conference, city]',
    files: [],
  },
];

export const skills = [
  {
    group: 'Scientific knowledge',
    items: ['Nonlinear optics', 'Photonics', 'Optical fiber physics', 'Electromagnetic theory'],
  },
  {
    group: 'Numerical modeling',
    items: [
      'MATLAB',
      'Numerical integration',
      'Coupled differential equations',
      'Scientific data analysis',
    ],
  },
  {
    group: 'Technical',
    items: ['Optical characterization', 'Experimental measurements', 'Scientific visualization'],
  },
];
