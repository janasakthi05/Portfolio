import React from 'react';
import { Sparkles } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';

export const SceneAchievements: React.FC = () => {
  return (
    <section
      id="scene-achievements"
      data-scene-index="6"
      aria-label="Scene 7: Critical Reception"
      className="cinema-scene relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-void px-5 py-24 sm:px-10 md:py-28"
    >
      <div
        aria-hidden="true"
        className="anamorphic-streak pointer-events-none absolute left-1/2 top-1/2 h-px w-[min(90vw,1000px)] -translate-x-1/2 opacity-30"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="scene-reveal mb-10 flex flex-col justify-between gap-4 border-b border-bone/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-projector">
              ACT IV · SCENE 07 · CRITICAL RECEPTION
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-bone sm:text-5xl md:text-6xl">
              Dispatches &amp; Honors
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-bone/65 sm:text-sm">
            Verified technical paper presentations and campus leadership roles.
          </p>
        </div>

        {/* Editorial Review Quote Style Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => (
            <article
              key={item.id}
              className="scene-reveal group relative flex flex-col justify-between rounded-lg border border-bone/12 bg-charcoal/70 p-6 transition-colors duration-200 hover:border-amber-projector/45 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em]">
                  <span className="text-amber-projector">{item.source}</span>
                  <span className="text-teal-anamorphic">{item.year}</span>
                </div>

                <blockquote className="mt-4 font-display text-2xl font-medium leading-snug text-bone sm:text-[1.8rem]">
                  &ldquo;{item.headline}&rdquo;
                </blockquote>

                <p className="mt-3 text-xs leading-relaxed text-bone/65 sm:text-sm">
                  {item.context}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-bone/10 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/45">
                <span>DISPATCH 0{idx + 1}</span>
                <Sparkles
                  className="h-3.5 w-3.5 text-amber-projector/70 transition group-hover:text-amber-projector"
                  aria-hidden="true"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
