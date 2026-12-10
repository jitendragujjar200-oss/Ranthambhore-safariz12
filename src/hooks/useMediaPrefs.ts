import { useEffect, useState } from 'react';

export interface MediaPrefs {
  reducedMotion: boolean;
  saveData: boolean;
  coarsePointer: boolean;
}

function getPrefs(): MediaPrefs {
  if (typeof window === 'undefined') {
    return { reducedMotion: false, saveData: false, coarsePointer: false };
  }
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return {
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    saveData: Boolean(conn?.saveData),
    coarsePointer: window.matchMedia('(pointer: coarse)').matches,
  };
}

export function useMediaPrefs(): MediaPrefs {
  const [prefs, setPrefs] = useState<MediaPrefs>(getPrefs);

  useEffect(() => {
    const update = () => setPrefs(getPrefs());
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqPointer = window.matchMedia('(pointer: coarse)');
    mqMotion.addEventListener('change', update);
    mqPointer.addEventListener('change', update);
    const conn = (navigator as Navigator & { connection?: EventTarget }).connection;
    conn?.addEventListener?.('change', update);
    return () => {
      mqMotion.removeEventListener('change', update);
      mqPointer.removeEventListener('change', update);
      conn?.removeEventListener?.('change', update);
    };
  }, []);

  return prefs;
}
