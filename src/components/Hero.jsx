import { profile } from '../content/profile.js';
import GrowthFigure from '../figures/GrowthFigure.jsx';
import BlurText from '../reactbits/BlurText.jsx';
import Magnet from '../reactbits/Magnet.jsx';
import { ProfileLinks, Text } from './ui.jsx';

const magnet = { padding: 30, magnetStrength: 8, maxOffset: 4 };

export default function Hero() {
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero-text">
        <h1>
          <BlurText text={profile.name} delay={90} blur={6} distance={12} trigger="load" />
        </h1>
        <p className="hero-role">
          {profile.title}
          <br />
          <span><Text>{profile.institution}</Text></span>
        </p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="actions">
          <Magnet {...magnet}>
            <a className="button button-primary" href="#research">Explore My Research</a>
          </Magnet>
          <Magnet {...magnet}>
            <a className="button" href={profile.cv} download>Download CV</a>
          </Magnet>
        </div>
        <ProfileLinks links={profile.links} email={profile.email} />
      </div>
      <GrowthFigure />
    </section>
  );
}
