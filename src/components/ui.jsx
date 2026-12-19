import { motion, useReducedMotion } from 'motion/react';

// Renders text, marking any [bracketed] part as a placeholder.
export function Text({ children }) {
  return String(children)
    .split(/(\[[^\]]+\])/)
    .map((part, i) =>
      part.startsWith('[') ? <span key={i} className="placeholder">{part}</span> : part,
    );
}

// A gentle reveal on scroll. Same idea and name as React Bits' FadeContent, written with
// Motion (already used by BlurText) so the site does not also need GSAP.
export function FadeContent({ children, className }) {
  const still = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={still ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      data-reveal
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, title, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <FadeContent className="section-body">{children}</FadeContent>
    </section>
  );
}

const isExternal = (url) => /^https?:/.test(url);

export function Link({ href, children, ...rest }) {
  const external = isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a href={href} {...external} {...rest}>
      {children}
    </a>
  );
}

// Profile links plus email. Entries without an address show as a placeholder, not a dead link.
export function ProfileLinks({ links, email }) {
  const entries = [...Object.entries(links), ['Email', email && `mailto:${email}`]];
  return (
    <ul className="profile-links">
      {entries.map(([label, url]) => (
        <li key={label}>
          {url ? (
            <Link href={url}>{label}</Link>
          ) : (
            <span className="placeholder" title="Link to add in src/content/profile.js">
              {label}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
