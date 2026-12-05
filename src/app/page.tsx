import {ArrowUp, ArrowUpRight, Award, GraduationCap} from 'lucide-react';
import {Hero} from '@/components/hero';
import {Contact, MotionSetup, Nav} from '@/components/interactions';
import {Projects} from '@/components/projects';
import {ProjectShowreel} from '@/components/project-showreel';
import {Experience} from '@/components/experience';
import {About} from '@/components/about';
import {TechnologyStack} from '@/components/technology-stack';
import {SectionHeading} from '@/components/section-heading';
import {EngineeringToolbox} from '@/components/engineering-toolbox';
import {Certifications} from '@/components/certifications';
import {achievements, personal} from '@/data/portfolio';

export default function Home() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Nav/>
    <main id="main">
      <Hero/>
      <ProjectShowreel/>
      <About/>
      <Experience/>
      <section id="projects" aria-labelledby="projects-title" className="section shell work">
        <SectionHeading id="projects-title" label="Projects" title="Selected" accent="Work"/>
        <Projects/>
      </section>
      <section id="skills" aria-labelledby="skills-title" className="section shell">
        <SectionHeading id="skills-title" label="Technical skills" title="Technology" accent="Stack"/>
        <TechnologyStack/>
      </section>
      <section id="toolbox" aria-labelledby="toolbox-title" className="section shell">
        <SectionHeading id="toolbox-title" label="Development workflow" title="My Engineering" accent="Toolbox"/>
        <EngineeringToolbox/>
      </section>
      <section id="achievements" aria-labelledby="achievements-title" className="section shell">
        <SectionHeading id="achievements-title" label="Recognition" title="Career" accent="Achievements"/>
        <div className="toolbox-grid">{achievements.map(([title,issuer,description]) => <article className="tool" key={title}><Award size={22}/><h3>{title}</h3><p className="mono">{issuer}</p><p>{description}</p></article>)}</div>
      </section>
      <Certifications/>
      <section id="education" aria-labelledby="education-title" className="section shell">
        <SectionHeading id="education-title" label="Education" title="Academic" accent="Background"/>
        <div className="academic"><GraduationCap size={32}/><div><h3>Bachelor of Computer Applications</h3><p>Himachal Pradesh University, Shimla</p></div><p className="mono">2023–2026<br/>CGPA 7.95 / 10</p></div>
      </section>
      <section id="contact" aria-labelledby="contact-title" className="section shell">
        <SectionHeading id="contact-title" label="Contact" title="Let’s Build Something" accent="Meaningful"/>
        <Contact/>
      </section>
    </main>
    <footer className="site-footer">
      <div className="shell footer-inner"><div><a href="#home" className="logo">HK<span className="period">.</span></a><strong>{personal.name}</strong><p>{personal.title}</p></div><div><div className="social-links">{Object.entries(personal.socials).map(([name,url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}<ArrowUpRight size={13}/></a>)}</div><div className="social-links"><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div></div><a href="#home" className="icon-button" aria-label="Back to top"><ArrowUp size={20}/></a></div>
      <div className="shell copyright mono">© {new Date().getUTCFullYear()} {personal.name}</div>
    </footer>
    <MotionSetup/>
  </>;
}
