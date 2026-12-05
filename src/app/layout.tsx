import type {Metadata} from 'next';
import '@fontsource-variable/bricolage-grotesque/standard.css';
import '@fontsource-variable/instrument-sans';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import './globals.css';
import {personal} from '@/data/portfolio';
import {siteUrl} from '@/lib/site-url';

const title = `${personal.name} | ${personal.title}`;
const description = 'Explore the portfolio of Harsh Koundal, a backend-focused software engineer building scalable APIs, multi-tenant systems, and production-ready applications.';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), title, description, alternates:{canonical:'/'},
  openGraph:{type:'website',url:'/',title,description,images:[{url:'/images/workstation.webp',alt:'Harsh Koundal’s digital workstation'}]},
  twitter:{card:'summary_large_image',title,description,images:['/images/workstation.webp']},
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  const json = {'@context':'https://schema.org','@type':'Person',name:personal.name,jobTitle:personal.title,url:siteUrl,sameAs:Object.values(personal.socials),address:{'@type':'PostalAddress',addressRegion:'Himachal Pradesh',addressCountry:'IN'}};
  return <html lang="en" data-theme="light" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html:`try {
      if (localStorage.getItem('portfolio-theme') === 'dark') {
        document.documentElement.dataset.theme = 'dark';
      }
    } catch {}`}}/></head>
    <body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(json).replaceAll('<','\\u003c')}}/>{children}</body>
  </html>;
}
