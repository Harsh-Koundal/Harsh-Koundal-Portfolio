'use client';

import {useState} from 'react';
import {Braces, Cloud, Database, FlaskConical, Layers3, PanelsTopLeft, Server} from 'lucide-react';
import {skills} from '@/data/portfolio';
import {TechIcon} from './tech-icon';

const coreStack = [
  ['MongoDB', 'Document database'],
  ['Express', 'API framework'],
  ['React', 'User interfaces'],
  ['Node.js', 'Server runtime'],
  ['Docker', 'Containers'],
  ['PostgreSQL', 'Relational database'],
  ['Redis', 'Caching'],
] as const;

const categories = {
  Languages: Braces,
  Backend: Server,
  Databases: Database,
  Frontend: PanelsTopLeft,
  DevOps: Cloud,
  Testing: FlaskConical,
  Fundamentals: Layers3,
};

export function TechnologyStack() {
  const [selected, setSelected] = useState<keyof typeof skills>('Backend');
  const CategoryIcon = categories[selected];

  return (
    <div className="technology-stack">
      <div className="technology-core">
        <h3>Core stack</h3>
        <ul className="technology-core-grid" aria-label="Core technologies">
          {coreStack.map(([name, role]) => (
            <li key={name}>
              <span className="technology-icon"><TechIcon name={name} size={34}/></span>
              <strong>{name}</strong>
              <span className="technology-role">{role}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="technology-catalog">
        <div className="technology-filters" role="group" aria-label="Technology categories">
          {(Object.keys(categories) as (keyof typeof categories)[]).map(category => {
            const Icon = categories[category];
            return <button key={category} type="button" aria-pressed={selected === category} aria-controls="technology-category" onClick={() => setSelected(category)}><Icon size={16} aria-hidden="true"/>{category}</button>;
          })}
        </div>
        <div className="technology-category" id="technology-category" aria-live="polite">
          <h3>{selected}</h3>
          <ul className="technology-skill-grid">
            {skills[selected].map(skill => (
              <li key={skill}>
                <span className="technology-icon"><TechIcon name={skill} fallback={CategoryIcon}/></span>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
