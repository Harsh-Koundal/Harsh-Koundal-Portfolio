import Image from 'next/image';
import {ArrowUpRight, Award} from 'lucide-react';
import {certifications} from '@/data/portfolio';
import {SectionHeading} from './section-heading';
import {TechIcon} from './tech-icon';

export function Certifications() {
  return (
    <section id="certifications" className="section shell" aria-labelledby="certifications-title">
      <SectionHeading id="certifications-title" label="Credentials" title="Professional" accent="Certifications"/>
      <div className="certification-grid">
        {certifications.map(credential => (
          <article className="certification-card" key={credential.id}>
            <header className="certification-bar mono" aria-hidden="true">
              <span className="certification-lights"><i/><i/><i/></span>
              <span>{credential.id}.cert</span>
            </header>
            <div className="certification-content">
              <div className="certification-preview">
                {credential.image
                  ? <Image src={credential.image} alt={`${credential.title} certificate`} fill sizes="(max-width: 450px) 90vw, 375px"/>
                  : <span className="certification-issuer-icon"><TechIcon name={credential.issuer} size={50} fallback={Award}/></span>}
              </div>
              <p className="certification-meta"><span>{credential.issuer}</span><time dateTime={credential.dateTime}>{credential.issued}</time></p>
              <h3>{credential.title}</h3>
              <p>{credential.type}</p>
              {credential.credentialUrl && <a className="text-link" href={credential.credentialUrl} target="_blank" rel="noreferrer">View credential <ArrowUpRight size={16} aria-hidden="true"/></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
