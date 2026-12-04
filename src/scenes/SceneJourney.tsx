import React from 'react';
import { JOURNEY_FRAMES } from '../data/portfolio';
import { CountUpNumber } from '../components/CountUpNumber';

interface SceneJourneyProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

export const SceneJourney: React.FC<SceneJourneyProps> = ({ reducedMotion, isMobile }) => {
  const isHorizontal = !isMobile && !reducedMotion;

  return (
    <section
      id="scene-journey"
      data-scene-index="5"
      aria-label="Scene 6: Behind the Scenes"
      className="cinema-scene relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-charcoal/50 py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-10">
        <div className="scene-reveal mb-8 flex flex-col justify-between gap-4 border-b border-bone/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-projector">
              ACT III · SCENE 06 · BEHIND THE SCENES
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-bone sm:text-5xl md:text-6xl">
              Production Timeline
            </h2>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/55">
            {isHorizontal ? '35MM HORIZONTAL REEL · SCROLL TO ADVANCE' : '35MM PRODUCTION REEL'}
          </p>
        </div>
      </div>

      {/* Film Strip Container */}
      <div className="relative w-full overflow-hidden">
        {/* Top 35mm Sprocket Strip */}
        <div
          aria-hidden="true"
          className="film-sprockets mb-4 h-3 w-full border-y border-bone/10 opacity-75"
        />

        {/* Track: horizontally scrubbed by GSAP on desktop, vertical stack on mobile/reduced-motion */}
        <div
          id="journey-film-track"
          className={
            isHorizontal
              ? 'flex w-max items-stretch gap-8 px-10 lg:px-20'
              : 'mx-auto grid w-full max-w-6xl gap-5 px-5 sm:px-10 md:grid-cols-2'
          }
        >
          {JOURNEY_FRAMES.map((frame) => (
            <article
              key={frame.frameNumber}
              className={`scene-reveal relative flex flex-col justify-between rounded-md border border-bone/15 bg-void/90 p-6 shadow-xl ${
                isHorizontal ? 'w-[340px] shrink-0 lg:w-[410px]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
                  <span className="text-amber-projector">{frame.frameNumber}</span>
                  <span className="text-teal-anamorphic">{frame.era}</span>
                </div>

                <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.25em] text-bone/45">
                  {frame.category}
                </p>

                <h3 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-bone sm:text-[1.75rem]">
                  {frame.title}
                </h3>

                <p className="mt-1 font-mono text-xs text-bone/70">{frame.place}</p>

                <p className="mt-4 text-sm leading-relaxed text-bone/75">{frame.detail}</p>
              </div>

              {frame.metric && (
                <div className="mt-6 flex items-baseline justify-between border-t border-bone/10 pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
                    {frame.metric.label}
                  </span>
                  <span className="font-display text-3xl font-semibold text-amber-projector">
                    <CountUpNumber
                      value={frame.metric.value}
                      decimals={frame.metric.decimals}
                      suffix={frame.metric.suffix}
                      reducedMotion={reducedMotion}
                    />
                  </span>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Bottom 35mm Sprocket Strip */}
        <div
          aria-hidden="true"
          className="film-sprockets mt-4 h-3 w-full border-y border-bone/10 opacity-75"
        />
      </div>
    </section>
  );
};
