import { profile } from '../content/profile.js';
import { experience, publications, skills, talks } from '../content/record.js';
import { interests } from '../content/research.js';
import Glyph from '../figures/Glyph.jsx';
import { Link, ProfileLinks, Section, Text } from './ui.jsx';

export function About() {
  const { portrait } = profile;
  return (
    <Section id="about" title="About">
      <div className="about">
        <div className="prose">
          {profile.about.map((paragraph) => (
            <p key={paragraph}><Text>{paragraph}</Text></p>
          ))}
        </div>
        {portrait ? (
          <img className="portrait" {...portrait} width="800" height="1000" loading="lazy" decoding="async" />
        ) : (
          <div className="portrait portrait-empty"><span className="placeholder">[Portrait]</span></div>
        )}
      </div>
    </Section>
  );
}

export function Research() {
  return (
    <Section id="research" title="Research interests">
      <ul className="interests">
        {interests.map(({ title, text, glyph }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
            <Glyph name={glyph} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Publications() {
  const sorted = [...publications].sort((a, b) => b.year - a.year);
  return (
    <Section id="publications" title="Publications">
      {sorted.length === 0 ? (
        <p className="empty">Publications coming soon.</p>
      ) : (
        <ol className="records">
          {sorted.map((item) => (
            <li key={`${item.year}-${item.title}`}>
              <span className="when">{item.year}</span>
              <div>
                <h3>{item.url ? <Link href={item.url}>{item.title}</Link> : item.title}</h3>
                <p>{item.authors}</p>
                <p className="venue">{item.venue}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="timeline">
        {experience.map((item, i) => (
          <li key={i}>
            <p className="meta">{item.type}, <Text>{item.period}</Text></p>
            <h3><Text>{item.title}</Text></h3>
            <p><Text>{item.place}</Text></p>
            {item.text && <p className="note"><Text>{item.text}</Text></p>}
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Talks() {
  return (
    <Section id="talks" title="Conferences and presentations">
      {talks.length === 0 ? (
        <p className="empty">Presentations coming soon.</p>
      ) : (
        <ul className="records">
          {talks.map((item, i) => (
            <li key={i}>
              <span className="when"><Text>{item.date}</Text></span>
              <div>
                <h3><Text>{item.title}</Text></h3>
                <p>{item.type}, <Text>{item.event}</Text></p>
                {item.files.length > 0 && (
                  <p className="files">
                    {item.files.map((file) => (
                      <Link key={file.url} href={file.url}>{file.label}</Link>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills and tools">
      <dl className="skills">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <dt>{group}</dt>
            {items.map((item) => <dd key={item}>{item}</dd>)}
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="contact-lead">{profile.contact}</p>
      <p className="contact-email">
        {profile.email ? (
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        ) : (
          <span className="placeholder">[Professional email]</span>
        )}
      </p>
      <address>
        <Text>{profile.group}</Text>
        <br />
        <Text>{profile.institution}</Text>
      </address>
      <ProfileLinks links={profile.links} email={profile.email} />
    </Section>
  );
}
