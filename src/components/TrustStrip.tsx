const ITEMS = [
  'Zones 1–5 Specialists',
  'Gypsy & Canter Safaris',
  'Quick WhatsApp Replies',
  'Honest Zone Guidance',
  'Document Assistance',
  'Sawai Madhopur, Rajasthan',
];

export default function TrustStrip() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="border-y border-line bg-forest-deep py-5 overflow-hidden" aria-label="Highlights">
      <div
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform animate-marquee"
        style={{ animation: 'marquee 40s linear infinite' }}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="text-xs font-medium uppercase tracking-[0.28em] text-gold">{item}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-gold/50" aria-hidden="true">
              <path d="M12 2c1.5 3 4 4.5 4 8a4 4 0 0 1-8 0c0-3.5 2.5-5 4-8Zm-6 12c1 2 2.5 3 2.5 5a2 2 0 0 1-4 0c0-2 1.5-3 1.5-5Zm12 0c0 2 1.5 3 1.5 5a2 2 0 0 1-4 0c0-2 1.5-3 2.5-5Z" />
            </svg>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
