import {Database, GitBranch, Server, SquareTerminal, Workflow, type LucideIcon} from 'lucide-react';
import {toolbox} from '@/data/portfolio';
import {TechIcon} from './tech-icon';

const workflowIcons = {
  develop: SquareTerminal,
  collaborate: GitBranch,
  model: Database,
  deploy: Server,
};

const toolIcons: Partial<Record<string,LucideIcon>> = {Terminal: SquareTerminal, 'CI/CD': Workflow};

export function EngineeringToolbox() {
  return (
    <ul className="engineering-workflow" aria-label="Engineering workflow">
      {toolbox.map(({id, title, tools, description}) => {
        const Icon = workflowIcons[id];
        return (
          <li className="engineering-workflow-card" key={id} data-stage={id}>
            <div className="engineering-workflow-heading">
              <span className="engineering-stage-icon"><Icon size={24} aria-hidden="true"/></span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </div>
            <ul className="engineering-tools" aria-label={`Tools for ${title.toLowerCase()}`}>
              {tools.map(tool => (
                <li key={tool}>
                  <span className="engineering-tool-icon"><TechIcon name={tool} size={25} fallback={toolIcons[tool]}/></span>
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
