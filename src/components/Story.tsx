import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';
import { Bird, Bug, Crosshair, Mountain, Squirrel } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal, { EASE } from './Reveal';
import { motion } from 'framer-motion';
import type { Wildlife } from '@/data/wildlife';
import { WILDLIFE } from '@/data/wildlife';

const ROMAN = ['I', 'II', 'III', 'IV'];

const CHAPTERS = [
  {
    title: 'The Maharajas’ Hunting Ground',
    body: "For centuries these forests were the private hunting reserve of the Maharajas of Jaipur. That royal protection preserved vast tracts of wilderness, which later became one of India's most celebrated tiger reserves.",
  },
  {
    title: 'Fort & Trinetra Ganesh',
    body: 'Rising above the jungle, the UNESCO-listed Ranthambore Fort watches over the park with crumbling ramparts, gateways and stepped tanks. Within its walls stands the revered Trinetra Ganesh Temple, a living place of pilgrimage for centuries.',
  },
  {
    title: 'Lakes That Draw the Wild',
    body: "Padam Talao, Rajbagh Talao and Malik Talao mirror the fort and ruined pavilions at dawn. They are also natural gathering points, where tigers, sambar and marsh crocodiles come to the water's edge.",
  },
  {
    title: 'A Living Wilderness',
    body: 'Home to 50+ Royal Bengal Tigers, alongside leopards, sloth bears, marsh crocodiles, sambar, chital, nilgai, striped hyenas and 300+ species of birds.',
  },
];

const ICONS: Record<Wildlife['icon'], React.ReactNode> = {
  tiger: <Crosshair className="h-5 w-5" />,
  leopard: <Bug className="h-5 w-5" />,
  bear: <Squirrel className="h-5 w-5" />,
  crocodile: <Bug className="h-5 w-5" />,
  deer: <Squirrel className="h-5 w-5" />,
  bird: <Bird className="h-5 w-5" />,
  nilgai: <Mountain className="h-5 w-5" />,
  hyena: <Bug className="h-5 w-5" />,
};

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, target, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const STATS = [
  { target: 50, suffix: '+', label: 'Royal Bengal Tigers' },
  { target: 300, suffix: '+', label: 'Bird Species' },
  { target: 10, suffix: '', label: 'Safari Zones' },
  { target: 1, suffix: '', label: 'UNESCO-Listed Fort' },
];

export default function Story() {
  return (
    <section id="story" className="bg-forest-deep py-20 md:py-28 lg:py-36" aria-labelledby="story-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="The Legend of Ranthambore">
          A royal hunting ground, <em className="gold-text">now a tiger kingdom.</em>
        </SectionHeading>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <p className="text-lg leading-relaxed text-stone">
                In the dry deciduous forests of Sawai Madhopur, Rajasthan, Ranthambore National Park unfolds between
                the Aravalli and Vindhya ranges — a landscape where ancient stone and wild Bengal tigers share the
                same horizon.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-10 grid grid-cols-2 gap-4">
                {STATS.map((s) => (
                  <div key={s.label} className="card-luxe p-5 text-center">
                    <p className="font-display text-4xl font-semibold text-gold">
                      <CountUp target={s.target} suffix={s.suffix} />
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-stone">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="card-luxe mt-6 border-gold/25 p-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
                  Curated Locally in Sawai Madhopur
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-stone">
                  “Every safari is planned personally with local zone insight, clear documentation and direct support
                  from permit to park gate.”
                </p>
                <div className="mt-4 flex items-center gap-3 border-t border-line pt-4">
                  <span className="h-px w-6 bg-gold/60" aria-hidden="true" />
                  <div>
                    <p className="font-display text-xl font-medium text-ivory">Jeet Singh Gurjar</p>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-stone">
                      Founder, Ranthambore Safariz
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="space-y-12">
            {CHAPTERS.map((ch, i) => (
              <Reveal key={ch.title} delay={i * 0.08}>
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <span className="font-display text-5xl font-semibold text-gold/70">{ROMAN[i]}</span>
                    <motion.span
                      className="mt-4 w-px flex-1 bg-gold/30"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 1, ease: EASE, delay: 0.3 }}
                      style={{ transformOrigin: 'top' }}
                    />
                  </div>
                  <div className="pb-4">
                    <h3 className="font-display text-2xl font-medium text-ivory sm:text-3xl">{ch.title}</h3>
                    <p className="mt-3 leading-relaxed text-stone">{ch.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <Reveal>
            <h3 className="text-center font-display text-3xl font-medium text-ivory">Wild of Ranthambore</h3>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {WILDLIFE.map((w, i) => (
              <Reveal key={w.name} delay={i * 0.06}>
                <div className="card-luxe group h-full p-5 text-center transition-[transform,box-shadow,border-color] duration-500 hover:border-gold/50 hover:shadow-[0_18px_50px_-20px_rgba(201,168,106,0.25)] motion-safe:hover:-translate-y-1.5">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold">
                    {ICONS[w.icon]}
                  </div>
                  <p className="mt-3 font-display text-xl text-ivory">{w.name}</p>
                  <p className="mt-1 text-xs text-stone">{w.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-8 text-center text-sm italic text-stone">
              Wildlife sightings are natural and never guaranteed.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
