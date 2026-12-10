import { Clock, Sunrise, Sunset } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { EASE } from './Reveal';
import { SEASON_TIMINGS, OPEN_MONTHS } from '@/data/timings';
import { cn } from '@/lib/cn';

const ALL_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function WeeklyClosures() {
  const rows = [
    { label: 'Zones 1–5', closedDay: 'Wed' },
    { label: 'Zones 6–10', closedDay: 'Tue' },
  ];
  return (
    <div className="card-luxe mt-8 p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">Weekly Closures</p>
      <div className="mt-4 space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[auto_1fr] items-center gap-4">
            <span className="text-sm text-ivory">{row.label}</span>
            <div className="grid grid-cols-7 gap-1.5">
              {WEEK_DAYS.map((d) => {
                const closed = d === row.closedDay;
                return (
                  <span
                    key={d}
                    className={cn(
                      'flex min-h-[36px] items-center justify-center rounded-md text-[11px] font-medium',
                      closed ? 'bg-red-900/30 text-red-300/90 ring-1 ring-red-400/30' : 'bg-obsidian/60 text-stone',
                    )}
                  >
                    {closed ? '✕' : d}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-stone">
        Always confirm the current schedule on WhatsApp — closures can change by Forest Department notification.
      </p>
    </div>
  );
}

export default function Timings() {
  return (
    <section id="timings" className="py-20 md:py-28 lg:py-36" aria-labelledby="timings-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Safari Timings">
          Two shifts. <em className="gold-text">Four seasons.</em>
        </SectionHeading>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SEASON_TIMINGS.map((s, i) => (
            <Reveal key={s.months} delay={i * 0.08}>
              <div className="card-luxe flex h-full flex-col p-6">
                <h3 className="font-display text-2xl font-medium text-ivory">{s.months}</h3>
                <p className="text-xs uppercase tracking-[0.2em] text-gold">{s.label}</p>
                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <Sunrise className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-stone">Morning</p>
                      <p className="text-ivory">{s.morning}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Sunset className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-stone">Evening</p>
                      <p className="text-ivory">{s.evening}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex items-center gap-3 rounded-xl border border-gold/30 bg-gold/10 p-4 text-sm text-ivory">
            <Clock className="h-5 w-5 shrink-0 text-gold" />
            Please arrive 30–45 minutes before your safari for reporting and entry formalities.
          </div>
          <p className="mt-3 text-xs text-stone">
            Timings are approximate and set by the Forest Department; they may be revised. We confirm the exact slot
            on WhatsApp.
          </p>
        </Reveal>

        {/* Season calendar */}
        <div className="mt-20">
          <Reveal>
            <h3 className="text-center font-display text-3xl font-medium text-ivory">Open &amp; Closed Calendar</h3>
          </Reveal>
          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {ALL_MONTHS.map((m, i) => {
              const open = OPEN_MONTHS.includes(m);
              return (
                <motion.div
                  key={m}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.05 }}
                  className={cn(
                    'flex min-h-[72px] flex-col items-center justify-center rounded-xl border text-center',
                    open
                      ? 'border-gold/40 bg-gold/10 text-ivory'
                      : 'border-dashed border-stone/30 bg-transparent text-stone',
                  )}
                >
                  <span className="font-display text-xl">{m}</span>
                  <span className={cn('mt-1 text-[10px] uppercase tracking-[0.18em]', open ? 'text-gold' : 'text-stone')}>
                    {open ? 'Open' : 'Monsoon Closed'}
                  </span>
                </motion.div>
              );
            })}
          </div>
          <Reveal>
            <p className="mt-5 text-center text-xs text-stone">
              Open season: 1 October – 30 June. Monsoon closure: 1 July – 30 September (especially for core zones).
            </p>
          </Reveal>
          <div className="mx-auto mt-8 max-w-3xl">
            <WeeklyClosures />
          </div>
        </div>
      </div>
    </section>
  );
}
