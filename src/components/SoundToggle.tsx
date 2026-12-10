import { useContext } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { SoundContext } from '@/context/SoundContext';
import { useMediaPrefs } from '@/hooks/useMediaPrefs';
import { cn } from '@/lib/cn';

interface SoundToggleProps {
  size?: 'sm' | 'lg';
  className?: string;
}

export default function SoundToggle({ size = 'sm', className }: SoundToggleProps) {
  const { isOn, isAvailable, toggle } = useContext(SoundContext);
  const { reducedMotion } = useMediaPrefs();

  const label = !isAvailable ? 'Sound unavailable' : isOn ? 'Sound: On' : 'Sound: Off';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isOn}
      aria-label="Toggle jungle ambience sound"
      className={cn(
        'inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-obsidian/50 backdrop-blur-md text-ivory transition-colors duration-300 hover:bg-gold/10 hover:border-gold min-h-[44px]',
        size === 'lg' ? 'px-5 py-2.5 text-sm' : 'px-4 py-2 text-xs',
        className,
      )}
    >
      {isOn ? <Volume2 className="h-4 w-4 text-gold" /> : <VolumeX className="h-4 w-4 text-gold" />}
      <span className="uppercase tracking-[0.18em] font-medium">{label}</span>
      <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="w-[2px] bg-gold rounded-full"
            animate={isOn && !reducedMotion ? { height: ['25%', '100%', '45%', '85%', '25%'] } : { height: '25%' }}
            transition={
              isOn && !reducedMotion
                ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut', delay: i * 0.13 }
                : { duration: 0.3 }
            }
            style={{ height: '25%' }}
          />
        ))}
      </span>
    </button>
  );
}
