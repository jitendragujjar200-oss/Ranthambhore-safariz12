import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Minus, Plus, Sunrise, Sunset, Users } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { EASE } from './Reveal';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';

const ZONE_OPTIONS = [
  'Zones 1–5 (Priority Focus)',
  ...Array.from({ length: 10 }, (_, i) => `Zone ${i + 1}`),
  'Any available zone',
];

const VEHICLES = ['6-Seater Gypsy', '20-Seater Canter'] as const;
const SHIFTS = ['Morning', 'Evening', 'Either'] as const;

interface FieldShellProps {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}

function FieldShell({ icon, label, children }: FieldShellProps) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
        {icon}
        {label}
      </p>
      {children}
    </div>
  );
}

const inputCls =
  'h-12 w-full rounded-xl border border-line bg-obsidian/60 px-3 text-sm text-ivory placeholder:text-stone focus:border-gold/60 focus:outline-none transition-colors min-h-[44px]';

export default function InquiryBar() {
  const today = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState('');
  const [zone, setZone] = useState(ZONE_OPTIONS[0]);
  const [vehicle, setVehicle] = useState<string>(VEHICLES[0]);
  const [guests, setGuests] = useState(2);
  const [shift, setShift] = useState<string>('Morning');

  const submit = () => {
    const link = buildWhatsAppLink({
      date: date || undefined,
      zone: zone === 'Zones 1–5 (Priority Focus)' ? 'Zones 1–5 (Priority)' : zone,
      vehicle,
      guests,
      shift,
    });
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative z-30 -mt-28 md:-mt-24">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 1.4 }}
          className="relative overflow-hidden rounded-3xl border border-line bg-forest/80 p-4 backdrop-blur-xl md:p-5"
          style={{ boxShadow: '0 30px 80px -20px rgba(0,0,0,0.8)' }}
        >
          <div
            className="absolute inset-x-0 top-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,106,0.7), transparent)' }}
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.2fr_1.4fr_1fr_1.1fr_auto] lg:items-end md:grid-cols-3">
            <FieldShell icon={<Calendar className="h-3.5 w-3.5" />} label="Date">
              <input
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputCls}
                aria-label="Safari date"
              />
            </FieldShell>

            <FieldShell icon={<Sunrise className="h-3.5 w-3.5" />} label="Zone Preference">
              <select value={zone} onChange={(e) => setZone(e.target.value)} className={inputCls} aria-label="Zone preference">
                {ZONE_OPTIONS.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </select>
            </FieldShell>

            <FieldShell icon={<Sunset className="h-3.5 w-3.5" />} label="Vehicle">
              <div className="flex h-12 items-center gap-1 rounded-xl border border-line bg-obsidian/60 p-1" role="group" aria-label="Vehicle type">
                {VEHICLES.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVehicle(v)}
                    aria-pressed={vehicle === v}
                    className={cn(
                      'flex-1 min-h-[36px] rounded-lg px-2 text-xs font-medium transition-colors min-w-0',
                      vehicle === v ? 'bg-gold text-obsidian' : 'text-stone hover:text-ivory',
                    )}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </FieldShell>

            <FieldShell icon={<Users className="h-3.5 w-3.5" />} label="Guests">
              <div className="flex h-12 items-center justify-between rounded-xl border border-line bg-obsidian/60 px-1">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  aria-label="Decrease guests"
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-gold hover:bg-gold/10"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[2ch] text-center text-sm font-semibold text-ivory" aria-live="polite">
                  {guests}
                </span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(20, g + 1))}
                  aria-label="Increase guests"
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-gold hover:bg-gold/10"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </FieldShell>

            <FieldShell icon={<Sunrise className="h-3.5 w-3.5" />} label="Shift">
              <div className="flex h-12 items-center gap-1 rounded-xl border border-line bg-obsidian/60 p-1" role="group" aria-label="Preferred shift">
                {SHIFTS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setShift(s)}
                    aria-pressed={shift === s}
                    className={cn(
                      'flex-1 min-h-[36px] rounded-lg px-1 text-xs font-medium transition-colors min-w-0',
                      shift === s ? 'bg-gold text-obsidian' : 'text-stone hover:text-ivory',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </FieldShell>

            <button type="button" onClick={submit} className="btn-gold w-full lg:w-auto">
              <WhatsAppIcon className="h-5 w-5" />
              Check on WhatsApp
            </button>
          </div>
        </motion.div>
        <p className="mt-3 px-2 text-center text-xs text-stone">
          No payment on this site. Live availability, quotes and booking details are shared only on WhatsApp.
        </p>
      </div>
    </div>
  );
}
