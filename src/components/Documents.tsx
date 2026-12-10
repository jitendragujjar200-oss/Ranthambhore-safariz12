import { ShieldCheck, X } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const INDIAN_IDS = ['Aadhaar Card', 'Passport', 'Driving License', 'Voter ID'];
const FOREIGN_IDS = ['Original Passport'];

export default function Documents() {
  return (
    <section id="documents" className="bg-forest-deep py-20 md:py-28 lg:py-36" aria-labelledby="documents-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Entry Requirements">
          Carry your <em className="gold-text">original ID.</em> No exceptions.
        </SectionHeading>

        <Reveal>
          <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-gold/50 bg-forest/80 p-6 md:p-8">
            <div className="flex items-start gap-4">
              <ShieldCheck className="mt-1 h-7 w-7 shrink-0 text-gold" />
              <p className="text-lg font-medium leading-relaxed text-ivory">
                An ORIGINAL government photo ID matching the booking ID is compulsory at the entry gate for every
                guest.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-2">
          <Reveal>
            <div className="card-luxe h-full p-6">
              <h3 className="font-display text-2xl font-medium text-ivory">Indian visitors</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">Accepted</p>
              <ul className="mt-4 space-y-2">
                {INDIAN_IDS.map((id) => (
                  <li key={id} className="flex items-center gap-2 text-sm text-ivory/90">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                    {id}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card-luxe h-full p-6">
              <h3 className="font-display text-2xl font-medium text-ivory">Foreign nationals</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">Accepted</p>
              <ul className="mt-4 space-y-2">
                {FOREIGN_IDS.map((id) => (
                  <li key={id} className="flex items-center gap-2 text-sm text-ivory/90">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                    {id}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="mx-auto mt-6 flex max-w-4xl items-start gap-3 rounded-xl border border-red-400/30 bg-red-950/30 p-5">
            <X className="mt-0.5 h-5 w-5 shrink-0 text-red-300/80" />
            <p className="text-sm leading-relaxed text-red-100/80">
              Photocopies, scanned copies or phone photos of IDs are NOT accepted. Guests without a valid original ID
              matching the booking may be denied entry.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10 text-center">
          <p className="mx-auto max-w-2xl text-stone">
            Share the guest names and ID type with us on WhatsApp and we will help you get your booking details
            right.
          </p>
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-6"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Confirm ID Details on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
