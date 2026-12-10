import { motion } from 'framer-motion';
import { Calendar, Route, Star } from 'lucide-react';
import { EASE } from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { zoneLabel, type Zone } from '@/data/zones';
import { cn } from '@/lib/cn';

type Filter = 'all' | 'priority' | 'extended';

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: 'all', label: 'All Zones' },
  { id: 'priority', label: 'Priority 1–5' },
  { id: 'extended', label: 'Zones 6–10' },
];

export default function ZoneCard({ zone }: { zone: Zone }) {
  const priority = zone.tier === 'priority';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={cn(
        'card-luxe relative flex min-h-[300px] flex-col overflow-hidden p-6 transition-[transform,box-shadow,border-color] duration-500 min-w-0',
        priority
          ? 'border-gold/30 shadow-[0_-20px_60px_-30px_rgba(201,168,106,0.35)] hover:border-gold/60'
          : 'hover:border-gold/40',
      )}
      style={{ willChange: 'transform' }}
    >
      {priority && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24"
          style={{ background: 'radial-gradient(60% 100% at 50% 0%, rgba(201,168,106,0.14), transparent 100%)' }}
          aria-hidden="true"
        />
      )}
      <span
        className="zone-numeral pointer-events-none absolute -top-4 right-2 select-none font-display text-[7rem] font-bold leading-none md:text-[8rem]"
        aria-hidden="true"
      >
        {zone.number}
      </span>

      <div className="relative">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]',
            priority ? 'bg-gold/15 text-gold' : 'bg-stone/10 text-stone',
          )}
        >
          {priority && <Star className="h-3 w-3" />}
          {priority ? 'Priority Focus' : 'Also Available'}
        </span>
        <h3 className="mt-4 font-display text-3xl font-medium text-ivory">Zone {zone.number}</h3>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {zone.areas.map((a) => (
            <span key={a} className="rounded-full border border-line bg-obsidian/50 px-2.5 py-1 text-[11px] text-stone">
              {a}
            </span>
          ))}
        </div>

        <div className="mt-5 space-y-2 text-sm text-stone">
          <p className="flex items-center gap-2">
            <Route className="h-4 w-4 shrink-0 text-gold/70" />
            {zone.distance} circuit
          </p>
          <p className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0 text-gold/70" />
            {zone.weeklyClosure}
          </p>
        </div>
      </div>

      <div className="relative mt-auto pt-6">
        <a
          href={buildWhatsAppLink({ zone: zoneLabel(zone) })}
          target="_blank"
          rel="noopener noreferrer"
          className={cn('w-full', priority ? 'btn-gold' : 'btn-ghost', 'min-h-[44px] text-sm')}
        >
          <WhatsAppIcon className="h-4 w-4" />
          Enquire for Zone {zone.number}
        </a>
      </div>
    </motion.article>
  );
}

export function ZoneFilters({
  filter,
  onChange,
}: {
  filter: Filter;
  onChange: (f: Filter) => void;
}) {
  return (
    <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter zones">
      {FILTERS.map((f) => (
        <button
          key={f.id}
          type="button"
          role="tab"
          aria-selected={filter === f.id}
          onClick={() => onChange(f.id)}
          className="relative min-h-[44px] rounded-full px-5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
        >
          {filter === f.id && (
            <motion.span
              layoutId="zone-filter-pill"
              className="absolute inset-0 rounded-full bg-gold"
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            />
          )}
          <span className={cn('relative z-10', filter === f.id ? 'text-obsidian' : 'text-stone hover:text-ivory')}>
            {f.label}
          </span>
        </button>
      ))}
    </div>
  );
}

export type { Filter };
