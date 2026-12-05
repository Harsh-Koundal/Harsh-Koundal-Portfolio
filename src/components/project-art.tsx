import {Activity, BookOpen, Code2, Layers3} from 'lucide-react';
import type {Project} from '@/data/portfolio';

const projectIcons = {zenx:Layers3, studyvault:BookOpen, dental:Activity, gitranker:Code2};

export function ProjectArt({project}: {project: Project}) {
  const Icon = projectIcons[project.id as keyof typeof projectIcons] ?? Layers3;
  return (
    <div className={`project-art ${project.color}`} aria-hidden="true">
      <div className="art-window">
        <div className="art-title"><i/><i/><i/><span>{project.name}</span></div>
        <div className="art-body">
          <div className="art-sidebar"><Icon size={24}/><i/><i/><i/><i/></div>
          <div className="art-content"><div className="art-line"/><div className="art-blocks"><i/><i/><i/></div><div className="art-chart">{[25,55,40,71,57,82,65,94,76,100,86,97].map((bar,index) => <i key={index} style={{height:`${bar}%`}}/>)}</div></div>
        </div>
      </div>
      <span className="art-caption mono">Concept illustration</span>
    </div>
  );
}

