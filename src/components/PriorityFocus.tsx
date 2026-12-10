import { Check, Shield, X } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const PROMISES = [
  'We prioritise Zones 1–5 for every enquiry and put in maximum effort.',
  'We tell you honestly what is available for your dates, on WhatsApp.',
  'If Zones 1–5 are unavailable, we suggest the best alternatives, including Zones 6–10.',
];

export default function PriorityFocus() {
  return (
    <section id="priority" className="py-20 md:py-28 lg:py-36" aria-labelledby="priority-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Our Specialization">
          Our focus: the <em className="gold-text">Core Zones 1–5</em>.
        </SectionHeading>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-lg leading-relaxed text-stone">
              Zones 1 to 5 are the heart of Ranthambore — the most sought-after tiger territories, and the zones that
              are frequently sold out on general booking portals. This is where our team concentrates its effort:
              monitoring live quota, planning around your dates, and working to secure Zones 1–5 whenever possible.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="card-luxe border-l-2 border-l-gold p-6 md:p-8">
              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-gold" />
                <h3 className="font-display text-2xl font-medium text-ivory">
                  What we promise — and what we don&rsquo;t
                </h3>
              </div>
              <ul className="mt-6 space-y-4">
                {PROMISES.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-ivory/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {p}
                  </li>
                ))}
                <li className="flex items-start gap-3 text-sm leading-relaxed text-stone">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-stone" />
                  We do not give a 100% guarantee of Zones 1–5. Final permits and zone allotment depend on Forest
                  Department rules and live quota availability.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12 flex justify-center" delay={0.1}>
          <a
            href={buildWhatsAppLink({ zone: 'Zones 1–5 (Priority)' })}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Ask About Zones 1–5 on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
