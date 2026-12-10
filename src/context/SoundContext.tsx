import { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface SoundContextValue {
  isOn: boolean;
  isAvailable: boolean;
  toggle: () => void;
}

export const SoundContext = createContext<SoundContextValue>({
  isOn: false,
  isAvailable: true,
  toggle: () => undefined,
});

const STORAGE_KEY = 'rs-sound';
const TARGET_VOLUME = 0.35;

export function SoundProvider({ children }: { children: ReactNode }) {
  const [isOn, setIsOn] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);

  const getAudio = () => {
    if (!audioRef.current) {
      const a = new Audio('/jungle-ambiencemp3.mp3');
      a.loop = true;
      a.preload = 'none';
      audioRef.current = a;
      a.addEventListener('error', () => {
        setIsAvailable(false);
        setIsOn(false);
      });
    }
    return audioRef.current;
  };

  const clearFade = () => {
    if (fadeRef.current !== null) {
      window.clearInterval(fadeRef.current);
      fadeRef.current = null;
    }
  };

  const fade = useCallback((from: number, to: number, ms: number, done: () => void) => {
    clearFade();
    const a = audioRef.current;
    if (!a) return;
    const start = performance.now();
    const step = () => {
      if (!audioRef.current) return;
      const t = Math.min(1, (performance.now() - start) / ms);
      audioRef.current.volume = Math.max(0, Math.min(1, from + (to - from) * t));
      if (t >= 1) {
        clearFade();
        done();
        return;
      }
      fadeRef.current = window.requestAnimationFrame(step);
    };
    fadeRef.current = window.requestAnimationFrame(step);
  }, []);

  const turnOff = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    fade(a.volume, 0, 500, () => a.pause());
    setIsOn(false);
  }, [fade]);

  const toggle = useCallback(() => {
    if (!isAvailable) return;
    try {
      if (isOn) {
        turnOff();
        window.localStorage.setItem(STORAGE_KEY, 'off');
        return;
      }
      const a = getAudio();
      a.volume = 0;
      const p = a.play();
      if (p) {
        p.then(() => {
          setIsOn(true);
          fade(0, TARGET_VOLUME, 1600, () => undefined);
        }).catch(() => {
          setIsOn(false);
          setIsAvailable(false);
          window.setTimeout(() => setIsAvailable(true), 3000);
        });
      }
      window.localStorage.setItem(STORAGE_KEY, 'on');
    } catch {
      setIsOn(false);
      setIsAvailable(false);
      window.setTimeout(() => setIsAvailable(true), 3000);
    }
  }, [fade, isAvailable, isOn, turnOff]);

  useEffect(() => {
    const onVisibility = () => {
      const a = audioRef.current;
      if (!a) return;
      if (document.hidden) {
        a.pause();
      } else if (isOn) {
        a.volume = TARGET_VOLUME;
        a.play().catch(() => setIsOn(false));
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [isOn]);

  useEffect(() => {
    return () => {
      clearFade();
      audioRef.current?.pause();
    };
  }, []);

  const value = useMemo(() => ({ isOn, isAvailable, toggle }), [isOn, isAvailable, toggle]);

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}
