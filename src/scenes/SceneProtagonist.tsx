import React, { useState } from 'react';
import { ABOUT_CONTENT } from '../data/portfolio';

interface SceneProtagonistProps {
  reducedMotion: boolean;
}

export const SceneProtagonist: React.FC<SceneProtagonistProps> = ({ reducedMotion }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="scene-protagonist"
      data-scene-index="1"
      aria-label="Scene 2: The Protagonist"
      className="cinema-scene relative flex min-h-screen w-full items-center overflow-hidden bg-charcoal/55 px-5 py-24 sm:px-10 md:py-28"
    >
      {/* Subtle amber & teal architectural washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-amber-projector/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-teal-anamorphic/[0.06] blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
        {/* Cinematic Portrait Frame */}
        <div className="scene-reveal mx-auto w-full max-w-sm lg:max-w-md">
          <div className="relative overflow-hidden rounded-sm border border-bone/15 bg-void p-2.5 shadow-2xl">
            {/* Rim lighting overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  'linear-gradient(125deg, rgba(245,176,65,0.2) 0%, transparent 38%, transparent 65%, rgba(45,212,191,0.16) 100%)',
              }}
            />

            {/* Viewfinder corner reticles */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-4 z-20 h-4 w-4 border-l border-t border-amber-projector/75"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-4 z-20 h-4 w-4 border-r border-t border-amber-projector/75"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-4 z-20 h-4 w-4 border-b border-l border-amber-projector/75"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 right-4 z-20 h-4 w-4 border-b border-r border-amber-projector/75"
            />

            <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal">
              {!imgError ? (
                <img
                  src={ABOUT_CONTENT.portraitPath}
                  alt="Portrait of Janasakthi P"
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className={`h-full w-full object-cover object-top contrast-[1.06] saturate-[0.92] ${
                    reducedMotion ? '' : 'transition-transform duration-700 hover:scale-[1.03]'
                  }`}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-void p-6 text-center">
                  <span className="font-display text-5xl text-amber-projector/80">JP</span>
                  <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/50">
                    Add portrait at /public/photo.jpg
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-void via-void/40 to-transparent"
              />
              <div className="absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-bone/75">
                <span>LEAD · JANASAKTHI P</span>
                <span className="text-amber-projector">35MM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Narrative & Cast Sheet */}
        <div className="scene-reveal space-y-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-projector">
              ACT I · SCENE 02 · THE PROTAGONIST
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-[1.05] text-bone sm:text-5xl md:text-6xl">
              Crafted between logic &amp; human touch.
            </h2>
          </div>

          <p className="font-display text-xl italic leading-relaxed text-amber-projector/90 sm:text-2xl">
            &ldquo;{ABOUT_CONTENT.greeting}&rdquo;
          </p>

          <p className="text-sm leading-relaxed text-bone/80 sm:text-base">
            {ABOUT_CONTENT.narrative}
          </p>

          {/* Cast Sheet Table */}
          <div className="rounded-md border border-bone/12 bg-void/75 p-5">
            <div className="mb-3 flex items-center justify-between border-b border-bone/10 pb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-bone/55">
                OFFICIAL CAST SHEET
              </span>
              <span className="font-mono text-[10px] text-teal-anamorphic">CALL SHEET · 02</span>
            </div>
            <dl className="divide-y divide-bone/10">
              {ABOUT_CONTENT.castSheet.map((row) => (
                <div
                  key={row.role}
                  className="grid gap-1 py-2.5 sm:grid-cols-[135px_1fr] sm:items-baseline sm:gap-4"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
                    {row.role}
                  </dt>
                  <dd className="text-sm font-medium text-bone/90">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
