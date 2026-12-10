import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import ZoneCard, { ZoneFilters, type Filter } from './ZoneCard';
import { ZONES } from '@/data/zones';

export default function Zones() {
  const [filter, setFilter] = useState<Filter>('all');

  const visible = ZONES.filter((z) => filter === 'all' || z.tier === filter);

  return (
    <section id="zones" className="py-20 md:py-28 lg:py-36" aria-labelledby="zones-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Safari Zones 1–10">
          Ten zones. <em className="gold-text">Five that matter most.</em>
        </SectionHeading>

        <Reveal>
          <p className="mx-auto mt-6 max-w-3xl text-center leading-relaxed text-stone">
            Ranthambore is divided into ten safari zones, each with its own terrain, lakes and tiger territories. Our
            specialization is Core Zones 1–5; Zones 6–10 are also available when you prefer them, or when core zones
            are fully allotted.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-8 max-w-3xl rounded-xl border-l-2 border-gold bg-forest/70 p-4 text-sm text-stone">
            We make maximum effort for Zones 1–5, but allotment is never guaranteed — it depends on Forest Department
            rules and live quota.
          </div>
        </Reveal>

        <div className="mt-10">
          <ZoneFilters filter={filter} onChange={setFilter} />
        </div>

        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((zone) => (
              <ZoneCard key={zone.number} zone={zone} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
