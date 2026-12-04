import React from 'react';
import { X, ExternalLink, Github, Clock } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { FocusTrapModal } from './FocusTrapModal';
import { ProjectPosterArt } from './ProjectPosterArt';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <FocusTrapModal
      isOpen={Boolean(project)}
      onClose={onClose}
      ariaLabel={project ? `${project.title} project details` : 'Project details'}
      maxWidthClass="max-w-3xl"
    >
      {project && (
        <div className="grid md:grid-cols-[240px_1fr]">
          {/* Poster strip */}
          <div className="relative h-56 overflow-hidden border-b border-bone/10 md:h-auto md:border-b-0 md:border-r">
            <ProjectPosterArt theme={project.posterTheme} title={project.title} />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="inline-block rounded-sm border border-amber-projector/40 bg-void/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-projector">
                {project.reelCode}
              </span>
            </div>
          </div>

          {/* Copy & Actions */}
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-teal-anamorphic">
                  {project.liveUrl ? 'NOW SHOWING · LIVE PRODUCTION' : 'IN POST-PRODUCTION'}
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold leading-tight text-bone sm:text-4xl">
                  {project.title}
                </h2>
                <p className="mt-1 font-display text-lg italic text-bone/75">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                data-cursor="Close"
                className="shrink-0 rounded-full border border-bone/15 p-2 text-bone/75 transition hover:border-amber-projector hover:text-amber-projector"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 border-t border-bone/10 pt-5">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone/50">
                SYNOPSIS
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-bone/85 sm:text-[15px]">
                {project.description}
              </p>
            </div>

            <div className="mt-5">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone/50">
                STARRING STACK
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-bone/15 bg-void/70 px-3 py-1 font-mono text-[11px] text-bone/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-bone/10 pt-5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Launch"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-projector px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-void transition hover:brightness-110"
                >
                  <span>Launch live site</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-projector/40 bg-amber-projector/10 px-4 py-2 font-mono text-xs text-amber-projector">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live demo coming soon</span>
                </div>
              )}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Code"
                  className="inline-flex items-center gap-2 rounded-full border border-bone/25 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-bone transition hover:border-amber-projector hover:text-amber-projector"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-bone/10 px-4 py-2 font-mono text-[11px] text-bone/45">
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Repository link private / pending</span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </FocusTrapModal>
  );
};
