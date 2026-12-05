'use client';

import {useEffect, useRef, useState, type FormEvent} from 'react';
import {ArrowUpRight, Copy, Download, Mail, Menu, Moon, Sun, X} from 'lucide-react';
import {navigation, personal, quotes} from '@/data/portfolio';

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = theme;
  try {localStorage.setItem('portfolio-theme', theme);}
  catch {
    // The current page can still switch themes when storage is unavailable.
  }
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [overHero, setOverHero] = useState(true);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const hero = document.getElementById('home');
    const sections = navigation.flatMap(([id]) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    let frame = 0;
    function sync() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (hero && header.current) {
          setOverHero(hero.getBoundingClientRect().bottom >= header.current.getBoundingClientRect().bottom);
        }
        const last = sections.filter(section => section.getBoundingClientRect().top <= 145).sort((a,b) => b.offsetTop-a.offsetTop)[0];
        setActive(last?.id ?? 'home');
      });
    }
    sync();
    window.addEventListener('scroll',sync,{passive:true});
    window.addEventListener('resize',sync);
    return () => {cancelAnimationFrame(frame); window.removeEventListener('scroll',sync); window.removeEventListener('resize',sync);};
  }, []);
  return <header ref={header} className="site-header shell" data-over-hero={overHero}>
    <div className="header-inner">
      <a href="#home" className="logo" aria-label="Harsh Koundal home"><span aria-hidden="true">HK<span className="period">.</span></span></a>
      <nav id="portfolio-navigation" aria-label="Main navigation" className={open ? 'nav open' : 'nav'} onKeyDown={e => {if(e.key === 'Escape') setOpen(false);}}>
        {navigation.map(([id,label]) => <a href={`#${id}`} key={id} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button theme-toggle" type="button" onClick={toggleTheme}>
          <span className="theme-action-light"><Sun size={18} aria-hidden="true"/><span className="sr-only">Switch to light mode</span></span>
          <span className="theme-action-dark"><Moon size={18} aria-hidden="true"/><span className="sr-only">Switch to dark mode</span></span>
        </button>
        <a className="button secondary header-resume" href={personal.resume} download="Harsh-Koundal.pdf"><Download size={15}/> Resume</a>
        <button className="icon-button menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="portfolio-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
    </div>
  </header>;
}

export function MotionSetup() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cleanup: (() => void) | undefined;
    let canceled = false;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}]) => {
      if (canceled) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        document.querySelectorAll('.section-heading').forEach(heading => {
          gsap.from(heading,{y:18,opacity:.55,duration:.55,scrollTrigger:{trigger:heading,start:'top 96%',once:true}});
        });
      });
      cleanup = () => context.revert();
    }).catch(() => {});
    return () => {canceled = true; cleanup?.();};
  }, []);
  return null;
}

export function QuoteCarousel() {
  const [index,setIndex] = useState(0);
  return <div className="quote-panel"><span aria-hidden="true" className="quote-mark">“</span><blockquote aria-live="polite">{quotes[index]}</blockquote><div className="quote-controls">{quotes.map((_,i) => <button key={i} aria-label={`Quote ${i+1}`} aria-pressed={i === index} onClick={() => setIndex(i)}/>)}</div></div>;
}

export function Contact() {
  const [copyStatus,setCopyStatus] = useState('');
  const [formStatus,setFormStatus] = useState('');
  async function copy() {
    try {await navigator.clipboard.writeText(personal.email); setCopyStatus('Email copied.');}
    catch {setCopyStatus('Select the email address to copy it.');}
  }
  function draft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.get('name')}`);
    const body = encodeURIComponent(`${form.get('message')}\n\nFrom ${form.get('name')} (${form.get('email')})`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setFormStatus('Send the draft from your email app.');
  }
  return <div className="contact-grid">
    <div>
      <p>I’m always interested in meaningful engineering challenges, interesting products, and opportunities to build reliable software.</p>
      <div className="email-row"><a href={`mailto:${personal.email}`}>{personal.email}</a><button className="icon-button" onClick={copy} aria-label="Copy email address"><Copy size={18}/></button></div>
      <p className="small" role="status">{copyStatus}</p>
      <a className="button secondary" href={`mailto:${personal.email}`}><Mail size={16}/> Email me</a>
      <div className="social-links">{Object.entries(personal.socials).map(([name,url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name} <ArrowUpRight size={13}/></a>)}</div>
    </div>
    <form onSubmit={draft} className="contact-form">
      <label>Your name<input required name="name" autoComplete="name" maxLength={100}/></label>
      <label>Your email<input required name="email" type="email" autoComplete="email" maxLength={254}/></label>
      <label>Message<textarea required name="message" rows={4} maxLength={2500}/></label>
      <button className="button primary" type="submit">Open email draft <ArrowUpRight size={16}/></button>
      <p role="status" className="small">{formStatus || 'Opens a draft in your email app.'}</p>
    </form>
  </div>;
}
