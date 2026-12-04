import React, { useEffect, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·';

interface TextScrambleProps {
  text: string;
  trigger?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

export const TextScramble: React.FC<TextScrambleProps> = ({
  text,
  trigger = true,
  reducedMotion = false,
  className = '',
}) => {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (reducedMotion || !trigger) {
      setDisplay(text);
      return;
    }

    let frame = 0;
    const totalFrames = Math.min(24, Math.max(12, text.length));
    let rafId = 0;

    const step = () => {
      frame += 0.65;
      const progress = Math.min(1, frame / totalFrames);
      const revealed = Math.floor(progress * text.length);

      let out = '';
      for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') {
          out += ' ';
        } else if (i < revealed) {
          out += text[i];
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setDisplay(out);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [text, trigger, reducedMotion]);

  return <span className={className}>{display}</span>;
};
