import React from 'react';
import { Award, Eye } from 'lucide-react';
import { CERTIFICATES } from '../data/certificates';

interface SceneCertificatesProps {
  onOpenCertificate: (index: number) => void;
  onPlayClick: () => void;
}

const LaurelWreath: React.FC<{ featured?: boolean }> = ({ featured }) => (
  <svg
    viewBox="0 0 120 72"
    aria-hidden="true"
    className={`h-11 w-20 shrink-0 ${featured ? 'text-amber-projector' : 'text-bone/55 group-hover:text-amber-projector'} transition-colors duration-300`}
    fill="none"
  >
    {/* Left wreath branch */}
    <path
      d="M52 62 C30 56, 18 38, 22 14"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <ellipse cx="26" cy="46" rx="5" ry="2.6" transform="rotate(-35 26 46)" fill="currentColor" fillOpacity="0.65" />
    <ellipse cx="20" cy="34" rx="5" ry="2.6" transform="rotate(-15 20 34)" fill="currentColor" fillOpacity="0.7" />
    <ellipse cx="20" cy="21" rx="4.5" ry="2.4" transform="rotate(10 20 21)" fill="currentColor" fillOpacity="0.75" />
    <ellipse cx="36" cy="55" rx="5" ry="2.6" transform="rotate(-55 36 55)" fill="currentColor" fillOpacity="0.55" />

    {/* Right wreath branch */}
    <path
      d="M68 62 C90 56, 102 38, 98 14"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <ellipse cx="94" cy="46" rx="5" ry="2.6" transform="rotate(35 94 46)" fill="currentColor" fillOpacity="0.65" />
    <ellipse cx="100" cy="34" rx="5" ry="2.6" transform="rotate(15 100 34)" fill="currentColor" fillOpacity="0.7" />
    <ellipse cx="100" cy="21" rx="4.5" ry="2.4" transform="rotate(-10 100 21)" fill="currentColor" fillOpacity="0.75" />
    <ellipse cx="84" cy="55" rx="5" ry="2.6" transform="rotate(55 84 55)" fill="currentColor" fillOpacity="0.55" />
  </svg>
);

export const SceneCertificates: React.FC<SceneCertificatesProps> = ({
  onOpenCertificate,
  onPlayClick,
}) => {
  const featuredCert = CERTIFICATES[0];
  const otherCerts = CERTIFICATES.slice(1);

  return (
    <section
      id="scene-certificates"
      data-scene-index="3"
      aria-label="Scene 4: Official Selections"
      className="cinema-scene relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-charcoal/45 px-5 py-24 sm:px-10 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-projector/[0.06] blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="scene-reveal mb-10 flex flex-col justify-between gap-4 border-b border-bone/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-projector">
              ACT II · SCENE 04 · OFFICIAL SELECTIONS
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-bone sm:text-5xl md:text-6xl">
              Festival Laurels &amp; Credentials
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-bone/65 sm:text-sm">
            Select any plaque to open the credential lightbox. Navigate with arrow keys or inspect
            in a new tab.
          </p>
        </div>

        {/* Featured Plaque: Oracle Certified Professional Java SE 17 Developer */}
        {featuredCert && (
          <div className="scene-reveal mb-6">
            <button
              type="button"
              onClick={() => {
                onPlayClick();
                onOpenCertificate(0);
              }}
              data-cursor="Inspect"
              className="gold-shine group relative flex w-full flex-col items-start justify-between gap-6 overflow-hidden rounded-lg border border-amber-projector/55 bg-gradient-to-br from-charcoal via-void to-charcoal p-6 text-left shadow-[0_0_50px_rgba(245,176,65,0.12)] transition hover:border-amber-projector sm:flex-row sm:items-center sm:p-9"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <LaurelWreath featured />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-projector/50 bg-amber-projector/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-projector">
                      <Award className="h-3 w-3" aria-hidden="true" />
                      <span>{featuredCert.selectionTag}</span>
                    </span>
                    <span className="font-mono text-xs text-bone/60">
                      {featuredCert.issuer} · {featuredCert.year}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl font-semibold text-bone transition-colors group-hover:text-amber-projector sm:text-4xl">
                    {featuredCert.title}
                  </h3>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-amber-projector/45 bg-void/75 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-projector transition group-hover:bg-amber-projector group-hover:text-void">
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View certificate</span>
              </span>
            </button>
          </div>
        )}

        {/* Supporting Official Selections (NPTEL) */}
        <div className="grid gap-4 md:grid-cols-3">
          {otherCerts.map((cert, idx) => {
            const realIndex = idx + 1;
            return (
              <div key={cert.id} className="scene-reveal flex">
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    onOpenCertificate(realIndex);
                  }}
                  data-cursor="View"
                  className="group relative flex w-full flex-col justify-between overflow-hidden rounded-lg border border-bone/12 bg-void/85 p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-amber-projector/55 hover:shadow-[0_10px_36px_rgba(245,176,65,0.1)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <LaurelWreath />
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal-anamorphic">
                        {cert.issuer} · {cert.year}
                      </span>
                    </div>
                    <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.22em] text-bone/45">
                      {cert.selectionTag}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-medium leading-snug text-bone transition-colors group-hover:text-amber-projector sm:text-2xl">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-bone/10 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/60 group-hover:text-amber-projector">
                    <span>Open lightbox</span>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
