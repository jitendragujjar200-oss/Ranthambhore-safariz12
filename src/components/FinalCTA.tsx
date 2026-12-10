import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';
import { DISPLAY_NUMBER, WHATSAPP_NUMBER, buildWhatsAppLink } from '@/lib/whatsapp';

export default function FinalCTA() {
  return (
    <section
      className="relative overflow-hidden py-24 md:py-32"
      aria-labelledby="final-cta-heading"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(800px 400px at 50% 20%, rgba(201,168,106,0.14), transparent 70%), linear-gradient(180deg, #0B100E, #101714 60%, #080A09)',
        }}
        aria-hidden="true"
      />
      <svg className="absolute inset-0 h-full w-full text-gold opacity-[0.05]" aria-hidden="true">
        <pattern id="paw-grid" width="120" height="120" patternUnits="userSpaceOnUse">
          <g fill="currentColor" transform="translate(48,40)">
            <ellipse cx="0" cy="12" rx="10" ry="8" />
            <ellipse cx="-11" cy="0" rx="4" ry="5.5" />
            <ellipse cx="-4" cy="-6" rx="4" ry="5.5" />
            <ellipse cx="4" cy="-6" rx="4" ry="5.5" />
            <ellipse cx="11" cy="0" rx="4" ry="5.5" />
          </g>
        </pattern>
        <rect width="100%" height="100%" fill="url(#paw-grid)" />
      </svg>

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow justify-center">Begin Your Safari</p>
          <h2 className="section-h2 mt-4 font-display font-medium text-ivory">
            Your tiger story <em className="gold-text">starts with a message.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-stone">
            Tell us your dates. We&rsquo;ll check live quota, prioritise Zones 1–5, and reply honestly on WhatsApp.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </a>
            <a href={`tel:+${WHATSAPP_NUMBER}`} className="btn-ghost w-full sm:w-auto">
              {DISPLAY_NUMBER}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
