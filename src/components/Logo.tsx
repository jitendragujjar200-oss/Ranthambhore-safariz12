interface LogoProps {
  className?: string;
}

export default function Logo({ className = 'h-11 md:h-14' }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center font-display text-lg font-semibold uppercase tracking-[0.22em] sm:text-xl ${className}`}
      style={{ filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.55))' }}
    >
      <span className="gold-text">RANTHAMBHORE SAFARIZ</span>
    </span>
  );
}
