import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { profile } from './src/content/profile.js';

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Writes the SEO metadata into index.html from src/content/profile.js,
// so crawlers see it without running JavaScript.
function seo() {
  return {
    name: 'seo-from-profile',
    transformIndexHtml(html) {
      const title = escape(`${profile.name} | ${profile.title}`);
      const description = escape(profile.seo.description);
      const url = profile.seo.siteUrl;
      const sameAs = Object.values(profile.links).filter((link) => link.startsWith('http'));

      const tags = [
        `<title>${title}</title>`,
        `<meta name="description" content="${description}" />`,
        `<meta name="author" content="${escape(profile.name)}" />`,
        `<meta property="og:type" content="profile" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${description}" />`,
        `<meta name="twitter:card" content="summary" />`,
      ];
      if (url) {
        tags.push(`<link rel="canonical" href="${escape(url)}" />`);
        tags.push(`<meta property="og:url" content="${escape(url)}" />`);
      }
      // Structured data only makes sense once the real name is filled in.
      if (!profile.name.includes('[')) {
        const person = {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: profile.name,
          jobTitle: profile.title,
          ...(profile.institution.includes('[')
            ? {}
            : { affiliation: { '@type': 'Organization', name: profile.institution } }),
          ...(url ? { url } : {}),
          ...(sameAs.length ? { sameAs } : {}),
        };
        const json = JSON.stringify(person).replace(/</g, '\\u003c');
        tags.push(`<script type="application/ld+json">${json}</script>`);
      }
      return html.replace('<!--seo-->', () => tags.join('\n    '));
    },
  };
}

export default defineConfig({
  base: './', // relative paths, so the build also works in a sub-folder (e.g. GitHub Pages)
  plugins: [react(), seo()],
});
