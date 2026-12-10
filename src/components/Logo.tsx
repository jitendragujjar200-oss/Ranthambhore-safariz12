import { useState } from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = 'h-11 md:h-14' }: LogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`flex items-center justify-center font-display text-lg font-semibold tracking-[0.18em] sm:text-xl ${className}`}
        style={{ filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.55))' }}
      >
        <span className="gold-text">RANTHAMBORE SAFARIZ</span>
      </span>
    );
  }

  return (
    <img
      src="/logo.png"
      alt="Ranthambore Safariz"
      width={220}
      height={56}
      loading="eager"
      decoding="async"
      className={`${className} w-auto object-contain`}
      style={{ filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.55))' }}
      onError={() => setFailed(true)}
    />
  );
}
