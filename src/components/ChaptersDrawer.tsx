import React from 'react';
import { X, RotateCcw, Play } from 'lucide-react';
import { SCENES } from '../data/portfolio';
import { FocusTrapModal } from './FocusTrapModal';

interface ChaptersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeSceneIndex: number;
  onSelectScene: (sceneId: string) => void;
  onReplayIntro: () => void;
}

export const ChaptersDrawer: React.FC<ChaptersDrawerProps> = ({
  isOpen,
  onClose,
  activeSceneIndex,
  onSelectScene,
  onReplayIntro,
}) => {
  return (
    <FocusTrapModal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel="Film chapters index"
      maxWidthClass="max-w-2xl"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between border-b border-bone/10 pb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-amber-projector">
              DIRECTOR&apos;S CUT · SCENE INDEX
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-bone sm:text-4xl">
              Chapters
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chapters menu"
            data-cursor="Close"
            className="rounded-full border border-bone/15 p-2 text-bone/75 transition hover:border-amber-projector hover:text-amber-projector"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Portfolio scenes" className="mt-5 grid gap-2 sm:grid-cols-2">
          {SCENES.map((scene, index) => {
            const isActive = index === activeSceneIndex;
            return (
              <button
                key={scene.id}
                type="button"
                data-cursor="Play"
                onClick={() => {
                  onClose();
                  onSelectScene(scene.id);
                }}
                className={`group flex items-center justify-between rounded-md border px-4 py-3 text-left transition ${
                  isActive
                    ? 'border-amber-projector/60 bg-amber-projector/10'
                    : 'border-bone/10 bg-void/60 hover:border-amber-projector/40 hover:bg-void'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/55">
                    <span className={isActive ? 'text-amber-projector' : ''}>
                      SCENE {scene.number}
                    </span>
                    <span>·</span>
                    <span>{scene.act}</span>
                  </div>
                  <div className="mt-1 font-display text-xl font-medium text-bone group-hover:text-amber-projector">
                    {scene.title}
                  </div>
                  <div className="font-mono text-[10px] text-bone/45">{scene.timecodeStart}</div>
                </div>
                <Play
                  className={`h-3.5 w-3.5 shrink-0 transition ${
                    isActive
                      ? 'text-amber-projector'
                      : 'text-bone/25 group-hover:translate-x-0.5 group-hover:text-amber-projector'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-bone/10 pt-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onReplayIntro();
            }}
            data-cursor="Replay"
            className="inline-flex items-center gap-2 rounded-full border border-bone/20 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/80 transition hover:border-amber-projector hover:text-amber-projector"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Replay opening sequence</span>
          </button>

          <p className="font-mono text-[10px] tracking-[0.16em] text-bone/45">
            TIP: TYPE <span className="text-amber-projector">&quot;ACTION&quot;</span> ANYWHERE
          </p>
        </div>
      </div>
    </FocusTrapModal>
  );
};
