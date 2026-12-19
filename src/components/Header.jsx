import { useEffect, useState } from 'react';
import { profile } from '../content/profile.js';
import { Text } from './ui.jsx';

const items = [
  ['about', 'About'],
  ['research', 'Research'],
  ['projects', 'Projects'],
  ['publications', 'Publications'],
  ['experience', 'Experience'],
  ['talks', 'Talks'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
];

// The section currently crossing the upper part of the window.
function useCurrentSection() {
  const [current, setCurrent] = useState('');
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      const passed = items.filter(
        ([id]) => document.getElementById(id)?.getBoundingClientRect().top <= line,
      );
      setCurrent(atEnd ? items.at(-1)[0] : (passed.at(-1)?.[0] ?? ''));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return current;
}

export default function Header() {
  const current = useCurrentSection();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="header-inner">
        <a className="header-name" href="#top" onClick={() => setOpen(false)}>
          <Text>{profile.name}</Text>
        </a>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" aria-label="Sections" className={open ? 'nav nav-open' : 'nav'}>
          <ul>
            {items.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={current === id ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
