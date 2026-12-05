'use client';

import {useEffect, useRef, useState} from 'react';
import {Download, Menu, Moon, Sun, X} from 'lucide-react';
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
