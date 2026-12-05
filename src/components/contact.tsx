'use client';

import Image from 'next/image';
import {useState, type FormEvent} from 'react';
import {ArrowUpRight, Copy, Mail, Send} from 'lucide-react';
import {personal} from '@/data/portfolio';

const profiles = [
  {name:'GitHub', image:'/icons/tech/github.svg', description:'Code and projects'},
  {name:'LinkedIn', image:'/icons/tech/linkedin.svg', description:'Professional profile'},
  {name:'LeetCode', image:'/icons/tech/leetcode.svg', description:'Problem solving'},
  {name:'Codolio', image:'/icons/tech/codolio.png', description:'Coding activity'},
] as const;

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
  return (
    <div className="contact-grid">
      <div className="contact-methods">
        <p className="contact-intro">I’m open to engineering roles and conversations about building reliable software.</p>
        <div className="contact-email">
          <span className="contact-email-icon"><Mail size={20} aria-hidden="true"/></span>
          <div><p className="eyebrow">Email</p><a href={`mailto:${personal.email}`}>{personal.email}</a></div>
          <button className="icon-button" type="button" onClick={copy} aria-label="Copy email address" title="Copy email address"><Copy size={18} aria-hidden="true"/></button>
          {copyStatus && <p className="small contact-copy-status" role="status">{copyStatus}</p>}
        </div>
        <ul className="contact-profiles" aria-label="Online profiles">
          {profiles.map(({name,image,description}) => (
            <li key={name}>
              <a href={personal.socials[name]} target="_blank" rel="noreferrer">
                <span className="contact-profile-icon"><Image src={image} alt="" width={23} height={23}/></span>
                <span className="contact-profile-label"><strong>{name}</strong><span>{description}</span></span>
                <ArrowUpRight className="contact-profile-arrow" size={15} aria-hidden="true"/>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <form onSubmit={draft} className="contact-form" aria-labelledby="contact-form-title">
        <div className="contact-form-heading"><span className="contact-form-icon"><Send size={20} aria-hidden="true"/></span><h3 id="contact-form-title">Write a message</h3></div>
        <div className="contact-form-fields">
          <label>Your name<input required name="name" autoComplete="name" maxLength={100}/></label>
          <label>Your email<input required name="email" type="email" autoComplete="email" maxLength={254}/></label>
        </div>
        <label>Message<textarea required name="message" rows={5} maxLength={2500}/></label>
        <div className="contact-form-actions">
          <button className="button primary" type="submit">Open email draft <ArrowUpRight size={16} aria-hidden="true"/></button>
          <p role="status" className="small">{formStatus || 'Opens a draft in your email app.'}</p>
        </div>
      </form>
    </div>
  );
}
