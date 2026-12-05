import Image from 'next/image';
import {ArrowUp, ArrowUpRight, Download, Mail, MapPin} from 'lucide-react';
import {navigation, onlineProfiles, personal} from '@/data/portfolio';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-identity">
            <a href="#home" className="footer-name">{personal.name}<span className="period">.</span></a>
            <p>{personal.title}</p>
            <p className="footer-location"><MapPin size={16} aria-hidden="true"/> {personal.location}</p>
            <div className="actions footer-actions">
              <a className="button primary" href={`mailto:${personal.email}`}><Mail size={16} aria-hidden="true"/> Email me</a>
              <a className="button secondary" href={personal.resume} download="Harsh-Koundal.pdf"><Download size={16} aria-hidden="true"/> Resume</a>
            </div>
          </div>
          <nav className="footer-navigation" aria-labelledby="footer-navigation-title">
            <h2 id="footer-navigation-title">Navigation</h2>
            <ul>{navigation.map(([id,label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
          </nav>
          <div className="footer-profiles">
            <h2>Find me online</h2>
            <ul>
              {onlineProfiles.map(({name,image}) => (
                <li key={name}>
                  <a href={personal.socials[name]} target="_blank" rel="noreferrer">
                    <span className="footer-profile-icon"><Image src={image} alt="" width={20} height={20}/></span>
                    <span>{name}</span>
                    <ArrowUpRight size={14} aria-hidden="true"/>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getUTCFullYear()} {personal.name}</p>
          <a className="button secondary" href="#home"><ArrowUp size={16} aria-hidden="true"/> Back to top</a>
        </div>
      </div>
    </footer>
  );
}
