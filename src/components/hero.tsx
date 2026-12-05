'use client';

import {useEffect, useState} from 'react';
import Image from 'next/image';
import {ArrowDown, ArrowUpRight, Code2, Download, FolderCode, Github, Linkedin, Mail, Terminal} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {personal} from '@/data/portfolio';

const disciplines = ['Backend Engineering','Full-Stack Development','System Design','Database Architecture','Problem Solving'];
const shortcuts = [
  {label:'Projects', href:'#projects', Icon:FolderCode},
  {label:'GitHub', href:personal.socials.GitHub, Icon:Github},
  {label:'LinkedIn', href:personal.socials.LinkedIn, Icon:Linkedin},
  {label:'LeetCode', href:personal.socials.LeetCode, Icon:Code2},
  {label:'Contact', href:'#contact', Icon:Mail},
];
const timeFormat = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});
const dateFormat = new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',weekday:'short',month:'short',day:'numeric'});

function DesktopClock() {
  const [now,setNow] = useState<Date | null>(null);
  useEffect(() => {
    const update = () => setNow(new Date());
    const timer = window.setInterval(update,1000 * 15);
    const first = window.setTimeout(update,0);
    return () => {window.clearInterval(timer); window.clearTimeout(first);};
  },[]);
  if (!now) return null;
  return <div className="desktop-clock" aria-label="Local time in India">
    <time dateTime={now.toISOString()}>{timeFormat.format(now)}</time>
    <span>{dateFormat.format(now)} · IST</span>
  </div>;
}

export function Hero() {
  const [discipline, setDiscipline] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setDiscipline(index => (index+1)%disciplines.length), 3000);
    return () => window.clearInterval(timer);
  },[reduce]);
  return (
    <section id="home" className="hero shell">
      <div className="hero-backdrop" aria-hidden="true">
        <Image src="/images/desktop-wallpaper.webp" alt="" fill sizes="(max-width: 1436px) 100vw, 1340px" priority/>
      </div>
      <nav className="desktop-dock" aria-label="Desktop shortcuts">
        {shortcuts.map(({label,href,Icon}) => <a href={href} key={label} aria-label={label} title={label}><Icon size={20} aria-hidden="true"/></a>)}
      </nav>
      <div className="desktop-terminal mono">
        <div className="desktop-terminal-bar"><Terminal size={14} aria-hidden="true"/> Terminal</div>
        <div className="desktop-terminal-body">
          <p><span>harsh@linux</span> ~ $ cat profile.txt</p>
          <dl>
            <div><dt>Workspace</dt><dd>Linux</dd></div>
            <div><dt>Location</dt><dd>{personal.location}</dd></div>
            <div><dt>Stack</dt><dd>Node.js · TypeScript · PostgreSQL</dd></div>
          </dl>
        </div>
      </div>
      <DesktopClock/>
      <motion.div className="hero-copy" initial={reduce ? false : {opacity:.88}} animate={{opacity:1}} transition={{duration:.4}}>
        <h1>Harsh <span>Koundal</span></h1>
        <p className="hero-role">{personal.title}</p>
        <p className="hero-description">{personal.description}</p>
        <p className="discipline mono"><span aria-hidden="true">❯</span> {disciplines[discipline]}<span aria-hidden="true" className="caret" /></p>
        <div className="actions">
          <a className="button primary" href="#projects">Explore My Work <ArrowUpRight size={16}/></a>
          <a className="button secondary" href={personal.resume} download="Harsh-Koundal.pdf"><Download size={16}/> Download Resume</a>
          <a className="button secondary" href="#contact"><Mail size={16}/> Contact Me</a>
        </div>
        <p className="eyebrow available"><span /> Open to engineering opportunities</p>
      </motion.div>
      <div className="hero-footer">
        <a className="scroll-link mono" href="#showreel"><ArrowDown size={15}/> Scroll to explore</a>
      </div>
    </section>
  );
}
