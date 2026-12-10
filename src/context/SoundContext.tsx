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

const AUDIO_SRC = '/jungle-ambiencemp3.mp3.mp3';
const STORAGE_KEY = 'rs-sound';
const TARGET_VOLUME = 0.35;

export function SoundProvider({ children }: { children: ReactNode }) {
  const [isOn, setIsOn] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const activeRef = useRef(false);

  const stopFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const rampVolume = useCallback(
    (audio: HTMLAudioElement, target: number, durationMs: number, onDone?: () => void) => {
      stopFade();
      const startVol = audio.volume;
      const diff = target - startVol;
      if (durationMs <= 0 || Math.abs(diff) < 0.005) {
        audio.volume = Math.max(0, Math.min(1, target));
        onDone?.();
        return;
      }

      const steps = 12;
      const intervalMs = Math.max(20, Math.round(durationMs / steps));
      let currentStep = 0;

      fadeTimerRef.current = window.setInterval(() => {
        currentStep += 1;
        const nextVol = startVol + diff * (currentStep / steps);
        audio.volume = Math.max(0, Math.min(1, nextVol));

        if (currentStep >= steps) {
          stopFade();
          audio.volume = Math.max(0, Math.min(1, target));
          onDone?.();
        }
      }, intervalMs);
    },
    [stopFade],
  );

  const ensureAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;

    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0;

    audio.addEventListener('error', () => {
      activeRef.current = false;
      stopFade();
      setIsOn(false);
      setIsAvailable(false);
    });

    audio.addEventListener('canplaythrough', () => {
      setIsAvailable(true);
    });

    audioRef.current = audio;
    return audio;
  }, [stopFade]);

  useEffect(() => {
    ensureAudio();

    return () => {
      activeRef.current = false;
      stopFade();
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
      }
    };
  }, [ensureAudio, stopFade]);

  const toggle = useCallback(() => {
    const audio = ensureAudio();

    if (activeRef.current) {
      activeRef.current = false;
      setIsOn(false);
      try {
        window.localStorage.setItem(STORAGE_KEY, 'off');
      } catch {
        // ignore storage restrictions
      }

      rampVolume(audio, 0, 300, () => {
        if (!activeRef.current) {
          audio.pause();
        }
      });
      return;
    }

    activeRef.current = true;
    setIsAvailable(true);
    audio.volume = 0;

    audio
      .play()
      .then(() => {
        if (!activeRef.current) {
          audio.pause();
          return;
        }
        setIsOn(true);
        try {
          window.localStorage.setItem(STORAGE_KEY, 'on');
        } catch {
          // ignore storage restrictions
        }
        rampVolume(audio, TARGET_VOLUME, 400);
      })
      .catch(() => {
        activeRef.current = false;
        setIsOn(false);
        setIsAvailable(false);
        window.setTimeout(() => setIsAvailable(true), 2500);
      });
  }, [ensureAudio, rampVolume]);

  const value = useMemo(
    () => ({
      isOn,
      isAvailable,
      toggle,
    }),
    [isOn, isAvailable, toggle],
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}
