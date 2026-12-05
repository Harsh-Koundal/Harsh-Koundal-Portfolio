import {ArrowUpRight} from 'lucide-react';
import {about, experience, personal} from '@/data/portfolio';
import {SectionHeading} from './section-heading';

export function About() {
  return (
    <section id="about" className="section shell" aria-labelledby="about-title">
      <SectionHeading id="about-title" label="Profile" title="About" accent="Me"/>
      <div className="about-layout">
        <div className="about-copy">
          <p className="about-intro">{about.intro}</p>
          {about.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <a className="text-link" href="#experience">View my experience <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
        <dl className="about-details">
          <div><dt>Current role</dt><dd>{experience.currentRole.title} <span>at {experience.company}</span></dd></div>
          <div><dt>Core stack</dt><dd>{about.coreStack}</dd></div>
          <div><dt>Based in</dt><dd>{personal.location}</dd></div>
        </dl>
      </div>
    </section>
  );
}
