import React, { useState } from 'react';
import {
  Copy,
  Check,
  Mail,
  Phone,
  Linkedin,
  Github,
  Download,
  RotateCcw,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import { MagneticWrapper } from '../components/MagneticButton';

interface SceneCreditsProps {
  onReplayBeginning: () => void;
  onPlayClick: () => void;
  reducedMotion: boolean;
  isMobile: boolean;
}

export const SceneCredits: React.FC<SceneCreditsProps> = ({
  onReplayBeginning,
  onPlayClick,
  reducedMotion,
  isMobile,
}) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    onPlayClick();
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPlayClick();
    const finalSubject = subject.trim() || `Hello Janasakthi — from ${name.trim() || 'Portfolio'}`;
    const bodyLines = [
      name.trim() ? `From: ${name.trim()}` : '',
      '',
      message.trim() || 'Hi Janasakthi, I watched your portfolio film and would love to connect.',
    ]
      .filter(Boolean)
      .join('\n');

    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(bodyLines)}`;
  };

  return (
    <section
      id="scene-credits"
      data-scene-index="7"
      aria-label="Scene 8: End Credits"
      className="cinema-scene relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-gradient-to-b from-void via-charcoal/80 to-void px-5 py-24 sm:px-10 md:py-28"
    >
      {/* Toast for copied email */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-14 right-6 z-50 rounded-full border border-amber-projector/60 bg-void/95 px-4 py-2 font-mono text-xs text-amber-projector shadow-xl transition-all duration-300 ${
          copied ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        Email copied: {CONTACT_INFO.email}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Rolling Credits Header */}
        <div className="scene-reveal text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-amber-projector">
            FINALE · SCENE 08 · END CREDITS
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-bone sm:text-6xl md:text-7xl">
            Now casting: your next project.
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-display text-xl italic text-bone/75">
            Available for software engineering, full-stack, and human-centered AI collaborations.
          </p>
        </div>

        {/* Credits Block + Compose Form */}
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.05fr]">
          {/* Left: Rolling Film Credits */}
          <div className="scene-reveal flex flex-col justify-between rounded-lg border border-bone/12 bg-void/80 p-6 sm:p-8">
            <div>
              <p className="border-b border-bone/10 pb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-bone/50">
                PRODUCTION CONTACTS
              </p>

              <dl className="mt-5 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bone/10 pb-4">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
                      DIRECT ELECTRONIC MAIL
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        data-cursor="Mail"
                        className="font-mono text-sm text-bone transition hover:text-amber-projector sm:text-base"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </dd>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-cursor="Copy"
                    className="inline-flex items-center gap-1.5 rounded-full border border-bone/20 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-bone/85 transition hover:border-amber-projector hover:text-amber-projector"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-teal-anamorphic" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bone/10 pb-4">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
                      TELEPHONE LINE
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={CONTACT_INFO.phoneHref}
                        data-cursor="Call"
                        className="inline-flex items-center gap-2 font-mono text-sm text-bone transition hover:text-amber-projector sm:text-base"
                      >
                        <Phone className="h-3.5 w-3.5 text-amber-projector" aria-hidden="true" />
                        <span>{CONTACT_INFO.phone}</span>
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={CONTACT_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="LinkedIn"
                    onClick={onPlayClick}
                    className="flex items-center justify-between rounded border border-bone/12 bg-charcoal/60 px-4 py-3 font-mono text-xs text-bone/85 transition hover:border-amber-projector/60 hover:text-amber-projector"
                  >
                    <span>LinkedIn</span>
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={CONTACT_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="GitHub"
                    onClick={onPlayClick}
                    className="flex items-center justify-between rounded border border-bone/12 bg-charcoal/60 px-4 py-3 font-mono text-xs text-bone/85 transition hover:border-amber-projector/60 hover:text-amber-projector"
                  >
                    <span>GitHub</span>
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-bone/10 pt-5">
              <MagneticWrapper disabled={reducedMotion || isMobile}>
                <a
                  href={CONTACT_INFO.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onPlayClick}
                  data-cursor="Resume"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-projector px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-void transition hover:brightness-110"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download resume</span>
                </a>
              </MagneticWrapper>

              <button
                type="button"
                onClick={() => {
                  onPlayClick();
                  onReplayBeginning();
                }}
                data-cursor="Replay"
                className="inline-flex items-center gap-2 rounded-full border border-bone/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-bone transition hover:border-amber-projector hover:text-amber-projector"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to the beginning</span>
              </button>
            </div>
          </div>

          {/* Right: Mailto Compose Form */}
          <form
            onSubmit={handleComposeSubmit}
            className="scene-reveal rounded-lg border border-bone/12 bg-charcoal/70 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-bone/10 pb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-amber-projector">
                COMPOSE DISPATCH
              </span>
              <Mail className="h-4 w-4 text-bone/50" aria-hidden="true" />
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-bone/65"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Director / Recruiter / Collaborator"
                  className="w-full rounded border border-bone/15 bg-void px-3.5 py-2.5 text-sm text-bone placeholder:text-bone/30 focus:border-amber-projector focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-bone/65"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Role, collaboration, or project idea"
                  className="w-full rounded border border-bone/15 bg-void px-3.5 py-2.5 text-sm text-bone placeholder:text-bone/30 focus:border-amber-projector focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-bone/65"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me what we are building next…"
                  className="w-full resize-none rounded border border-bone/15 bg-void px-3.5 py-2.5 text-sm text-bone placeholder:text-bone/30 focus:border-amber-projector focus:outline-none"
                />
              </div>

              <button
                type="submit"
                data-cursor="Send"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-amber-projector/60 bg-amber-projector/15 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-projector transition hover:bg-amber-projector hover:text-void"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open in Mail App</span>
              </button>
            </div>
          </form>
        </div>

        {/* Final Credit Footer Line */}
        <footer className="mt-12 border-t border-bone/10 pt-6 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-bone/45">
          WRITTEN, DESIGNED &amp; ENGINEERED BY JANASAKTHI P · FIN.
        </footer>
      </div>
    </section>
  );
};
