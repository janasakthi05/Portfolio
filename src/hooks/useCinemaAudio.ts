import { useCallback, useEffect, useRef, useState } from 'react';

interface CinemaAudioControls {
  soundOn: boolean;
  toggleSound: () => void;
  playClick: () => void;
  playWhoosh: () => void;
  playClap: () => void;
}

export function useCinemaAudio(): CinemaAudioControls {
  const [soundOn, setSoundOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);

  const ensureAudioContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);

      // Warm low-pass projector drone + atmospheric fifth pad
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 210;
      filter.Q.value = 0.7;

      const padGain = ctx.createGain();
      padGain.gain.value = 0.045;
      filter.connect(padGain);
      padGain.connect(master);

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.value = 65.41; // C2

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.value = 98.0; // G2

      const osc3 = ctx.createOscillator();
      osc3.type = 'sine';
      osc3.frequency.value = 130.81; // C3

      osc1.connect(filter);
      osc2.connect(filter);
      osc3.connect(filter);

      osc1.start();
      osc2.start();
      osc3.start();

      oscNodesRef.current = [osc1, osc2, osc3];
      ctxRef.current = ctx;
      masterGainRef.current = master;
    }
    return ctxRef.current;
  }, []);

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      const ctx = ensureAudioContext();
      if (ctx && masterGainRef.current) {
        if (ctx.state === 'suspended') {
          void ctx.resume();
        }
        const now = ctx.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.setTargetAtTime(next ? 0.65 : 0, now, 0.28);
      }
      return next;
    });
  }, [ensureAudioContext]);

  const playClick = useCallback(() => {
    if (!soundOn || !ctxRef.current || !masterGainRef.current) return;
    const ctx = ctxRef.current;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(720, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.045);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(gain);
    gain.connect(masterGainRef.current);
    osc.start(now);
    osc.stop(now + 0.055);
  }, [soundOn]);

  const playWhoosh = useCallback(() => {
    if (!soundOn || !ctxRef.current || !masterGainRef.current) return;
    const ctx = ctxRef.current;
    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 0.25;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(240, now);
    filter.frequency.exponentialRampToValueAtTime(900, now + 0.22);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(masterGainRef.current);
    noise.start(now);
  }, [soundOn]);

  const playClap = useCallback(() => {
    if (!soundOn || !ctxRef.current || !masterGainRef.current) return;
    const ctx = ctxRef.current;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(360, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.09);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    osc.connect(gain);
    gain.connect(masterGainRef.current);
    osc.start(now);
    osc.stop(now + 0.12);
  }, [soundOn]);

  useEffect(() => {
    const onVisibility = () => {
      if (!ctxRef.current || !masterGainRef.current) return;
      const now = ctxRef.current.currentTime;
      if (document.hidden) {
        masterGainRef.current.gain.setTargetAtTime(0, now, 0.08);
      } else if (soundOn) {
        masterGainRef.current.gain.setTargetAtTime(0.65, now, 0.2);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [soundOn]);

  useEffect(() => {
    return () => {
      oscNodesRef.current.forEach((o) => {
        try {
          o.stop();
        } catch {
          // ignore already stopped
        }
      });
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  return { soundOn, toggleSound, playClick, playWhoosh, playClap };
}
