import Image from 'next/image';
import {ArrowUpRight, CalendarDays, ChevronDown, CloudUpload, Code2, Database, Download, FlaskConical, Gauge, Layers3, MapPin, Rocket, ShieldCheck} from 'lucide-react';
import {experience, personal} from '@/data/portfolio';
import {SectionHeading} from './section-heading';
import {TechIcon} from './tech-icon';

const roleIcons = [Code2, Layers3, Rocket];
const contributionIcons = [Code2, Gauge, Database, ShieldCheck, FlaskConical, CloudUpload];
function ZenlynxMark() {
  return <span className="zenlynx-mark"><Image src="/images/zenlynx-mark.png" alt="" width={96} height={96}/></span>;
}

export function Experience() {
  return (
    <section id="experience" className="section shell experience-section" aria-labelledby="experience-title">
      <SectionHeading id="experience-title" label="Career timeline" title="Professional" accent="Experience"/>
      <div className="experience-grid">
        <div className="experience-timeline">
          <div className="experience-company">
            <div className="experience-brand"><ZenlynxMark/><h3>{experience.company}</h3></div>
            <div className="experience-company-meta">
              <p><CalendarDays size={15} aria-hidden="true"/> {experience.time}</p>
              <p><MapPin size={15} aria-hidden="true"/> {experience.location}</p>
            </div>
          </div>
          <ol className="experience-roles" aria-label="Role progression">
            {[...experience.previousRoles, experience.currentRole].map((role,index) => {
              const Icon = roleIcons[index] ?? Code2;
              return (
                <li key={role.dateTime} className={role === experience.currentRole ? 'current-role' : undefined}>
                  <span className="experience-icon"><Icon size={18} aria-hidden="true"/></span>
                  <div className="experience-role-content">
                    <time dateTime={role.dateTime}>{role.date}</time>
                    <strong>{role.title}</strong>
                    <span>{role.milestone}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <article className="experience-record">
          <div className="experience-record-header">
            <div className="experience-record-title">
              <div><p className="eyebrow">ZenX · Multi-tenant ESG platform</p><h3>{experience.currentRole.title}</h3></div>
              <ZenlynxMark/>
            </div>
            <p className="experience-summary">I build and maintain the backend for ZenX, with a focus on API design, reporting performance, and keeping client data isolated.</p>
          </div>
          <div className="experience-record-body">
            <h4>Key contributions</h4>
            <div className="achievement-details">
              {experience.achievements.map(([title,summary,detail],index) => {
                const Icon = contributionIcons[index] ?? Code2;
                return (
                  <details name="experience-contributions" key={title}>
                    <summary>
                      <span className="experience-icon"><Icon size={17} aria-hidden="true"/></span>
                      <span className="contribution-copy"><strong>{title}</strong><span>{summary}</span></span>
                      <ChevronDown className="contribution-chevron" size={16} aria-hidden="true"/>
                    </summary>
                    <p>{detail}</p>
                  </details>
                );
              })}
            </div>
            <div className="experience-record-footer">
              <h4>Tech stack</h4>
              <ul className="tags experience-tech" aria-label="Technologies used">
                {experience.stack.map(tech => (
                  <li key={tech}>
                    <span className="tech-chip-logo"><TechIcon name={tech} size={16} fallback={FlaskConical}/></span>
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="actions">
                <a className="button primary" href="#project-zenx">Explore ZenX <ArrowUpRight size={16} aria-hidden="true"/></a>
                <a className="button secondary" href={personal.resume} download><Download size={16} aria-hidden="true"/> Download resume</a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
