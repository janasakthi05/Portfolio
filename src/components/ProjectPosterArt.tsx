import React from 'react';
import type { PosterTheme } from '../data/projects';

interface ProjectPosterArtProps {
  theme: PosterTheme;
  title: string;
}

export const ProjectPosterArt: React.FC<ProjectPosterArtProps> = ({ theme, title }) => {
  return (
    <div
      aria-label={`${title} abstract poster artwork`}
      className="relative h-full w-full overflow-hidden bg-void"
    >
      {theme === 'amber-neural' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 30% 25%, rgba(245,176,65,0.28), transparent 56%), radial-gradient(circle at 80% 78%, rgba(45,212,191,0.12), transparent 55%)',
            }}
          />
          <svg
            viewBox="0 0 360 460"
            className="h-full w-full opacity-90"
            preserveAspectRatio="xMidYMid slice"
          >
            <g stroke="#F5B041" strokeOpacity="0.35" fill="none">
              <circle cx="180" cy="195" r="118" strokeDasharray="4 6" />
              <circle cx="180" cy="195" r="82" strokeOpacity="0.55" />
              <circle cx="180" cy="195" r="46" stroke="#2DD4BF" strokeOpacity="0.5" />
              <path d="M40 195 H320 M180 45 V345" strokeOpacity="0.2" />
              <path d="M90 110 L270 280 M270 110 L90 280" strokeOpacity="0.16" />
            </g>
            {/* Tamil / English typographic reticle echoes */}
            <text
              x="180"
              y="212"
              textAnchor="middle"
              fill="#F2EEE6"
              fillOpacity="0.18"
              fontFamily="Georgia, serif"
              fontSize="74"
            >
              அ / A
            </text>
            <circle cx="180" cy="195" r="5" fill="#F5B041" />
            <circle cx="262" cy="195" r="3" fill="#2DD4BF" />
            <circle cx="122" cy="137" r="2.5" fill="#F5B041" />
          </svg>
        </>
      )}

      {theme === 'teal-diagnostic' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 65% 30%, rgba(45,212,191,0.26), transparent 58%), radial-gradient(circle at 25% 80%, rgba(245,176,65,0.15), transparent 50%)',
            }}
          />
          <svg
            viewBox="0 0 360 460"
            className="h-full w-full opacity-90"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="tealBeam" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#F5B041" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            <g stroke="#2DD4BF" strokeOpacity="0.22" fill="none">
              <rect x="52" y="68" width="256" height="256" rx="128" />
              <rect x="86" y="102" width="188" height="188" rx="94" strokeOpacity="0.38" />
              <line x1="36" y1="196" x2="324" y2="196" strokeOpacity="0.25" />
            </g>
            {/* Precision diagnostic waveform */}
            <path
              d="M36 210 L108 210 L128 175 L150 245 L176 135 L198 258 L220 185 L238 210 L324 210"
              fill="none"
              stroke="url(#tealBeam)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="176" cy="135" r="4" fill="#F5B041" />
          </svg>
        </>
      )}

      {theme === 'crimson-gate' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 35%, rgba(245,176,65,0.2), transparent 55%), radial-gradient(circle at 25% 75%, rgba(229,72,77,0.16), transparent 52%)',
            }}
          />
          <svg
            viewBox="0 0 360 460"
            className="h-full w-full opacity-90"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Architectural QR / security gate lattice */}
            <g stroke="#F2EEE6" strokeOpacity="0.18" fill="none">
              <rect x="75" y="76" width="210" height="210" rx="8" />
              <rect x="95" y="96" width="52" height="52" stroke="#F5B041" strokeOpacity="0.7" />
              <rect x="213" y="96" width="52" height="52" stroke="#F5B041" strokeOpacity="0.7" />
              <rect x="95" y="214" width="52" height="52" stroke="#F5B041" strokeOpacity="0.7" />
              <rect x="165" y="166" width="30" height="30" stroke="#2DD4BF" strokeOpacity="0.65" />
            </g>
            <line
              x1="60"
              y1="181"
              x2="300"
              y2="181"
              stroke="#E5484D"
              strokeOpacity="0.75"
              strokeWidth="1.5"
            />
            <rect x="112" y="113" width="18" height="18" fill="#F5B041" fillOpacity="0.6" />
            <rect x="230" y="113" width="18" height="18" fill="#F5B041" fillOpacity="0.6" />
            <rect x="112" y="231" width="18" height="18" fill="#F5B041" fillOpacity="0.6" />
          </svg>
        </>
      )}

      {theme === 'signal-pulse' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 28% 32%, rgba(245,176,65,0.22), transparent 54%), radial-gradient(circle at 75% 68%, rgba(45,212,191,0.22), transparent 54%)',
            }}
          />
          <svg
            viewBox="0 0 360 460"
            className="h-full w-full opacity-90"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Two anonymous silhouettes / concentric resonance */}
            <g fill="none">
              <circle cx="135" cy="180" r="68" stroke="#F5B041" strokeOpacity="0.45" />
              <circle cx="135" cy="180" r="36" stroke="#F5B041" strokeOpacity="0.7" />
              <circle cx="225" cy="215" r="68" stroke="#2DD4BF" strokeOpacity="0.45" />
              <circle cx="225" cy="215" r="36" stroke="#2DD4BF" strokeOpacity="0.7" />
              <path
                d="M135 180 Q180 140 225 215"
                stroke="#F2EEE6"
                strokeOpacity="0.5"
                strokeDasharray="3 5"
              />
            </g>
            <circle cx="135" cy="180" r="5" fill="#F5B041" />
            <circle cx="225" cy="215" r="5" fill="#2DD4BF" />
          </svg>
        </>
      )}

      {/* Subtle poster bottom vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent"
      />
    </div>
  );
};
