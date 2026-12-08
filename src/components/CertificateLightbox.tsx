import React, { useEffect, useState } from 'react';
import {
  X,
  ExternalLink,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  FileWarning,
} from 'lucide-react';
import type { CertificateItem } from '../data/certificates';
import { FocusTrapModal } from './FocusTrapModal';

interface CertificateLightboxProps {
  certificates: CertificateItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

type FileStatus = 'checking' | 'ready' | 'missing';

export const CertificateLightbox: React.FC<CertificateLightboxProps> = ({
  certificates,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const cert = activeIndex !== null ? certificates[activeIndex] : null;
  const [fileStatus, setFileStatus] = useState<FileStatus>('checking');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const isImage = cert ? /\.(png|jpe?g|webp|gif|svg)$/i.test(cert.file) : false;

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [activeIndex]);

  // Verify the file exists and is not an SPA index.html fallback
  useEffect(() => {
    if (!cert) return;
    let cancelled = false;
    const controller = new AbortController();
    setFileStatus('checking');

    fetch(cert.file, { method: 'GET', signal: controller.signal })
      .then((res) => {
        if (cancelled) return;
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        const looksValid =
          res.ok && !ct.includes('text/html') && (ct.includes('pdf') || ct.includes('image/'));
        setFileStatus(looksValid ? 'ready' : 'missing');
      })
      .catch(() => {
        if (!cancelled) setFileStatus('missing');
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [cert]);

  // Arrow keys for previous / next certificate
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % certificates.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + certificates.length) % certificates.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, certificates.length, onChangeIndex]);

  return (
    <FocusTrapModal
      isOpen={Boolean(cert)}
      onClose={onClose}
      ariaLabel={cert ? `${cert.title} certificate viewer` : 'Certificate viewer'}
      maxWidthClass="max-w-5xl"
    >
      {cert && activeIndex !== null && (
        <div className="flex flex-col">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bone/10 px-5 py-4 sm:px-7">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-amber-projector">
                {cert.issuer} · {cert.year} · ({activeIndex + 1}/{certificates.length})
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold text-bone sm:text-2xl">
                {cert.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {fileStatus === 'ready' && (
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Open"
                  className="inline-flex items-center gap-1.5 rounded-full border border-bone/20 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-bone transition hover:border-amber-projector hover:text-amber-projector"
                >
                  <span>Open in new tab</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Verify"
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-projector px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-void transition hover:brightness-110"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Verify</span>
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate lightbox"
                data-cursor="Close"
                className="rounded-full border border-bone/20 p-2 text-bone/80 transition hover:border-amber-projector hover:text-amber-projector"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Viewer Stage */}
          <div className="relative flex min-h-[55vh] max-h-[68vh] items-center justify-center overflow-hidden bg-void p-4">
            {fileStatus === 'checking' && (
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-bone/60">
                Loading projection reel…
              </p>
            )}

            {fileStatus === 'missing' && (
              <div className="max-w-md rounded-lg border border-amber-projector/25 bg-charcoal/90 p-7 text-center">
                <FileWarning
                  className="mx-auto h-10 w-10 text-amber-projector/80"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-2xl font-medium text-bone">
                  Certificate file not added yet
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bone/70">
                  To display this credential here, place the file at{' '}
                  <code className="rounded bg-void px-1.5 py-0.5 font-mono text-xs text-amber-projector">
                    public/certificates/{cert.file.split('/').pop()}
                  </code>
                  .
                </p>
              </div>
            )}

            {fileStatus === 'ready' && !isImage && (
              <div className="flex h-[62vh] w-full flex-col gap-2">
                <iframe
                  title={cert.title}
                  src={`${cert.file}#view=FitH`}
                  className="h-full w-full rounded border border-bone/10 bg-charcoal"
                />
                <p className="text-center font-mono text-[10px] text-bone/50">
                  If the embedded PDF does not render in your browser, use{' '}
                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-projector underline"
                  >
                    Open in new tab
                  </a>
                  .
                </p>
              </div>
            )}

            {fileStatus === 'ready' && isImage && (
              <div className="relative flex h-[60vh] w-full flex-col items-center justify-center overflow-hidden">
                <div
                  onPointerDown={(e) => {
                    if (zoom <= 1) return;
                    setDragging(true);
                    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
                  }}
                  onPointerMove={(e) => {
                    if (!dragging) return;
                    setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
                  }}
                  onPointerUp={() => setDragging(false)}
                  onPointerLeave={() => setDragging(false)}
                  className={`flex h-full w-full items-center justify-center overflow-hidden ${
                    zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''
                  }`}
                >
                  <img
                    src={cert.file}
                    alt={`${cert.title} issued by ${cert.issuer}`}
                    draggable={false}
                    style={{
                      transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                    }}
                    className="max-h-full max-w-full object-contain transition-transform duration-150"
                  />
                </div>

                {/* Image zoom controls */}
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-bone/15 bg-charcoal/90 px-3 py-1 backdrop-blur-md">
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() => setZoom((z) => Math.max(1, +(z - 0.35).toFixed(2)))}
                    className="p-1 text-bone/80 hover:text-amber-projector"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="px-2 font-mono text-[11px] text-bone/75">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() => setZoom((z) => Math.min(3, +(z + 0.35).toFixed(2)))}
                    className="p-1 text-bone/80 hover:text-amber-projector"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Reset zoom"
                    onClick={() => {
                      setZoom(1);
                      setPan({ x: 0, y: 0 });
                    }}
                    className="p-1 text-bone/80 hover:text-amber-projector"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer Navigation */}
          <div className="flex items-center justify-between border-t border-bone/10 px-5 py-3.5 sm:px-7">
            <button
              type="button"
              onClick={() =>
                onChangeIndex((activeIndex - 1 + certificates.length) % certificates.length)
              }
              data-cursor="Prev"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-bone/75 transition hover:text-amber-projector"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <span className="hidden font-mono text-[10px] tracking-[0.18em] text-bone/45 sm:inline">
              USE ← / → KEYS TO BROWSE · ESC TO CLOSE
            </span>

            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % certificates.length)}
              data-cursor="Next"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-bone/75 transition hover:text-amber-projector"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </FocusTrapModal>
  );
};
