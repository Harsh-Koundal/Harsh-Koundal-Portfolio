import {ArrowUpRight, CalendarDays, GraduationCap, MapPin, Trophy} from 'lucide-react';
import {SectionHeading} from './section-heading';

export function AcademicBackground() {
  return (
    <section id="education" aria-labelledby="education-title" className="section shell">
      <SectionHeading id="education-title" label="Education" title="Academic" accent="Background"/>
      <div className="academic-grid">
        <article className="academic-degree">
          <div className="academic-degree-heading">
            <span className="academic-icon"><GraduationCap size={26} aria-hidden="true"/></span>
            <div>
              <h3>Bachelor of Computer Applications <span>(BCA)</span></h3>
              <p>Himachal Pradesh University</p>
            </div>
          </div>
          <div className="academic-meta">
            <span><CalendarDays size={16} aria-hidden="true"/> <time dateTime="2023">2023</time>–<time dateTime="2026">2026</time></span>
            <span><MapPin size={16} aria-hidden="true"/> Shimla, India</span>
          </div>
          <dl className="academic-grade"><div><dt>CGPA</dt><dd>7.95 <span>/ 10</span></dd></div></dl>
        </article>
        <article className="academic-capstone">
          <p className="eyebrow">Final-year project</p>
          <h3>StudyVault</h3>
          <p>Built and deployed a study-material platform where students and teachers can upload, organize, search, and preview PDFs.</p>
          <p className="academic-award"><Trophy size={17} aria-hidden="true"/> First place in the BCA final-year project evaluation</p>
          <a className="text-link" href="#project-studyvault">Explore the StudyVault project <ArrowUpRight size={16} aria-hidden="true"/></a>
        </article>
      </div>
    </section>
  );
}
