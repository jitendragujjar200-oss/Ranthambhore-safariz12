import { motion } from 'framer-motion';
import { MessageSquareText, ClipboardCheck, Car, BadgeCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal, { EASE } from './Reveal';

const STEPS = [
  {
    icon: <MessageSquareText className="h-6 w-6" />,
    title: 'Share your plan',
    body: 'Use the inquiry bar or message us your date, zone preference, vehicle and guests.',
  },
  {
    icon: <ClipboardCheck className="h-6 w-6" />,
    title: 'We check live quota',
    body: 'We look at current availability, prioritising Zones 1–5.',
  },
  {
    icon: <Car className="h-6 w-6" />,
    title: 'Confirm on WhatsApp',
    body: 'You receive honest options, quotes and details, only on WhatsApp.',
  },
  {
    icon: <BadgeCheck className="h-6 w-6" />,
    title: 'Carry your original ID',
    body: 'Arrive 30–45 minutes early and enjoy the safari.',
  },
];

export default function Process() {
  return (
    <section className="py-20 md:py-28 lg:py-36" aria-labelledby="process-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="How It Works">
          From enquiry to the <em className="gold-text">jungle</em> in four steps.
        </SectionHeading>

        <div className="relative mt-16">
          <motion.span
            className="absolute left-0 right-0 top-6 hidden h-px bg-gold/30 lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.4, ease: EASE }}
            style={{ transformOrigin: 'left' }}
            aria-hidden="true"
          />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.12}>
                <div className="relative">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-forest text-gold">
                    {step.icon}
                  </div>
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-ivory">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
