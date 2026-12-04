import React, { useState } from 'react';
import { ArrowUpRight, Info, Clock } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectPosterArt } from '../components/ProjectPosterArt';

interface SceneProjectsProps {
  onSelectProjectDetails: (project: ProjectItem) => void;
  onPlayClick: () => void;
  reducedMotion: boolean;
  isMobile: boolean;
}

interface PosterCardProps {
  project: ProjectItem;
  onSelectDetails: (project: ProjectItem) => void;
  onPlayClick: () => void;
  reducedMotion: boolean;
  isMobile: boolean;
}

const ProjectPosterCard: React.FC<PosterCardProps> = ({
  project,
  onSelectDetails,
  onPlayClick,
  reducedMotion,
  isMobile,
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, lx: 50, ly: 30 });
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || isMobile || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 10,
      lx: px * 100,
      ly: py * 100,
    });
  };

  const resetTilt = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, lx: 50, ly: 30 });
  };

  return (
    <article
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={
        reducedMotion || isMobile
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: hovered
                ? 'transform 0.09s linear'
                : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className="scene-reveal group relative flex flex-col overflow-hidden rounded-md border border-bone/15 bg-charcoal shadow-2xl transition-colors hover:border-amber-projector/55"
    >
      {/* Dynamic light sweep overlay on hover */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle 220px at ${tilt.lx}% ${tilt.ly}%, rgba(245,176,65,0.18), transparent 72%)`,
          }}
          className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Primary clickable poster surface -> opens live site in new tab if liveUrl exists, otherwise opens Details modal */}
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onPlayClick}
          data-cursor="Launch"
          aria-label={`Open live site for ${project.title} in a new tab`}
          className="relative block flex-1 text-left focus-visible:outline-none"
        >
          <PosterInner project={project} hovered={hovered} reducedMotion={reducedMotion} />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => {
            onPlayClick();
            onSelectDetails(project);
          }}
          data-cursor="Preview"
          aria-label={`View details for ${project.title} (live demo coming soon)`}
          className="relative block w-full flex-1 text-left focus-visible:outline-none"
        >
          <PosterInner project={project} hovered={hovered} reducedMotion={reducedMotion} />
        </button>
      )}

      {/* Bottom Billing Bar + Dedicated Details Button */}
      <div className="relative z-30 flex items-center justify-between gap-2 border-t border-bone/10 bg-void/90 px-4 py-3">
        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em]">
          {project.liveUrl ? (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-teal-anamorphic" aria-hidden="true" />
              <span className="text-bone/75">Click poster to launch</span>
              <ArrowUpRight className="h-3 w-3 text-amber-projector" aria-hidden="true" />
            </>
          ) : (
            <>
              <Clock className="h-3 w-3 text-amber-projector/80" aria-hidden="true" />
              <span className="text-bone/65">Live demo coming soon</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPlayClick();
            onSelectDetails(project);
          }}
          data-cursor="Details"
          className="inline-flex items-center gap-1 rounded-full border border-bone/20 bg-charcoal px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/85 transition hover:border-amber-projector hover:text-amber-projector"
        >
          <Info className="h-3 w-3" aria-hidden="true" />
          <span>Details</span>
        </button>
      </div>
    </article>
  );
};

const PosterInner: React.FC<{
  project: ProjectItem;
  hovered: boolean;
  reducedMotion: boolean;
}> = ({ project, hovered, reducedMotion }) => {
  return (
    <div className="relative flex h-full min-h-[390px] flex-col justify-between sm:min-h-[430px]">
      {/* Generative Poster Artwork */}
      <div className="absolute inset-0">
        <ProjectPosterArt theme={project.posterTheme} title={project.title} />
      </div>

      {/* Top Reel & Now Showing Badge */}
      <div className="relative z-10 flex items-center justify-between p-4">
        <span className="rounded-sm border border-bone/15 bg-void/75 px-2 py-0.5 font-mono text-[10px] tracking-[0.2em] text-bone/75 backdrop-blur-sm">
          {project.reelCode}
        </span>

        <span
          className={`rounded-full px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] backdrop-blur-sm ${
            project.liveUrl
              ? 'border border-amber-projector/50 bg-amber-projector/15 text-amber-projector'
              : 'border border-bone/20 bg-void/80 text-bone/65'
          }`}
        >
          {project.liveUrl ? 'Now showing' : 'Post-production'}
        </span>
      </div>

      {/* Bottom Title + Trailer Reveal + Starring Chips */}
      <div className="relative z-10 mt-auto p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-teal-anamorphic/90">
          {project.tagline}
        </p>
        <h3 className="mt-1.5 font-display text-2xl font-semibold leading-tight text-bone transition-colors group-hover:text-amber-projector sm:text-[1.7rem]">
          {project.title}
        </h3>

        {/* Trailer-style reveal on hover (always readable on mobile/reduced motion) */}
        <p
          className={`mt-2.5 line-clamp-3 text-xs leading-relaxed text-bone/75 transition-all duration-300 ${
            reducedMotion
              ? 'opacity-90'
              : hovered
                ? 'translate-y-0 opacity-95'
                : 'md:translate-y-1 md:opacity-70'
          }`}
        >
          {project.description}
        </p>

        {/* Stack as "Starring" chips */}
        <div className="mt-4">
          <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.24em] text-bone/45">
            STARRING
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-bone/15 bg-void/75 px-2 py-0.5 font-mono text-[10px] text-bone/85"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const SceneProjects: React.FC<SceneProjectsProps> = ({
  onSelectProjectDetails,
  onPlayClick,
  reducedMotion,
  isMobile,
}) => {
  return (
    <section
      id="scene-projects"
      data-scene-index="2"
      aria-label="Scene 3: Featured Presentations"
      className="cinema-scene relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-void px-5 py-24 sm:px-10 md:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="scene-reveal mb-10 flex flex-col justify-between gap-4 border-b border-bone/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-projector">
              ACT II · SCENE 03 · FEATURED PRESENTATIONS
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-bone sm:text-5xl md:text-6xl">
              Now Showing
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-bone/65 sm:text-sm">
            Four production stories spanning dual-language AR screening, diagnostic healthcare,
            campus workflows, and real-time mentorship. Click any poster to launch.
          </p>
        </div>

        {/* Theatrical poster showcase */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PROJECTS.map((project) => (
            <ProjectPosterCard
              key={project.id}
              project={project}
              onSelectDetails={onSelectProjectDetails}
              onPlayClick={onPlayClick}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
