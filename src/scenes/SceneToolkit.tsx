import React, { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolio';

export const SceneToolkit: React.FC = () => {
  const [activeNote, setActiveNote] = useState<{ name: string; note: string } | null>(null);

  return (
    <section
      id="scene-toolkit"
      data-scene-index="4"
      aria-label="Scene 5: The Toolkit"
      className="cinema-scene relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-void px-5 py-24 sm:px-10 md:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="scene-reveal mb-8 flex flex-col justify-between gap-4 border-b border-bone/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-projector">
              ACT III · SCENE 05 · THE TOOLKIT
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-bone sm:text-5xl md:text-6xl">
              Camera Kit &amp; Crew
            </h2>
          </div>

          {/* Live lens/equipment inspection readout */}
          <div
            aria-live="polite"
            className="min-h-[44px] max-w-md rounded border border-bone/12 bg-charcoal/80 px-4 py-2 font-mono text-[11px] text-bone/75"
          >
            {activeNote ? (
              <span>
                <strong className="text-amber-projector">{activeNote.name}:</strong>{' '}
                {activeNote.note}
              </span>
            ) : (
              <span className="text-bone/50">
                Hover or focus any instrument tile to inspect its production role.
              </span>
            )}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <div
              key={group.department}
              className={`scene-reveal rounded-lg border border-bone/12 bg-charcoal/60 p-5 backdrop-blur-sm ${
                groupIdx === SKILL_GROUPS.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="mb-4 flex items-baseline justify-between border-b border-bone/10 pb-2.5">
                <h3 className="font-display text-2xl font-semibold text-bone">
                  {group.department}
                </h3>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-teal-anamorphic">
                  {group.rigRole}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onMouseEnter={() => setActiveNote(item)}
                    onFocus={() => setActiveNote(item)}
                    onMouseLeave={() => setActiveNote(null)}
                    onClick={() => setActiveNote(item)}
                    data-cursor="Spec"
                    title={item.note}
                    className="group relative rounded border border-bone/15 bg-void/80 px-3 py-2 font-mono text-xs text-bone/85 transition duration-200 hover:-translate-y-0.5 hover:border-amber-projector/70 hover:bg-amber-projector/10 hover:text-amber-projector hover:shadow-[0_0_20px_rgba(245,176,65,0.16)]"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
