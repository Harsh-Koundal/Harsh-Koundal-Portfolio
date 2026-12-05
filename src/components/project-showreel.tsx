import Image from 'next/image';
import {ArrowUpRight, Pause, Play} from 'lucide-react';
import {projects} from '@/data/portfolio';
import {ProjectArt} from './project-art';

const slides = projects.flatMap(project => (project.screenshots?.length ? project.screenshots : [null])
  .map(src => ({project, src})));

export function ProjectShowreel() {
  if (!slides.length) return null;

  // Each repeating group must be wide enough to cover the whole stage.
  const group = Array.from({length: Math.max(6, slides.length)}, (_, index) => slides[index % slides.length]);
  return (
    <section id="showreel" className="project-showreel" aria-label="Project showreel">
      <div className="showreel-stage" aria-hidden="true">
        <div className="showreel-wall">
          {[0, 1, 2].map(row => (
            <div className="showreel-row" key={row}>
              <div className="showreel-track">
                {[0, 1].map(copy => (
                  <div className="showreel-group" key={copy}>
                    {group.map((_, index) => {
                      const {project, src} = group[(index + row) % group.length];
                      return (
                        <div className="showreel-frame" key={index}>
                          <div className="showreel-frame-bar"><i/><i/><i/><span>{project.name}</span></div>
                          <div className="showreel-frame-image">
                            {src ? <Image src={src} alt="" fill sizes="(max-width: 760px) 176px, (max-width: 1500px) 23vw, 340px"/> : <ProjectArt project={project}/>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
