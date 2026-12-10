import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { FAQS } from '@/data/faqs';
import { cn } from '@/lib/cn';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-28 lg:py-36" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Frequently Asked Questions">
          Before you <em className="gold-text">ask.</em>
        </SectionHeading>

        <div className="mt-12 space-y-3">
          {FAQS.map((faq, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={faq.q} delay={i * 0.04}>
                <div className={cn('card-luxe overflow-hidden', open && 'border-gold/40')}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-xl text-ivory">{faq.q}</span>
                    <Plus
                      className={cn('h-5 w-5 shrink-0 text-gold transition-transform duration-300', open && 'rotate-45')}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-stone">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
